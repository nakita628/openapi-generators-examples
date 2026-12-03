import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AclFileEntrySchema,
  AclFileSchema,
  AclFilesEntriesSchema,
  AclFilesSchema,
  AclSchema,
  AclsSchema,
  AcmeProviderSchema,
  AcmeProvidersSchema,
  AcmeStatusSchema,
  BackendSchema,
  BackendSwitchingRuleSchema,
  BackendSwitchingRulesSchema,
  BackendsSchema,
  BalanceSchema,
  BindSchema,
  BindsSchema,
  CacheSchema,
  CachesSchema,
  CaptureSchema,
  CapturesSchema,
  CrtLoadSchema,
  CrtLoadsSchema,
  CrtStoreSchema,
  CrtStoresSchema,
  DefaultsSchema,
  DefaultsSectionsSchema,
  DgramBindSchema,
  DgramBindsSchema,
  EndpointsSchema,
  ErrorfileSchema,
  FcgiAppSchema,
  FcgiAppsSchema,
  FilterConfigSchema,
  FilterConfigsSchema,
  FilterRuleSchema,
  FilterRulesSchema,
  FilterSchema,
  FilterSelectorSchema,
  FilterSequenceRuleSchema,
  FilterSequenceSchema,
  FilterSequencesSchema,
  FiltersSchema,
  ForceBeSwitchSchema,
  ForceBeSwitchesSchema,
  ForwardforSchema,
  FrontendSchema,
  FrontendsSchema,
  GeneralFileSchema,
  GeneralFilesSchema,
  GlobalSchema,
  GroupSchema,
  GroupsSchema,
  HealthCheckSchema,
  HealthChecksSchema,
  HttpAfterResponseRuleSchema,
  HttpAfterResponseRulesSchema,
  HttpCheckSchema,
  HttpChecksSchema,
  HttpErrorRuleSchema,
  HttpErrorRulesSchema,
  HttpErrorsSectionSchema,
  HttpErrorsSectionsSchema,
  HttpHardeningSchema,
  HttpHardeningsSchema,
  HttpRequestRuleSchema,
  HttpRequestRulesSchema,
  HttpResponseRuleSchema,
  HttpResponseRulesSchema,
  LogForwardSchema,
  LogForwardsSchema,
  LogProfileSchema,
  LogProfileStepsSchema,
  LogProfilesSchema,
  LogTargetSchema,
  LogTargetsSchema,
  LoggersSectionSchema,
  LoggersSectionsSchema,
  MailerEntriesSchema,
  MailerEntrySchema,
  MailersSectionSchema,
  MailersSectionsSchema,
  MapEntriesSchema,
  MapEntrySchema,
  MapSchema,
  MapsSchema,
  NameserverSchema,
  NameserversSchema,
  NativeStatsSchema,
  PeerEntriesSchema,
  PeerEntrySchema,
  PeerSectionSchema,
  PeerSectionsSchema,
  ProcessInfoSchema,
  QuicInitialRuleSchema,
  QuicInitialRulesSchema,
  ReloadSchema,
  ReloadsSchema,
  ResolverSchema,
  ResolversSchema,
  ReturnHeaderSchema,
  RingSchema,
  RingsSchema,
  RuntimeAddServerSchema,
  RuntimeServerSchema,
  RuntimeServersSchema,
  ServerSchema,
  ServerSwitchingRuleSchema,
  ServerSwitchingRulesSchema,
  ServerTemplateSchema,
  ServerTemplatesSchema,
  ServersSchema,
  SiteSchema,
  SitesSchema,
  SpoeAgentSchema,
  SpoeAgentsSchema,
  SpoeFilesSchema,
  SpoeGroupSchema,
  SpoeGroupsSchema,
  SpoeMessageSchema,
  SpoeMessagesSchema,
  SpoeScopeSchema,
  SpoeScopesSchema,
  SpoeTransactionSchema,
  SpoeTransactionsSchema,
  SslCaFileSchema,
  SslCaFilesSchema,
  SslCertificateSchema,
  SslCertificatesSchema,
  SslCrlEntriesSchema,
  SslCrlsSchema,
  SslCrtListEntriesSchema,
  SslCrtListEntrySchema,
  SslCrtListFileSchema,
  SslCrtListFilesSchema,
  SslCrtListsSchema,
  SslFrontUseSchema,
  SslFrontUsesSchema,
  StickRuleSchema,
  StickRulesSchema,
  StickTableEntriesSchema,
  StickTableEntrySchema,
  StickTableSchema,
  StickTablesSchema,
  TableSchema,
  TablesSchema,
  TcpCheckSchema,
  TcpChecksSchema,
  TcpRequestRuleSchema,
  TcpRequestRulesSchema,
  TcpResponseRuleSchema,
  TcpResponseRulesSchema,
  TraceEntriesSchema,
  TraceEntrySchema,
  TracesSchema,
  TransactionSchema,
  TransactionsSchema,
  UserSchema,
  UserlistSchema,
  UserlistsSchema,
  UsersSchema,
} from '../components'

const t = initTRPC.create()

export const servicesRouter = t.router({
  getServices: t.procedure.output(Schema.toStandardSchemaV1(EndpointsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxy: t.procedure.output(Schema.toStandardSchemaV1(EndpointsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyConfiguration: t.procedure
    .output(Schema.toStandardSchemaV1(EndpointsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationAcme: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ transaction_id: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AcmeProvidersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationAcme: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          account_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Path where the the ACME account key is stored',
            }),
          ),
          acme_provider: Schema.optionalKey(
            Schema.String.annotate({ description: 'DNS provider for the dns-01 challenge' }),
          ),
          acme_vars: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'List of variables passed to the dns-01 provider (typically API keys)',
            }),
          ),
          bits: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Number of bits used when generating an RSA certificate. Ignored when keytype is ECDSA (curves is used instead).',
            }),
          ),
          challenge: Schema.optionalKey(
            Schema.Literals(['http-01', 'dns-01', 'dns-persist-01']).annotate({
              description: 'ACME challenge type.',
            }),
          ),
          challenge_ready: Schema.optionalKey(
            Schema.Array(Schema.Literals(['cli', 'dns', 'none']))
              .check(Schema.isMinLength(1), Schema.isMaxLength(2), Schema.isUnique())
              .annotate({
                description:
                  'How to wait for the DNS propagation: either wait for a CLI event on\nthe runtime socket (useful with dataplaneapi), or let HAProxy query\nthe DNS TXT record by itself using the default resolvers, or both,\nor none at all.\n',
              }),
          ),
          contact: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact email for the ACME account' }),
          ),
          curves: Schema.optionalKey(
            Schema.String.annotate({ description: 'Curves used with the ECDSA key type' }),
          ),
          directory: Schema.String.check(Schema.isPattern(/^https:\/\/[^\s]+$/)).annotate({
            description:
              "URL to the ACME provider's directory. For example:\nhttps://acme-staging-v02.api.letsencrypt.org/directory\n",
          }),
          dns_delay: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Delay before the first DNS resolution attempt and between retries.',
            }),
          ),
          dns_timeout: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                "Timeout before DNS propagation check fails when using 'dns' in 'challenge_ready'.",
            }),
          ),
          eab_key_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Path where the EAB key id is stored' }),
          ),
          eab_mac_alg: Schema.optionalKey(
            Schema.Literals(['HS256', 'HS384', 'HS512']).annotate({
              description: 'MAC algorithm used for EAB signing',
            }),
          ),
          eab_mac_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'Path where the EAB MAC key is stored' }),
          ),
          keytype: Schema.optionalKey(
            Schema.Literals(['RSA', 'ECDSA']).annotate({ description: 'Type of key to generate' }),
          ),
          map: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The map which will be used to store the ACME token (key) and thumbprint',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          name: Schema.String.annotate({ description: "ACME provider's name" }),
          profile: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Request a specific certificate profile from the CA by including a 'profile'\nfield in the newOrder request (draft-ietf-acme-profiles). Profile names\nare CA-specific short identifiers (e.g. 'classic', 'shortlived').\n",
            }),
          ),
          reuse_key: Schema.optionalKey(
            Schema.Literals(['enabled', 'disabled']).annotate({
              description: 'Try to reuse the private key instead of generating a new one.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AcmeProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationAcmeName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, transaction_id: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AcmeProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationAcmeName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          account_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Path where the the ACME account key is stored',
            }),
          ),
          acme_provider: Schema.optionalKey(
            Schema.String.annotate({ description: 'DNS provider for the dns-01 challenge' }),
          ),
          acme_vars: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'List of variables passed to the dns-01 provider (typically API keys)',
            }),
          ),
          bits: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Number of bits used when generating an RSA certificate. Ignored when keytype is ECDSA (curves is used instead).',
            }),
          ),
          challenge: Schema.optionalKey(
            Schema.Literals(['http-01', 'dns-01', 'dns-persist-01']).annotate({
              description: 'ACME challenge type.',
            }),
          ),
          challenge_ready: Schema.optionalKey(
            Schema.Array(Schema.Literals(['cli', 'dns', 'none']))
              .check(Schema.isMinLength(1), Schema.isMaxLength(2), Schema.isUnique())
              .annotate({
                description:
                  'How to wait for the DNS propagation: either wait for a CLI event on\nthe runtime socket (useful with dataplaneapi), or let HAProxy query\nthe DNS TXT record by itself using the default resolvers, or both,\nor none at all.\n',
              }),
          ),
          contact: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact email for the ACME account' }),
          ),
          curves: Schema.optionalKey(
            Schema.String.annotate({ description: 'Curves used with the ECDSA key type' }),
          ),
          directory: Schema.String.check(Schema.isPattern(/^https:\/\/[^\s]+$/)).annotate({
            description:
              "URL to the ACME provider's directory. For example:\nhttps://acme-staging-v02.api.letsencrypt.org/directory\n",
          }),
          dns_delay: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Delay before the first DNS resolution attempt and between retries.',
            }),
          ),
          dns_timeout: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                "Timeout before DNS propagation check fails when using 'dns' in 'challenge_ready'.",
            }),
          ),
          eab_key_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Path where the EAB key id is stored' }),
          ),
          eab_mac_alg: Schema.optionalKey(
            Schema.Literals(['HS256', 'HS384', 'HS512']).annotate({
              description: 'MAC algorithm used for EAB signing',
            }),
          ),
          eab_mac_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'Path where the EAB MAC key is stored' }),
          ),
          keytype: Schema.optionalKey(
            Schema.Literals(['RSA', 'ECDSA']).annotate({ description: 'Type of key to generate' }),
          ),
          map: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The map which will be used to store the ACME token (key) and thumbprint',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          profile: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Request a specific certificate profile from the CA by including a 'profile'\nfield in the newOrder request (draft-ietf-acme-profiles). Profile names\nare CA-specific short identifiers (e.g. 'classic', 'shortlived').\n",
            }),
          ),
          reuse_key: Schema.optionalKey(
            Schema.Literals(['enabled', 'disabled']).annotate({
              description: 'Try to reuse the private key instead of generating a new one.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AcmeProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationAcmeName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackends: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackendsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackends: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: BackendSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackendSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackendSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: BackendSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackendSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameAcls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          acl_name: Schema.optionalKey(Schema.String),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameAcls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: AclsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameAclsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameAclsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_name: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          criterion: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          value: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameAclsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_name: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          criterion: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          value: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameAclsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterConfigsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: FilterConfigsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterConfigsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          class: Schema.Literals([
            'trace',
            'http-comp-req',
            'http-comp-res',
            'decomp-req',
            'decomp-res',
            'spoe',
            'cache-store',
            'fcgi',
            'bwlim-in',
            'bwlim-out',
            'lua',
          ]),
          default_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          default_period: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9._-]+$/)).annotate({
              description:
                'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
            }),
          ),
          key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          lua_args: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          min_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          spoe_config: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          table: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
            }),
          ),
          trace_hexdump: Schema.optionalKey(Schema.Boolean),
          trace_max_fwd: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          trace_quiet: Schema.optionalKey(Schema.Boolean),
          trace_rnd_forwarding: Schema.optionalKey(Schema.Boolean),
          trace_rnd_parsing: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          class: Schema.Literals([
            'trace',
            'http-comp-req',
            'http-comp-res',
            'decomp-req',
            'decomp-res',
            'spoe',
            'cache-store',
            'fcgi',
            'bwlim-in',
            'bwlim-out',
            'lua',
          ]),
          default_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          default_period: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9._-]+$/)).annotate({
              description:
                'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
            }),
          ),
          key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          lua_args: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          min_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          spoe_config: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          table: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
            }),
          ),
          trace_hexdump: Schema.optionalKey(Schema.Boolean),
          trace_max_fwd: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          trace_quiet: Schema.optionalKey(Schema.Boolean),
          trace_rnd_forwarding: Schema.optionalKey(Schema.Boolean),
          trace_rnd_parsing: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: FilterRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          filters: Schema.Array(FilterSelectorSchema).check(Schema.isMinLength(1)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          type: Schema.Literals(['enable', 'disable']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          filters: Schema.Array(FilterSelectorSchema).check(Schema.isMinLength(1)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          type: Schema.Literals(['enable', 'disable']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterSequences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSequencesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterSequences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: FilterSequencesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSequencesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSequenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          rules: Schema.Array(FilterSequenceRuleSchema).check(Schema.isMinLength(1)),
          side: Schema.Literals(['global', 'request', 'response']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSequenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          rules: Schema.Array(FilterSequenceRuleSchema).check(Schema.isMinLength(1)),
          side: Schema.Literals(['global', 'request', 'response']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSequenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FiltersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: FiltersSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FiltersSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFiltersIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFiltersIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          app_name: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
              description: 'Name of the fcgi-app section this filter will use.',
            }),
          ),
          bandwidth_limit_name: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
              description:
                "Filter name that will be used by 'set-bandwidth-limit' actions to reference a specific bandwidth limitation filter",
            }),
          ),
          cache_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          default_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          default_period: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
            }),
          ),
          key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          lua_args: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Optional arguments passed to the Lua filter constructor.',
            }),
          ),
          lua_name: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
              description:
                "Name of the Lua filter as registered by core.register_filter(), used in the 'filter lua.<name>' directive.",
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          min_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          spoe_config: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          table: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
            }),
          ),
          trace_hexdump: Schema.optionalKey(Schema.Boolean),
          trace_max_fwd: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          trace_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          trace_quiet: Schema.optionalKey(Schema.Boolean),
          trace_rnd_forwarding: Schema.optionalKey(Schema.Boolean),
          trace_rnd_parsing: Schema.optionalKey(Schema.Boolean),
          type: Schema.Literals([
            'bwlim-in',
            'bwlim-out',
            'cache',
            'compression',
            'comp-req',
            'comp-res',
            'fcgi-app',
            'spoe',
            'trace',
            'lua',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameFiltersIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          app_name: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
              description: 'Name of the fcgi-app section this filter will use.',
            }),
          ),
          bandwidth_limit_name: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
              description:
                "Filter name that will be used by 'set-bandwidth-limit' actions to reference a specific bandwidth limitation filter",
            }),
          ),
          cache_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          default_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          default_period: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
            }),
          ),
          key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          lua_args: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Optional arguments passed to the Lua filter constructor.',
            }),
          ),
          lua_name: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
              description:
                "Name of the Lua filter as registered by core.register_filter(), used in the 'filter lua.<name>' directive.",
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          min_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          spoe_config: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          table: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
            }),
          ),
          trace_hexdump: Schema.optionalKey(Schema.Boolean),
          trace_max_fwd: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          trace_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          trace_quiet: Schema.optionalKey(Schema.Boolean),
          trace_rnd_forwarding: Schema.optionalKey(Schema.Boolean),
          trace_rnd_parsing: Schema.optionalKey(Schema.Boolean),
          type: Schema.Literals([
            'bwlim-in',
            'bwlim-out',
            'cache',
            'compression',
            'comp-req',
            'comp-res',
            'fcgi-app',
            'spoe',
            'trace',
            'lua',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameFiltersIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpAfterResponseRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: HttpAfterResponseRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpAfterResponseRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpAfterResponseRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          acl_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          capture_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          capture_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capture_sample: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
          ),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          hdr_expr: Schema.optionalKey(Schema.String),
          hdr_format: Schema.optionalKey(Schema.String),
          hdr_match: Schema.optionalKey(Schema.String),
          hdr_method: Schema.optionalKey(Schema.String),
          hdr_name: Schema.optionalKey(Schema.String),
          hdr_prefix: Schema.optionalKey(Schema.String),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          map_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_valuefmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          sc_expr: Schema.optionalKey(Schema.String),
          sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          status: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(100),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          status_reason: Schema.optionalKey(Schema.String),
          strict_mode: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          type: Schema.Literals([
            'add-header',
            'add-headers-bin',
            'allow',
            'capture',
            'del-acl',
            'del-header',
            'del-headers-bin',
            'del-map',
            'replace-header',
            'replace-value',
            'sc-add-gpc',
            'sc-inc-gpc',
            'sc-inc-gpc0',
            'sc-inc-gpc1',
            'sc-set-gpt',
            'sc-set-gpt0',
            'set-header',
            'set-headers-bin',
            'set-log-level',
            'set-map',
            'set-status',
            'set-var',
            'set-var-fmt',
            'strict-mode',
            'unset-var',
            'do-log',
          ]),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpAfterResponseRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          acl_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          capture_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          capture_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capture_sample: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
          ),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          hdr_expr: Schema.optionalKey(Schema.String),
          hdr_format: Schema.optionalKey(Schema.String),
          hdr_match: Schema.optionalKey(Schema.String),
          hdr_method: Schema.optionalKey(Schema.String),
          hdr_name: Schema.optionalKey(Schema.String),
          hdr_prefix: Schema.optionalKey(Schema.String),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          map_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_valuefmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          sc_expr: Schema.optionalKey(Schema.String),
          sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          status: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(100),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          status_reason: Schema.optionalKey(Schema.String),
          strict_mode: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          type: Schema.Literals([
            'add-header',
            'add-headers-bin',
            'allow',
            'capture',
            'del-acl',
            'del-header',
            'del-headers-bin',
            'del-map',
            'replace-header',
            'replace-value',
            'sc-add-gpc',
            'sc-inc-gpc',
            'sc-inc-gpc0',
            'sc-inc-gpc1',
            'sc-set-gpt',
            'sc-set-gpt0',
            'set-header',
            'set-headers-bin',
            'set-log-level',
            'set-map',
            'set-status',
            'set-var',
            'set-var-fmt',
            'strict-mode',
            'unset-var',
            'do-log',
          ]),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpAfterResponseRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpChecks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpChecksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpChecks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: HttpChecksSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpChecksSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpCheckSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addr: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          alpn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          body: Schema.optionalKey(Schema.String),
          body_log_format: Schema.optionalKey(Schema.String),
          check_comment: Schema.optionalKey(Schema.String),
          default: Schema.optionalKey(Schema.Boolean),
          error_status: Schema.optionalKey(
            Schema.Literals(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']),
          ),
          exclamation_mark: Schema.optionalKey(Schema.Boolean),
          headers: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          linger: Schema.optionalKey(Schema.Boolean),
          match: Schema.optionalKey(
            Schema.Literals(['status', 'rstatus', 'hdr', 'fhdr', 'string', 'rstring']),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          method: Schema.optionalKey(
            Schema.Literals([
              'HEAD',
              'PUT',
              'POST',
              'GET',
              'TRACE',
              'PATCH',
              'DELETE',
              'CONNECT',
              'OPTIONS',
            ]),
          ),
          min_recv: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          ok_status: Schema.optionalKey(Schema.Literals(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
          on_error: Schema.optionalKey(Schema.String),
          on_success: Schema.optionalKey(Schema.String),
          pattern: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ),
          ),
          port_string: Schema.optionalKey(Schema.String),
          proto: Schema.optionalKey(Schema.String),
          send_proxy: Schema.optionalKey(Schema.Boolean),
          sni: Schema.optionalKey(Schema.String),
          ssl: Schema.optionalKey(Schema.Boolean),
          'status-code': Schema.optionalKey(Schema.String),
          tout_status: Schema.optionalKey(Schema.Literals(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
          type: Schema.Literals([
            'comment',
            'connect',
            'disable-on-404',
            'expect',
            'send',
            'send-state',
            'set-var',
            'set-var-fmt',
            'unset-var',
          ]),
          uri: Schema.optionalKey(Schema.String),
          uri_log_format: Schema.optionalKey(Schema.String),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          via_socks4: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpCheckSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addr: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          alpn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          body: Schema.optionalKey(Schema.String),
          body_log_format: Schema.optionalKey(Schema.String),
          check_comment: Schema.optionalKey(Schema.String),
          default: Schema.optionalKey(Schema.Boolean),
          error_status: Schema.optionalKey(
            Schema.Literals(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']),
          ),
          exclamation_mark: Schema.optionalKey(Schema.Boolean),
          headers: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          linger: Schema.optionalKey(Schema.Boolean),
          match: Schema.optionalKey(
            Schema.Literals(['status', 'rstatus', 'hdr', 'fhdr', 'string', 'rstring']),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          method: Schema.optionalKey(
            Schema.Literals([
              'HEAD',
              'PUT',
              'POST',
              'GET',
              'TRACE',
              'PATCH',
              'DELETE',
              'CONNECT',
              'OPTIONS',
            ]),
          ),
          min_recv: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          ok_status: Schema.optionalKey(Schema.Literals(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
          on_error: Schema.optionalKey(Schema.String),
          on_success: Schema.optionalKey(Schema.String),
          pattern: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ),
          ),
          port_string: Schema.optionalKey(Schema.String),
          proto: Schema.optionalKey(Schema.String),
          send_proxy: Schema.optionalKey(Schema.Boolean),
          sni: Schema.optionalKey(Schema.String),
          ssl: Schema.optionalKey(Schema.Boolean),
          'status-code': Schema.optionalKey(Schema.String),
          tout_status: Schema.optionalKey(Schema.Literals(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
          type: Schema.Literals([
            'comment',
            'connect',
            'disable-on-404',
            'expect',
            'send',
            'send-state',
            'set-var',
            'set-var-fmt',
            'unset-var',
          ]),
          uri: Schema.optionalKey(Schema.String),
          uri_log_format: Schema.optionalKey(Schema.String),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          via_socks4: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpCheckSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpErrorRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpErrorRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpErrorRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: HttpErrorRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpErrorRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpErrorRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          return_content: Schema.optionalKey(Schema.String),
          return_content_format: Schema.optionalKey(
            Schema.Literals([
              'default-errorfiles',
              'errorfile',
              'errorfiles',
              'file',
              'lf-file',
              'string',
              'lf-string',
            ]),
          ),
          return_content_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          return_hdrs: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          status: Schema.Literals([
            200, 400, 401, 403, 404, 405, 407, 408, 410, 413, 425, 429, 500, 501, 502, 503, 504,
          ]),
          type: Schema.Literal('status'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpErrorRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          return_content: Schema.optionalKey(Schema.String),
          return_content_format: Schema.optionalKey(
            Schema.Literals([
              'default-errorfiles',
              'errorfile',
              'errorfiles',
              'file',
              'lf-file',
              'string',
              'lf-string',
            ]),
          ),
          return_content_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          return_hdrs: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          status: Schema.Literals([
            200, 400, 401, 403, 404, 405, 407, 408, 410, 413, 425, 429, 500, 501, 502, 503, 504,
          ]),
          type: Schema.Literal('status'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpErrorRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpRequestRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpRequestRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpRequestRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: HttpRequestRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpRequestRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpRequestRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          acl_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          auth_realm: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          bandwidth_limit_limit: Schema.optionalKey(Schema.String),
          bandwidth_limit_name: Schema.optionalKey(Schema.String),
          bandwidth_limit_period: Schema.optionalKey(Schema.String),
          cache_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          capture_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          capture_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capture_sample: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
          ),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          deny_status: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          expr: Schema.optionalKey(Schema.String),
          hdr_expr: Schema.optionalKey(Schema.String),
          hdr_format: Schema.optionalKey(Schema.String),
          hdr_match: Schema.optionalKey(Schema.String),
          hdr_method: Schema.optionalKey(Schema.String),
          hdr_name: Schema.optionalKey(Schema.String),
          hdr_prefix: Schema.optionalKey(Schema.String),
          hint_format: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          hint_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          lua_params: Schema.optionalKey(Schema.String),
          map_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_valuefmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          mark_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          method_fmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          nice_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-1024),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          no_early_hints: Schema.optionalKey(Schema.Boolean),
          normalizer: Schema.optionalKey(
            Schema.Literals([
              'fragment-encode',
              'fragment-strip',
              'path-merge-slashes',
              'path-strip-dot',
              'path-strip-dotdot',
              'percent-decode-unreserved',
              'percent-to-uppercase',
              'query-sort-by-name',
            ]),
          ),
          normalizer_full: Schema.optionalKey(Schema.Boolean),
          normalizer_strict: Schema.optionalKey(Schema.Boolean),
          path_fmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          path_match: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          protocol: Schema.optionalKey(Schema.Literals(['ipv4', 'ipv6'])),
          'query-fmt': Schema.optionalKey(Schema.String),
          redir_code: Schema.optionalKey(Schema.NullOr(Schema.Literals([301, 302, 303, 307, 308]))),
          redir_option: Schema.optionalKey(Schema.String),
          redir_type: Schema.optionalKey(Schema.Literals(['location', 'prefix', 'scheme'])),
          redir_value: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          resolvers: Schema.optionalKey(Schema.String),
          return_content: Schema.optionalKey(Schema.String),
          return_content_format: Schema.optionalKey(
            Schema.Literals([
              'default-errorfiles',
              'errorfile',
              'errorfiles',
              'file',
              'lf-file',
              'string',
              'lf-string',
            ]),
          ),
          return_content_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          return_hdrs: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          return_status_code: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_expr: Schema.optionalKey(Schema.String),
          sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          service_name: Schema.optionalKey(Schema.String),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_group: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          strict_mode: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          timeout: Schema.optionalKey(Schema.String),
          timeout_type: Schema.optionalKey(
            Schema.Literals(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
          ),
          tos_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          track_sc_key: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          track_sc_stick_counter: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())),
          ),
          track_sc_table: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          type: Schema.Literals([
            'add-acl',
            'add-header',
            'add-headers-bin',
            'allow',
            'auth',
            'cache-use',
            'capture',
            'del-acl',
            'del-header',
            'del-headers-bin',
            'del-map',
            'deny',
            'disable-l7-retry',
            'do-resolve',
            'early-hint',
            'lua',
            'normalize-uri',
            'pause',
            'redirect',
            'reject',
            'replace-header',
            'replace-path',
            'replace-pathq',
            'replace-uri',
            'replace-value',
            'return',
            'sc-add-gpc',
            'sc-inc-gpc',
            'sc-inc-gpc0',
            'sc-inc-gpc1',
            'sc-set-gpt',
            'sc-set-gpt0',
            'send-spoe-group',
            'set-bc-mark',
            'set-bc-tos',
            'set-dst',
            'set-dst-port',
            'set-fc-mark',
            'set-fc-tos',
            'set-header',
            'set-headers-bin',
            'set-log-level',
            'set-map',
            'set-mark',
            'set-method',
            'set-nice',
            'set-path',
            'set-pathq',
            'set-priority-class',
            'set-priority-offset',
            'set-query',
            'set-src',
            'set-src-port',
            'set-timeout',
            'set-tos',
            'set-uri',
            'set-var',
            'set-var-fmt',
            'silent-drop',
            'strict-mode',
            'tarpit',
            'track-sc',
            'unset-var',
            'use-service',
            'wait-for-body',
            'wait-for-handshake',
            'set-bandwidth-limit',
            'set-retries',
            'do-log',
          ]),
          'uri-fmt': Schema.optionalKey(Schema.String),
          'uri-match': Schema.optionalKey(Schema.String),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          wait_at_least: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          wait_time: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpRequestRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          acl_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          auth_realm: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          bandwidth_limit_limit: Schema.optionalKey(Schema.String),
          bandwidth_limit_name: Schema.optionalKey(Schema.String),
          bandwidth_limit_period: Schema.optionalKey(Schema.String),
          cache_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          capture_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          capture_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capture_sample: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
          ),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          deny_status: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          expr: Schema.optionalKey(Schema.String),
          hdr_expr: Schema.optionalKey(Schema.String),
          hdr_format: Schema.optionalKey(Schema.String),
          hdr_match: Schema.optionalKey(Schema.String),
          hdr_method: Schema.optionalKey(Schema.String),
          hdr_name: Schema.optionalKey(Schema.String),
          hdr_prefix: Schema.optionalKey(Schema.String),
          hint_format: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          hint_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          lua_params: Schema.optionalKey(Schema.String),
          map_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_valuefmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          mark_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          method_fmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          nice_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-1024),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          no_early_hints: Schema.optionalKey(Schema.Boolean),
          normalizer: Schema.optionalKey(
            Schema.Literals([
              'fragment-encode',
              'fragment-strip',
              'path-merge-slashes',
              'path-strip-dot',
              'path-strip-dotdot',
              'percent-decode-unreserved',
              'percent-to-uppercase',
              'query-sort-by-name',
            ]),
          ),
          normalizer_full: Schema.optionalKey(Schema.Boolean),
          normalizer_strict: Schema.optionalKey(Schema.Boolean),
          path_fmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          path_match: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          protocol: Schema.optionalKey(Schema.Literals(['ipv4', 'ipv6'])),
          'query-fmt': Schema.optionalKey(Schema.String),
          redir_code: Schema.optionalKey(Schema.NullOr(Schema.Literals([301, 302, 303, 307, 308]))),
          redir_option: Schema.optionalKey(Schema.String),
          redir_type: Schema.optionalKey(Schema.Literals(['location', 'prefix', 'scheme'])),
          redir_value: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          resolvers: Schema.optionalKey(Schema.String),
          return_content: Schema.optionalKey(Schema.String),
          return_content_format: Schema.optionalKey(
            Schema.Literals([
              'default-errorfiles',
              'errorfile',
              'errorfiles',
              'file',
              'lf-file',
              'string',
              'lf-string',
            ]),
          ),
          return_content_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          return_hdrs: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          return_status_code: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_expr: Schema.optionalKey(Schema.String),
          sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          service_name: Schema.optionalKey(Schema.String),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_group: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          strict_mode: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          timeout: Schema.optionalKey(Schema.String),
          timeout_type: Schema.optionalKey(
            Schema.Literals(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
          ),
          tos_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          track_sc_key: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          track_sc_stick_counter: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())),
          ),
          track_sc_table: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          type: Schema.Literals([
            'add-acl',
            'add-header',
            'add-headers-bin',
            'allow',
            'auth',
            'cache-use',
            'capture',
            'del-acl',
            'del-header',
            'del-headers-bin',
            'del-map',
            'deny',
            'disable-l7-retry',
            'do-resolve',
            'early-hint',
            'lua',
            'normalize-uri',
            'pause',
            'redirect',
            'reject',
            'replace-header',
            'replace-path',
            'replace-pathq',
            'replace-uri',
            'replace-value',
            'return',
            'sc-add-gpc',
            'sc-inc-gpc',
            'sc-inc-gpc0',
            'sc-inc-gpc1',
            'sc-set-gpt',
            'sc-set-gpt0',
            'send-spoe-group',
            'set-bc-mark',
            'set-bc-tos',
            'set-dst',
            'set-dst-port',
            'set-fc-mark',
            'set-fc-tos',
            'set-header',
            'set-headers-bin',
            'set-log-level',
            'set-map',
            'set-mark',
            'set-method',
            'set-nice',
            'set-path',
            'set-pathq',
            'set-priority-class',
            'set-priority-offset',
            'set-query',
            'set-src',
            'set-src-port',
            'set-timeout',
            'set-tos',
            'set-uri',
            'set-var',
            'set-var-fmt',
            'silent-drop',
            'strict-mode',
            'tarpit',
            'track-sc',
            'unset-var',
            'use-service',
            'wait-for-body',
            'wait-for-handshake',
            'set-bandwidth-limit',
            'set-retries',
            'do-log',
          ]),
          'uri-fmt': Schema.optionalKey(Schema.String),
          'uri-match': Schema.optionalKey(Schema.String),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          wait_at_least: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          wait_time: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpRequestRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpResponseRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpResponseRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpResponseRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: HttpResponseRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpResponseRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpResponseRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          acl_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          bandwidth_limit_limit: Schema.optionalKey(Schema.String),
          bandwidth_limit_name: Schema.optionalKey(Schema.String),
          bandwidth_limit_period: Schema.optionalKey(Schema.String),
          cache_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          capture_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          capture_sample: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          deny_status: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          expr: Schema.optionalKey(Schema.String),
          hdr_expr: Schema.optionalKey(Schema.String),
          hdr_format: Schema.optionalKey(Schema.String),
          hdr_match: Schema.optionalKey(Schema.String),
          hdr_method: Schema.optionalKey(Schema.String),
          hdr_name: Schema.optionalKey(Schema.String),
          hdr_prefix: Schema.optionalKey(Schema.String),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          lua_params: Schema.optionalKey(Schema.String),
          map_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_valuefmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          mark_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          nice_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-1024),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          redir_code: Schema.optionalKey(Schema.NullOr(Schema.Literals([301, 302, 303, 307, 308]))),
          redir_option: Schema.optionalKey(Schema.String),
          redir_type: Schema.optionalKey(Schema.Literals(['location', 'prefix', 'scheme'])),
          redir_value: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          return_content: Schema.optionalKey(Schema.String),
          return_content_format: Schema.optionalKey(
            Schema.Literals([
              'default-errorfiles',
              'errorfile',
              'errorfiles',
              'file',
              'lf-file',
              'string',
              'lf-string',
            ]),
          ),
          return_content_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          return_hdrs: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          return_status_code: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_expr: Schema.optionalKey(Schema.String),
          sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_group: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          status: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(100),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          status_reason: Schema.optionalKey(Schema.String),
          strict_mode: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          timeout: Schema.optionalKey(Schema.String),
          timeout_type: Schema.optionalKey(
            Schema.Literals(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
          ),
          tos_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          track_sc_key: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          track_sc_stick_counter: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())),
          ),
          track_sc_table: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          type: Schema.Literals([
            'add-acl',
            'add-header',
            'add-headers-bin',
            'allow',
            'cache-store',
            'capture',
            'del-acl',
            'del-header',
            'del-headers-bin',
            'del-map',
            'deny',
            'lua',
            'pause',
            'redirect',
            'replace-header',
            'replace-value',
            'return',
            'sc-add-gpc',
            'sc-inc-gpc',
            'sc-inc-gpc0',
            'sc-inc-gpc1',
            'sc-set-gpt',
            'sc-set-gpt0',
            'send-spoe-group',
            'set-fc-mark',
            'set-fc-tos',
            'set-header',
            'set-headers-bin',
            'set-log-level',
            'set-map',
            'set-mark',
            'set-nice',
            'set-status',
            'set-timeout',
            'set-tos',
            'set-var',
            'set-var-fmt',
            'silent-drop',
            'strict-mode',
            'track-sc',
            'unset-var',
            'wait-for-body',
            'set-bandwidth-limit',
            'do-log',
          ]),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          wait_at_least: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          wait_time: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpResponseRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          acl_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          bandwidth_limit_limit: Schema.optionalKey(Schema.String),
          bandwidth_limit_name: Schema.optionalKey(Schema.String),
          bandwidth_limit_period: Schema.optionalKey(Schema.String),
          cache_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          capture_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          capture_sample: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          deny_status: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          expr: Schema.optionalKey(Schema.String),
          hdr_expr: Schema.optionalKey(Schema.String),
          hdr_format: Schema.optionalKey(Schema.String),
          hdr_match: Schema.optionalKey(Schema.String),
          hdr_method: Schema.optionalKey(Schema.String),
          hdr_name: Schema.optionalKey(Schema.String),
          hdr_prefix: Schema.optionalKey(Schema.String),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          lua_params: Schema.optionalKey(Schema.String),
          map_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_valuefmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          mark_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          nice_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-1024),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          redir_code: Schema.optionalKey(Schema.NullOr(Schema.Literals([301, 302, 303, 307, 308]))),
          redir_option: Schema.optionalKey(Schema.String),
          redir_type: Schema.optionalKey(Schema.Literals(['location', 'prefix', 'scheme'])),
          redir_value: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          return_content: Schema.optionalKey(Schema.String),
          return_content_format: Schema.optionalKey(
            Schema.Literals([
              'default-errorfiles',
              'errorfile',
              'errorfiles',
              'file',
              'lf-file',
              'string',
              'lf-string',
            ]),
          ),
          return_content_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          return_hdrs: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          return_status_code: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_expr: Schema.optionalKey(Schema.String),
          sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_group: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          status: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(100),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          status_reason: Schema.optionalKey(Schema.String),
          strict_mode: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          timeout: Schema.optionalKey(Schema.String),
          timeout_type: Schema.optionalKey(
            Schema.Literals(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
          ),
          tos_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          track_sc_key: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          track_sc_stick_counter: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())),
          ),
          track_sc_table: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          type: Schema.Literals([
            'add-acl',
            'add-header',
            'add-headers-bin',
            'allow',
            'cache-store',
            'capture',
            'del-acl',
            'del-header',
            'del-headers-bin',
            'del-map',
            'deny',
            'lua',
            'pause',
            'redirect',
            'replace-header',
            'replace-value',
            'return',
            'sc-add-gpc',
            'sc-inc-gpc',
            'sc-inc-gpc0',
            'sc-inc-gpc1',
            'sc-set-gpt',
            'sc-set-gpt0',
            'send-spoe-group',
            'set-fc-mark',
            'set-fc-tos',
            'set-header',
            'set-headers-bin',
            'set-log-level',
            'set-map',
            'set-mark',
            'set-nice',
            'set-status',
            'set-timeout',
            'set-tos',
            'set-var',
            'set-var-fmt',
            'silent-drop',
            'strict-mode',
            'track-sc',
            'unset-var',
            'wait-for-body',
            'set-bandwidth-limit',
            'do-log',
          ]),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          wait_at_least: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          wait_time: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpResponseRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameLogTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameLogTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: LogTargetsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          facility: Schema.optionalKey(
            Schema.Literals([
              'kern',
              'user',
              'mail',
              'daemon',
              'auth',
              'syslog',
              'lpr',
              'news',
              'uucp',
              'cron',
              'auth2',
              'ftp',
              'ntp',
              'audit',
              'alert',
              'cron2',
              'local0',
              'local1',
              'local2',
              'local3',
              'local4',
              'local5',
              'local6',
              'local7',
            ]),
          ),
          format: Schema.optionalKey(
            Schema.Literals([
              'local',
              'rfc3164',
              'rfc5424',
              'priority',
              'short',
              'timed',
              'iso',
              'raw',
            ]),
          ),
          global: Schema.optionalKey(Schema.Boolean),
          length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          minlevel: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          nolog: Schema.optionalKey(Schema.Boolean),
          profile: Schema.optionalKey(Schema.String),
          sample_range: Schema.optionalKey(Schema.String),
          sample_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          facility: Schema.optionalKey(
            Schema.Literals([
              'kern',
              'user',
              'mail',
              'daemon',
              'auth',
              'syslog',
              'lpr',
              'news',
              'uucp',
              'cron',
              'auth2',
              'ftp',
              'ntp',
              'audit',
              'alert',
              'cron2',
              'local0',
              'local1',
              'local2',
              'local3',
              'local4',
              'local5',
              'local6',
              'local7',
            ]),
          ),
          format: Schema.optionalKey(
            Schema.Literals([
              'local',
              'rfc3164',
              'rfc5424',
              'priority',
              'short',
              'timed',
              'iso',
              'raw',
            ]),
          ),
          global: Schema.optionalKey(Schema.Boolean),
          length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          minlevel: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          nolog: Schema.optionalKey(Schema.Boolean),
          profile: Schema.optionalKey(Schema.String),
          sample_range: Schema.optionalKey(Schema.String),
          sample_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServerSwitchingRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerSwitchingRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameServerSwitchingRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: ServerSwitchingRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerSwitchingRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerSwitchingRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          target_server: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerSwitchingRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          target_server: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerSwitchingRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServerTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerTemplatesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameServerTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: ServerTemplateSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefix: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefix: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: ServerTemplateSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefix: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: ServerSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServersName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameServersName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: ServerSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameServersName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameStickRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StickRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameStickRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: StickRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StickRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameStickRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StickRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameStickRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          pattern: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          table: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          type: Schema.Literals(['match', 'on', 'store-request', 'store-response']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StickRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameStickRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          pattern: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          table: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          type: Schema.Literals(['match', 'on', 'store-request', 'store-response']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StickRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameStickRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpChecks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpChecksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpChecks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: TcpChecksSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpChecksSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpCheckSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          action: Schema.Literals([
            'comment',
            'connect',
            'expect',
            'send',
            'send-lf',
            'send-binary',
            'send-binary-lf',
            'set-var',
            'set-var-fmt',
            'unset-var',
          ]),
          addr: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          alpn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          check_comment: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(Schema.String),
          default: Schema.optionalKey(Schema.Boolean),
          error_status: Schema.optionalKey(
            Schema.Literals(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']),
          ),
          exclamation_mark: Schema.optionalKey(Schema.Boolean),
          fmt: Schema.optionalKey(Schema.String),
          hex_fmt: Schema.optionalKey(Schema.String),
          hex_string: Schema.optionalKey(Schema.String),
          linger: Schema.optionalKey(Schema.Boolean),
          match: Schema.optionalKey(
            Schema.Literals(['string', 'rstring', 'string-lf', 'binary', 'rbinary', 'binary-lf']),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          min_recv: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ok_status: Schema.optionalKey(Schema.Literals(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
          on_error: Schema.optionalKey(Schema.String),
          on_success: Schema.optionalKey(Schema.String),
          pattern: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ),
          ),
          port_string: Schema.optionalKey(Schema.String),
          proto: Schema.optionalKey(Schema.String),
          send_proxy: Schema.optionalKey(Schema.Boolean),
          sni: Schema.optionalKey(Schema.String),
          ssl: Schema.optionalKey(Schema.Boolean),
          'status-code': Schema.optionalKey(Schema.String),
          tout_status: Schema.optionalKey(Schema.Literals(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
          var_expr: Schema.optionalKey(Schema.String),
          var_fmt: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          via_socks4: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpCheckSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          action: Schema.Literals([
            'comment',
            'connect',
            'expect',
            'send',
            'send-lf',
            'send-binary',
            'send-binary-lf',
            'set-var',
            'set-var-fmt',
            'unset-var',
          ]),
          addr: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          alpn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          check_comment: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(Schema.String),
          default: Schema.optionalKey(Schema.Boolean),
          error_status: Schema.optionalKey(
            Schema.Literals(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']),
          ),
          exclamation_mark: Schema.optionalKey(Schema.Boolean),
          fmt: Schema.optionalKey(Schema.String),
          hex_fmt: Schema.optionalKey(Schema.String),
          hex_string: Schema.optionalKey(Schema.String),
          linger: Schema.optionalKey(Schema.Boolean),
          match: Schema.optionalKey(
            Schema.Literals(['string', 'rstring', 'string-lf', 'binary', 'rbinary', 'binary-lf']),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          min_recv: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ok_status: Schema.optionalKey(Schema.Literals(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
          on_error: Schema.optionalKey(Schema.String),
          on_success: Schema.optionalKey(Schema.String),
          pattern: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ),
          ),
          port_string: Schema.optionalKey(Schema.String),
          proto: Schema.optionalKey(Schema.String),
          send_proxy: Schema.optionalKey(Schema.Boolean),
          sni: Schema.optionalKey(Schema.String),
          ssl: Schema.optionalKey(Schema.Boolean),
          'status-code': Schema.optionalKey(Schema.String),
          tout_status: Schema.optionalKey(Schema.Literals(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
          var_expr: Schema.optionalKey(Schema.String),
          var_fmt: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          via_socks4: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpCheckSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpRequestRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpRequestRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpRequestRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: TcpRequestRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpRequestRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpRequestRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          action: Schema.optionalKey(
            Schema.Literals([
              'accept',
              'attach-srv',
              'capture',
              'do-resolve',
              'expect-netscaler-cip',
              'expect-proxy',
              'lua',
              'reject',
              'sc-add-gpc',
              'sc-inc-gpc',
              'sc-inc-gpc0',
              'sc-inc-gpc1',
              'sc-set-gpt',
              'sc-set-gpt0',
              'send-spoe-group',
              'set-bandwidth-limit',
              'set-bc-mark',
              'set-bc-tos',
              'set-dst-port',
              'set-dst',
              'set-fc-mark',
              'set-fc-tos',
              'set-log-level',
              'set-mark',
              'set-nice',
              'set-priority-class',
              'set-priority-offset',
              'set-src',
              'set-src-port',
              'set-tos',
              'set-var',
              'set-var-fmt',
              'silent-drop',
              'switch-mode',
              'track-sc',
              'unset-var',
              'use-service',
              'set-retries',
              'do-log',
            ]),
          ),
          bandwidth_limit_limit: Schema.optionalKey(Schema.String),
          bandwidth_limit_name: Schema.optionalKey(Schema.String),
          bandwidth_limit_period: Schema.optionalKey(Schema.String),
          capture_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capture_sample: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
          ),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          expr: Schema.optionalKey(Schema.String),
          gpt_value: Schema.optionalKey(Schema.String),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          lua_params: Schema.optionalKey(Schema.String),
          mark_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          nice_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-1024),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          resolve_protocol: Schema.optionalKey(Schema.Literals(['ipv4', 'ipv6'])),
          resolve_resolvers: Schema.optionalKey(Schema.String),
          resolve_var: Schema.optionalKey(Schema.String),
          rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.String),
          sc_inc_id: Schema.optionalKey(Schema.String),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          server_name: Schema.optionalKey(Schema.String),
          service_name: Schema.optionalKey(Schema.String),
          spoe_engine_name: Schema.optionalKey(Schema.String),
          spoe_group_name: Schema.optionalKey(Schema.String),
          switch_mode_proto: Schema.optionalKey(Schema.String),
          timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          tos_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          track_key: Schema.optionalKey(Schema.String),
          track_stick_counter: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())),
          ),
          track_table: Schema.optionalKey(Schema.String),
          type: Schema.Literals(['connection', 'content', 'inspect-delay', 'session']),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpRequestRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          action: Schema.optionalKey(
            Schema.Literals([
              'accept',
              'attach-srv',
              'capture',
              'do-resolve',
              'expect-netscaler-cip',
              'expect-proxy',
              'lua',
              'reject',
              'sc-add-gpc',
              'sc-inc-gpc',
              'sc-inc-gpc0',
              'sc-inc-gpc1',
              'sc-set-gpt',
              'sc-set-gpt0',
              'send-spoe-group',
              'set-bandwidth-limit',
              'set-bc-mark',
              'set-bc-tos',
              'set-dst-port',
              'set-dst',
              'set-fc-mark',
              'set-fc-tos',
              'set-log-level',
              'set-mark',
              'set-nice',
              'set-priority-class',
              'set-priority-offset',
              'set-src',
              'set-src-port',
              'set-tos',
              'set-var',
              'set-var-fmt',
              'silent-drop',
              'switch-mode',
              'track-sc',
              'unset-var',
              'use-service',
              'set-retries',
              'do-log',
            ]),
          ),
          bandwidth_limit_limit: Schema.optionalKey(Schema.String),
          bandwidth_limit_name: Schema.optionalKey(Schema.String),
          bandwidth_limit_period: Schema.optionalKey(Schema.String),
          capture_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capture_sample: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
          ),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          expr: Schema.optionalKey(Schema.String),
          gpt_value: Schema.optionalKey(Schema.String),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          lua_params: Schema.optionalKey(Schema.String),
          mark_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          nice_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-1024),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          resolve_protocol: Schema.optionalKey(Schema.Literals(['ipv4', 'ipv6'])),
          resolve_resolvers: Schema.optionalKey(Schema.String),
          resolve_var: Schema.optionalKey(Schema.String),
          rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.String),
          sc_inc_id: Schema.optionalKey(Schema.String),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          server_name: Schema.optionalKey(Schema.String),
          service_name: Schema.optionalKey(Schema.String),
          spoe_engine_name: Schema.optionalKey(Schema.String),
          spoe_group_name: Schema.optionalKey(Schema.String),
          switch_mode_proto: Schema.optionalKey(Schema.String),
          timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          tos_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          track_key: Schema.optionalKey(Schema.String),
          track_stick_counter: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())),
          ),
          track_table: Schema.optionalKey(Schema.String),
          type: Schema.Literals(['connection', 'content', 'inspect-delay', 'session']),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpRequestRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpResponseRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpResponseRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpResponseRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: TcpResponseRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpResponseRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpResponseRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          action: Schema.optionalKey(
            Schema.Literals([
              'accept',
              'close',
              'lua',
              'reject',
              'sc-add-gpc',
              'sc-inc-gpc',
              'sc-inc-gpc0',
              'sc-inc-gpc1',
              'sc-set-gpt',
              'sc-set-gpt0',
              'send-spoe-group',
              'set-bandwidth-limit',
              'set-fc-mark',
              'set-fc-tos',
              'set-log-level',
              'set-mark',
              'set-nice',
              'set-tos',
              'set-var',
              'set-var-fmt',
              'silent-drop',
              'unset-var',
              'do-log',
            ]),
          ),
          bandwidth_limit_limit: Schema.optionalKey(Schema.String),
          bandwidth_limit_name: Schema.optionalKey(Schema.String),
          bandwidth_limit_period: Schema.optionalKey(Schema.String),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          expr: Schema.optionalKey(Schema.String),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          lua_params: Schema.optionalKey(Schema.String),
          mark_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          nice_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-1024),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_expr: Schema.optionalKey(Schema.String),
          sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_group: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          tos_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          type: Schema.Literals(['content', 'inspect-delay']),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpResponseRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          action: Schema.optionalKey(
            Schema.Literals([
              'accept',
              'close',
              'lua',
              'reject',
              'sc-add-gpc',
              'sc-inc-gpc',
              'sc-inc-gpc0',
              'sc-inc-gpc1',
              'sc-set-gpt',
              'sc-set-gpt0',
              'send-spoe-group',
              'set-bandwidth-limit',
              'set-fc-mark',
              'set-fc-tos',
              'set-log-level',
              'set-mark',
              'set-nice',
              'set-tos',
              'set-var',
              'set-var-fmt',
              'silent-drop',
              'unset-var',
              'do-log',
            ]),
          ),
          bandwidth_limit_limit: Schema.optionalKey(Schema.String),
          bandwidth_limit_name: Schema.optionalKey(Schema.String),
          bandwidth_limit_period: Schema.optionalKey(Schema.String),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          expr: Schema.optionalKey(Schema.String),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          lua_params: Schema.optionalKey(Schema.String),
          mark_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          nice_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-1024),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_expr: Schema.optionalKey(Schema.String),
          sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_group: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          tos_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          type: Schema.Literals(['content', 'inspect-delay']),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpResponseRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCaches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ transaction_id: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CachesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationCaches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          early_hints: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                mode: Schema.Literals(['on', 'off', 'only']),
                ratio: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(99),
                    ),
                  ),
                ),
              }),
            ),
          ),
          max_age: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          max_object_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          max_secondary_entries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)),
          process_vary: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          total_max_size: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(4095),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CacheSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCachesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, transaction_id: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CacheSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationCachesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          early_hints: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                mode: Schema.Literals(['on', 'off', 'only']),
                ratio: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(99),
                    ),
                  ),
                ),
              }),
            ),
          ),
          max_age: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          max_object_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          max_secondary_entries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          process_vary: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          total_max_size: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(4095),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CacheSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationCachesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCrtStores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CrtStoresSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationCrtStores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: CrtStoreSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CrtStoreSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          crt_store: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CrtLoadsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          crt_store: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acme: Schema.optionalKey(
            Schema.String.annotate({ description: 'ACME section name to use' }),
          ),
          alias: Schema.optionalKey(Schema.String.annotate({ description: 'Certificate alias' })),
          bits: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Number of bits used with generate-dummy and the RSA key type (default 2048)',
            }),
          ),
          certificate: Schema.String.annotate({ description: 'Certificate filename' }),
          curves: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Curves used with generate-dummy and the ECDSA key type (default P-384)',
            }),
          ),
          domains: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of domains used to generate the certificate with ACME',
            }),
          ),
          generate_dummy: Schema.optionalKey(
            Schema.Literals(['enabled', 'disabled']).annotate({
              description:
                'Generate a private key and self-signed certificate at configuration parsing time (default disabled)',
            }),
          ),
          ips: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of IP addresses included as IP SANs in the ACME certificate',
            }),
          ),
          issuer: Schema.optionalKey(
            Schema.String.annotate({ description: 'OCSP issuer filename' }),
          ),
          jwt: Schema.optionalKey(
            Schema.Literals(['enabled', 'disabled']).annotate({
              description:
                'Allow this certificate to be used for JWT validation or decryption (default disabled)',
            }),
          ),
          key: Schema.optionalKey(Schema.String.annotate({ description: 'Private key filename' })),
          keytype: Schema.optionalKey(
            Schema.Literals(['RSA', 'ECDSA']).annotate({
              description: 'Private key type used with generate-dummy (default RSA)',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          ocsp: Schema.optionalKey(
            Schema.String.annotate({ description: 'OCSP response filename' }),
          ),
          ocsp_update: Schema.optionalKey(
            Schema.Literals(['enabled', 'disabled']).annotate({
              description: 'Automatic OCSP response update',
            }),
          ),
          sctl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Signed Certificate Timestamp List filename' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CrtLoadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          crt_store: Schema.String,
          certificate: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CrtLoadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          crt_store: Schema.String,
          certificate: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acme: Schema.optionalKey(
            Schema.String.annotate({ description: 'ACME section name to use' }),
          ),
          alias: Schema.optionalKey(Schema.String.annotate({ description: 'Certificate alias' })),
          bits: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Number of bits used with generate-dummy and the RSA key type (default 2048)',
            }),
          ),
          curves: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Curves used with generate-dummy and the ECDSA key type (default P-384)',
            }),
          ),
          domains: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of domains used to generate the certificate with ACME',
            }),
          ),
          generate_dummy: Schema.optionalKey(
            Schema.Literals(['enabled', 'disabled']).annotate({
              description:
                'Generate a private key and self-signed certificate at configuration parsing time (default disabled)',
            }),
          ),
          ips: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of IP addresses included as IP SANs in the ACME certificate',
            }),
          ),
          issuer: Schema.optionalKey(
            Schema.String.annotate({ description: 'OCSP issuer filename' }),
          ),
          jwt: Schema.optionalKey(
            Schema.Literals(['enabled', 'disabled']).annotate({
              description:
                'Allow this certificate to be used for JWT validation or decryption (default disabled)',
            }),
          ),
          key: Schema.optionalKey(Schema.String.annotate({ description: 'Private key filename' })),
          keytype: Schema.optionalKey(
            Schema.Literals(['RSA', 'ECDSA']).annotate({
              description: 'Private key type used with generate-dummy (default RSA)',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          ocsp: Schema.optionalKey(
            Schema.String.annotate({ description: 'OCSP response filename' }),
          ),
          ocsp_update: Schema.optionalKey(
            Schema.Literals(['enabled', 'disabled']).annotate({
              description: 'Automatic OCSP response update',
            }),
          ),
          sctl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Signed Certificate Timestamp List filename' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CrtLoadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          crt_store: Schema.String,
          certificate: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCrtStoresName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CrtStoreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationCrtStoresName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: CrtStoreSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CrtStoreSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationCrtStoresName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefaultsSectionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: DefaultsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefaultsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: DefaultsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefaultsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefaultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: DefaultsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefaultsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameAcls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          acl_name: Schema.optionalKey(Schema.String),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameAcls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: AclsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameAclsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameAclsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_name: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          criterion: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          value: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameAclsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_name: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          criterion: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          value: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameAclsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterConfigsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: FilterConfigsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterConfigsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          class: Schema.Literals([
            'trace',
            'http-comp-req',
            'http-comp-res',
            'decomp-req',
            'decomp-res',
            'spoe',
            'cache-store',
            'fcgi',
            'bwlim-in',
            'bwlim-out',
            'lua',
          ]),
          default_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          default_period: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9._-]+$/)).annotate({
              description:
                'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
            }),
          ),
          key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          lua_args: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          min_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          spoe_config: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          table: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
            }),
          ),
          trace_hexdump: Schema.optionalKey(Schema.Boolean),
          trace_max_fwd: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          trace_quiet: Schema.optionalKey(Schema.Boolean),
          trace_rnd_forwarding: Schema.optionalKey(Schema.Boolean),
          trace_rnd_parsing: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          class: Schema.Literals([
            'trace',
            'http-comp-req',
            'http-comp-res',
            'decomp-req',
            'decomp-res',
            'spoe',
            'cache-store',
            'fcgi',
            'bwlim-in',
            'bwlim-out',
            'lua',
          ]),
          default_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          default_period: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9._-]+$/)).annotate({
              description:
                'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
            }),
          ),
          key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          lua_args: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          min_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          spoe_config: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          table: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
            }),
          ),
          trace_hexdump: Schema.optionalKey(Schema.Boolean),
          trace_max_fwd: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          trace_quiet: Schema.optionalKey(Schema.Boolean),
          trace_rnd_forwarding: Schema.optionalKey(Schema.Boolean),
          trace_rnd_parsing: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: FilterRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          filters: Schema.Array(FilterSelectorSchema).check(Schema.isMinLength(1)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          type: Schema.Literals(['enable', 'disable']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          filters: Schema.Array(FilterSelectorSchema).check(Schema.isMinLength(1)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          type: Schema.Literals(['enable', 'disable']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterSequences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSequencesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterSequences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: FilterSequencesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSequencesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSequenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          rules: Schema.Array(FilterSequenceRuleSchema).check(Schema.isMinLength(1)),
          side: Schema.Literals(['global', 'request', 'response']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSequenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          rules: Schema.Array(FilterSequenceRuleSchema).check(Schema.isMinLength(1)),
          side: Schema.Literals(['global', 'request', 'response']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSequenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpAfterResponseRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: HttpAfterResponseRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpAfterResponseRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpAfterResponseRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          acl_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          capture_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          capture_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capture_sample: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
          ),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          hdr_expr: Schema.optionalKey(Schema.String),
          hdr_format: Schema.optionalKey(Schema.String),
          hdr_match: Schema.optionalKey(Schema.String),
          hdr_method: Schema.optionalKey(Schema.String),
          hdr_name: Schema.optionalKey(Schema.String),
          hdr_prefix: Schema.optionalKey(Schema.String),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          map_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_valuefmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          sc_expr: Schema.optionalKey(Schema.String),
          sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          status: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(100),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          status_reason: Schema.optionalKey(Schema.String),
          strict_mode: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          type: Schema.Literals([
            'add-header',
            'add-headers-bin',
            'allow',
            'capture',
            'del-acl',
            'del-header',
            'del-headers-bin',
            'del-map',
            'replace-header',
            'replace-value',
            'sc-add-gpc',
            'sc-inc-gpc',
            'sc-inc-gpc0',
            'sc-inc-gpc1',
            'sc-set-gpt',
            'sc-set-gpt0',
            'set-header',
            'set-headers-bin',
            'set-log-level',
            'set-map',
            'set-status',
            'set-var',
            'set-var-fmt',
            'strict-mode',
            'unset-var',
            'do-log',
          ]),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpAfterResponseRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          acl_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          capture_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          capture_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capture_sample: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
          ),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          hdr_expr: Schema.optionalKey(Schema.String),
          hdr_format: Schema.optionalKey(Schema.String),
          hdr_match: Schema.optionalKey(Schema.String),
          hdr_method: Schema.optionalKey(Schema.String),
          hdr_name: Schema.optionalKey(Schema.String),
          hdr_prefix: Schema.optionalKey(Schema.String),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          map_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_valuefmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          sc_expr: Schema.optionalKey(Schema.String),
          sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          status: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(100),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          status_reason: Schema.optionalKey(Schema.String),
          strict_mode: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          type: Schema.Literals([
            'add-header',
            'add-headers-bin',
            'allow',
            'capture',
            'del-acl',
            'del-header',
            'del-headers-bin',
            'del-map',
            'replace-header',
            'replace-value',
            'sc-add-gpc',
            'sc-inc-gpc',
            'sc-inc-gpc0',
            'sc-inc-gpc1',
            'sc-set-gpt',
            'sc-set-gpt0',
            'set-header',
            'set-headers-bin',
            'set-log-level',
            'set-map',
            'set-status',
            'set-var',
            'set-var-fmt',
            'strict-mode',
            'unset-var',
            'do-log',
          ]),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpAfterResponseRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpChecks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpChecksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpChecks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: HttpChecksSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpChecksSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpCheckSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addr: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          alpn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          body: Schema.optionalKey(Schema.String),
          body_log_format: Schema.optionalKey(Schema.String),
          check_comment: Schema.optionalKey(Schema.String),
          default: Schema.optionalKey(Schema.Boolean),
          error_status: Schema.optionalKey(
            Schema.Literals(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']),
          ),
          exclamation_mark: Schema.optionalKey(Schema.Boolean),
          headers: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          linger: Schema.optionalKey(Schema.Boolean),
          match: Schema.optionalKey(
            Schema.Literals(['status', 'rstatus', 'hdr', 'fhdr', 'string', 'rstring']),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          method: Schema.optionalKey(
            Schema.Literals([
              'HEAD',
              'PUT',
              'POST',
              'GET',
              'TRACE',
              'PATCH',
              'DELETE',
              'CONNECT',
              'OPTIONS',
            ]),
          ),
          min_recv: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          ok_status: Schema.optionalKey(Schema.Literals(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
          on_error: Schema.optionalKey(Schema.String),
          on_success: Schema.optionalKey(Schema.String),
          pattern: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ),
          ),
          port_string: Schema.optionalKey(Schema.String),
          proto: Schema.optionalKey(Schema.String),
          send_proxy: Schema.optionalKey(Schema.Boolean),
          sni: Schema.optionalKey(Schema.String),
          ssl: Schema.optionalKey(Schema.Boolean),
          'status-code': Schema.optionalKey(Schema.String),
          tout_status: Schema.optionalKey(Schema.Literals(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
          type: Schema.Literals([
            'comment',
            'connect',
            'disable-on-404',
            'expect',
            'send',
            'send-state',
            'set-var',
            'set-var-fmt',
            'unset-var',
          ]),
          uri: Schema.optionalKey(Schema.String),
          uri_log_format: Schema.optionalKey(Schema.String),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          via_socks4: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpCheckSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addr: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          alpn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          body: Schema.optionalKey(Schema.String),
          body_log_format: Schema.optionalKey(Schema.String),
          check_comment: Schema.optionalKey(Schema.String),
          default: Schema.optionalKey(Schema.Boolean),
          error_status: Schema.optionalKey(
            Schema.Literals(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']),
          ),
          exclamation_mark: Schema.optionalKey(Schema.Boolean),
          headers: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          linger: Schema.optionalKey(Schema.Boolean),
          match: Schema.optionalKey(
            Schema.Literals(['status', 'rstatus', 'hdr', 'fhdr', 'string', 'rstring']),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          method: Schema.optionalKey(
            Schema.Literals([
              'HEAD',
              'PUT',
              'POST',
              'GET',
              'TRACE',
              'PATCH',
              'DELETE',
              'CONNECT',
              'OPTIONS',
            ]),
          ),
          min_recv: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          ok_status: Schema.optionalKey(Schema.Literals(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
          on_error: Schema.optionalKey(Schema.String),
          on_success: Schema.optionalKey(Schema.String),
          pattern: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ),
          ),
          port_string: Schema.optionalKey(Schema.String),
          proto: Schema.optionalKey(Schema.String),
          send_proxy: Schema.optionalKey(Schema.Boolean),
          sni: Schema.optionalKey(Schema.String),
          ssl: Schema.optionalKey(Schema.Boolean),
          'status-code': Schema.optionalKey(Schema.String),
          tout_status: Schema.optionalKey(Schema.Literals(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
          type: Schema.Literals([
            'comment',
            'connect',
            'disable-on-404',
            'expect',
            'send',
            'send-state',
            'set-var',
            'set-var-fmt',
            'unset-var',
          ]),
          uri: Schema.optionalKey(Schema.String),
          uri_log_format: Schema.optionalKey(Schema.String),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          via_socks4: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpCheckSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpErrorRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpErrorRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpErrorRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: HttpErrorRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpErrorRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpErrorRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          return_content: Schema.optionalKey(Schema.String),
          return_content_format: Schema.optionalKey(
            Schema.Literals([
              'default-errorfiles',
              'errorfile',
              'errorfiles',
              'file',
              'lf-file',
              'string',
              'lf-string',
            ]),
          ),
          return_content_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          return_hdrs: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          status: Schema.Literals([
            200, 400, 401, 403, 404, 405, 407, 408, 410, 413, 425, 429, 500, 501, 502, 503, 504,
          ]),
          type: Schema.Literal('status'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpErrorRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          return_content: Schema.optionalKey(Schema.String),
          return_content_format: Schema.optionalKey(
            Schema.Literals([
              'default-errorfiles',
              'errorfile',
              'errorfiles',
              'file',
              'lf-file',
              'string',
              'lf-string',
            ]),
          ),
          return_content_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          return_hdrs: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          status: Schema.Literals([
            200, 400, 401, 403, 404, 405, 407, 408, 410, 413, 425, 429, 500, 501, 502, 503, 504,
          ]),
          type: Schema.Literal('status'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpErrorRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpRequestRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpRequestRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpRequestRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: HttpRequestRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpRequestRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpRequestRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          acl_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          auth_realm: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          bandwidth_limit_limit: Schema.optionalKey(Schema.String),
          bandwidth_limit_name: Schema.optionalKey(Schema.String),
          bandwidth_limit_period: Schema.optionalKey(Schema.String),
          cache_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          capture_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          capture_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capture_sample: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
          ),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          deny_status: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          expr: Schema.optionalKey(Schema.String),
          hdr_expr: Schema.optionalKey(Schema.String),
          hdr_format: Schema.optionalKey(Schema.String),
          hdr_match: Schema.optionalKey(Schema.String),
          hdr_method: Schema.optionalKey(Schema.String),
          hdr_name: Schema.optionalKey(Schema.String),
          hdr_prefix: Schema.optionalKey(Schema.String),
          hint_format: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          hint_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          lua_params: Schema.optionalKey(Schema.String),
          map_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_valuefmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          mark_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          method_fmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          nice_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-1024),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          no_early_hints: Schema.optionalKey(Schema.Boolean),
          normalizer: Schema.optionalKey(
            Schema.Literals([
              'fragment-encode',
              'fragment-strip',
              'path-merge-slashes',
              'path-strip-dot',
              'path-strip-dotdot',
              'percent-decode-unreserved',
              'percent-to-uppercase',
              'query-sort-by-name',
            ]),
          ),
          normalizer_full: Schema.optionalKey(Schema.Boolean),
          normalizer_strict: Schema.optionalKey(Schema.Boolean),
          path_fmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          path_match: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          protocol: Schema.optionalKey(Schema.Literals(['ipv4', 'ipv6'])),
          'query-fmt': Schema.optionalKey(Schema.String),
          redir_code: Schema.optionalKey(Schema.NullOr(Schema.Literals([301, 302, 303, 307, 308]))),
          redir_option: Schema.optionalKey(Schema.String),
          redir_type: Schema.optionalKey(Schema.Literals(['location', 'prefix', 'scheme'])),
          redir_value: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          resolvers: Schema.optionalKey(Schema.String),
          return_content: Schema.optionalKey(Schema.String),
          return_content_format: Schema.optionalKey(
            Schema.Literals([
              'default-errorfiles',
              'errorfile',
              'errorfiles',
              'file',
              'lf-file',
              'string',
              'lf-string',
            ]),
          ),
          return_content_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          return_hdrs: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          return_status_code: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_expr: Schema.optionalKey(Schema.String),
          sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          service_name: Schema.optionalKey(Schema.String),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_group: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          strict_mode: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          timeout: Schema.optionalKey(Schema.String),
          timeout_type: Schema.optionalKey(
            Schema.Literals(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
          ),
          tos_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          track_sc_key: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          track_sc_stick_counter: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())),
          ),
          track_sc_table: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          type: Schema.Literals([
            'add-acl',
            'add-header',
            'add-headers-bin',
            'allow',
            'auth',
            'cache-use',
            'capture',
            'del-acl',
            'del-header',
            'del-headers-bin',
            'del-map',
            'deny',
            'disable-l7-retry',
            'do-resolve',
            'early-hint',
            'lua',
            'normalize-uri',
            'pause',
            'redirect',
            'reject',
            'replace-header',
            'replace-path',
            'replace-pathq',
            'replace-uri',
            'replace-value',
            'return',
            'sc-add-gpc',
            'sc-inc-gpc',
            'sc-inc-gpc0',
            'sc-inc-gpc1',
            'sc-set-gpt',
            'sc-set-gpt0',
            'send-spoe-group',
            'set-bc-mark',
            'set-bc-tos',
            'set-dst',
            'set-dst-port',
            'set-fc-mark',
            'set-fc-tos',
            'set-header',
            'set-headers-bin',
            'set-log-level',
            'set-map',
            'set-mark',
            'set-method',
            'set-nice',
            'set-path',
            'set-pathq',
            'set-priority-class',
            'set-priority-offset',
            'set-query',
            'set-src',
            'set-src-port',
            'set-timeout',
            'set-tos',
            'set-uri',
            'set-var',
            'set-var-fmt',
            'silent-drop',
            'strict-mode',
            'tarpit',
            'track-sc',
            'unset-var',
            'use-service',
            'wait-for-body',
            'wait-for-handshake',
            'set-bandwidth-limit',
            'set-retries',
            'do-log',
          ]),
          'uri-fmt': Schema.optionalKey(Schema.String),
          'uri-match': Schema.optionalKey(Schema.String),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          wait_at_least: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          wait_time: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpRequestRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          acl_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          auth_realm: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          bandwidth_limit_limit: Schema.optionalKey(Schema.String),
          bandwidth_limit_name: Schema.optionalKey(Schema.String),
          bandwidth_limit_period: Schema.optionalKey(Schema.String),
          cache_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          capture_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          capture_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capture_sample: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
          ),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          deny_status: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          expr: Schema.optionalKey(Schema.String),
          hdr_expr: Schema.optionalKey(Schema.String),
          hdr_format: Schema.optionalKey(Schema.String),
          hdr_match: Schema.optionalKey(Schema.String),
          hdr_method: Schema.optionalKey(Schema.String),
          hdr_name: Schema.optionalKey(Schema.String),
          hdr_prefix: Schema.optionalKey(Schema.String),
          hint_format: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          hint_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          lua_params: Schema.optionalKey(Schema.String),
          map_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_valuefmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          mark_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          method_fmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          nice_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-1024),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          no_early_hints: Schema.optionalKey(Schema.Boolean),
          normalizer: Schema.optionalKey(
            Schema.Literals([
              'fragment-encode',
              'fragment-strip',
              'path-merge-slashes',
              'path-strip-dot',
              'path-strip-dotdot',
              'percent-decode-unreserved',
              'percent-to-uppercase',
              'query-sort-by-name',
            ]),
          ),
          normalizer_full: Schema.optionalKey(Schema.Boolean),
          normalizer_strict: Schema.optionalKey(Schema.Boolean),
          path_fmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          path_match: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          protocol: Schema.optionalKey(Schema.Literals(['ipv4', 'ipv6'])),
          'query-fmt': Schema.optionalKey(Schema.String),
          redir_code: Schema.optionalKey(Schema.NullOr(Schema.Literals([301, 302, 303, 307, 308]))),
          redir_option: Schema.optionalKey(Schema.String),
          redir_type: Schema.optionalKey(Schema.Literals(['location', 'prefix', 'scheme'])),
          redir_value: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          resolvers: Schema.optionalKey(Schema.String),
          return_content: Schema.optionalKey(Schema.String),
          return_content_format: Schema.optionalKey(
            Schema.Literals([
              'default-errorfiles',
              'errorfile',
              'errorfiles',
              'file',
              'lf-file',
              'string',
              'lf-string',
            ]),
          ),
          return_content_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          return_hdrs: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          return_status_code: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_expr: Schema.optionalKey(Schema.String),
          sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          service_name: Schema.optionalKey(Schema.String),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_group: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          strict_mode: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          timeout: Schema.optionalKey(Schema.String),
          timeout_type: Schema.optionalKey(
            Schema.Literals(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
          ),
          tos_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          track_sc_key: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          track_sc_stick_counter: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())),
          ),
          track_sc_table: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          type: Schema.Literals([
            'add-acl',
            'add-header',
            'add-headers-bin',
            'allow',
            'auth',
            'cache-use',
            'capture',
            'del-acl',
            'del-header',
            'del-headers-bin',
            'del-map',
            'deny',
            'disable-l7-retry',
            'do-resolve',
            'early-hint',
            'lua',
            'normalize-uri',
            'pause',
            'redirect',
            'reject',
            'replace-header',
            'replace-path',
            'replace-pathq',
            'replace-uri',
            'replace-value',
            'return',
            'sc-add-gpc',
            'sc-inc-gpc',
            'sc-inc-gpc0',
            'sc-inc-gpc1',
            'sc-set-gpt',
            'sc-set-gpt0',
            'send-spoe-group',
            'set-bc-mark',
            'set-bc-tos',
            'set-dst',
            'set-dst-port',
            'set-fc-mark',
            'set-fc-tos',
            'set-header',
            'set-headers-bin',
            'set-log-level',
            'set-map',
            'set-mark',
            'set-method',
            'set-nice',
            'set-path',
            'set-pathq',
            'set-priority-class',
            'set-priority-offset',
            'set-query',
            'set-src',
            'set-src-port',
            'set-timeout',
            'set-tos',
            'set-uri',
            'set-var',
            'set-var-fmt',
            'silent-drop',
            'strict-mode',
            'tarpit',
            'track-sc',
            'unset-var',
            'use-service',
            'wait-for-body',
            'wait-for-handshake',
            'set-bandwidth-limit',
            'set-retries',
            'do-log',
          ]),
          'uri-fmt': Schema.optionalKey(Schema.String),
          'uri-match': Schema.optionalKey(Schema.String),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          wait_at_least: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          wait_time: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpRequestRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpResponseRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpResponseRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpResponseRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: HttpResponseRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpResponseRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpResponseRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          acl_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          bandwidth_limit_limit: Schema.optionalKey(Schema.String),
          bandwidth_limit_name: Schema.optionalKey(Schema.String),
          bandwidth_limit_period: Schema.optionalKey(Schema.String),
          cache_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          capture_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          capture_sample: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          deny_status: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          expr: Schema.optionalKey(Schema.String),
          hdr_expr: Schema.optionalKey(Schema.String),
          hdr_format: Schema.optionalKey(Schema.String),
          hdr_match: Schema.optionalKey(Schema.String),
          hdr_method: Schema.optionalKey(Schema.String),
          hdr_name: Schema.optionalKey(Schema.String),
          hdr_prefix: Schema.optionalKey(Schema.String),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          lua_params: Schema.optionalKey(Schema.String),
          map_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_valuefmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          mark_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          nice_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-1024),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          redir_code: Schema.optionalKey(Schema.NullOr(Schema.Literals([301, 302, 303, 307, 308]))),
          redir_option: Schema.optionalKey(Schema.String),
          redir_type: Schema.optionalKey(Schema.Literals(['location', 'prefix', 'scheme'])),
          redir_value: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          return_content: Schema.optionalKey(Schema.String),
          return_content_format: Schema.optionalKey(
            Schema.Literals([
              'default-errorfiles',
              'errorfile',
              'errorfiles',
              'file',
              'lf-file',
              'string',
              'lf-string',
            ]),
          ),
          return_content_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          return_hdrs: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          return_status_code: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_expr: Schema.optionalKey(Schema.String),
          sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_group: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          status: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(100),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          status_reason: Schema.optionalKey(Schema.String),
          strict_mode: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          timeout: Schema.optionalKey(Schema.String),
          timeout_type: Schema.optionalKey(
            Schema.Literals(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
          ),
          tos_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          track_sc_key: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          track_sc_stick_counter: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())),
          ),
          track_sc_table: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          type: Schema.Literals([
            'add-acl',
            'add-header',
            'add-headers-bin',
            'allow',
            'cache-store',
            'capture',
            'del-acl',
            'del-header',
            'del-headers-bin',
            'del-map',
            'deny',
            'lua',
            'pause',
            'redirect',
            'replace-header',
            'replace-value',
            'return',
            'sc-add-gpc',
            'sc-inc-gpc',
            'sc-inc-gpc0',
            'sc-inc-gpc1',
            'sc-set-gpt',
            'sc-set-gpt0',
            'send-spoe-group',
            'set-fc-mark',
            'set-fc-tos',
            'set-header',
            'set-headers-bin',
            'set-log-level',
            'set-map',
            'set-mark',
            'set-nice',
            'set-status',
            'set-timeout',
            'set-tos',
            'set-var',
            'set-var-fmt',
            'silent-drop',
            'strict-mode',
            'track-sc',
            'unset-var',
            'wait-for-body',
            'set-bandwidth-limit',
            'do-log',
          ]),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          wait_at_least: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          wait_time: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpResponseRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          acl_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          bandwidth_limit_limit: Schema.optionalKey(Schema.String),
          bandwidth_limit_name: Schema.optionalKey(Schema.String),
          bandwidth_limit_period: Schema.optionalKey(Schema.String),
          cache_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          capture_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          capture_sample: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          deny_status: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          expr: Schema.optionalKey(Schema.String),
          hdr_expr: Schema.optionalKey(Schema.String),
          hdr_format: Schema.optionalKey(Schema.String),
          hdr_match: Schema.optionalKey(Schema.String),
          hdr_method: Schema.optionalKey(Schema.String),
          hdr_name: Schema.optionalKey(Schema.String),
          hdr_prefix: Schema.optionalKey(Schema.String),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          lua_params: Schema.optionalKey(Schema.String),
          map_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_valuefmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          mark_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          nice_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-1024),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          redir_code: Schema.optionalKey(Schema.NullOr(Schema.Literals([301, 302, 303, 307, 308]))),
          redir_option: Schema.optionalKey(Schema.String),
          redir_type: Schema.optionalKey(Schema.Literals(['location', 'prefix', 'scheme'])),
          redir_value: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          return_content: Schema.optionalKey(Schema.String),
          return_content_format: Schema.optionalKey(
            Schema.Literals([
              'default-errorfiles',
              'errorfile',
              'errorfiles',
              'file',
              'lf-file',
              'string',
              'lf-string',
            ]),
          ),
          return_content_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          return_hdrs: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          return_status_code: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_expr: Schema.optionalKey(Schema.String),
          sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_group: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          status: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(100),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          status_reason: Schema.optionalKey(Schema.String),
          strict_mode: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          timeout: Schema.optionalKey(Schema.String),
          timeout_type: Schema.optionalKey(
            Schema.Literals(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
          ),
          tos_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          track_sc_key: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          track_sc_stick_counter: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())),
          ),
          track_sc_table: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          type: Schema.Literals([
            'add-acl',
            'add-header',
            'add-headers-bin',
            'allow',
            'cache-store',
            'capture',
            'del-acl',
            'del-header',
            'del-headers-bin',
            'del-map',
            'deny',
            'lua',
            'pause',
            'redirect',
            'replace-header',
            'replace-value',
            'return',
            'sc-add-gpc',
            'sc-inc-gpc',
            'sc-inc-gpc0',
            'sc-inc-gpc1',
            'sc-set-gpt',
            'sc-set-gpt0',
            'send-spoe-group',
            'set-fc-mark',
            'set-fc-tos',
            'set-header',
            'set-headers-bin',
            'set-log-level',
            'set-map',
            'set-mark',
            'set-nice',
            'set-status',
            'set-timeout',
            'set-tos',
            'set-var',
            'set-var-fmt',
            'silent-drop',
            'strict-mode',
            'track-sc',
            'unset-var',
            'wait-for-body',
            'set-bandwidth-limit',
            'do-log',
          ]),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          wait_at_least: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          wait_time: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpResponseRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameLogTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameLogTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: LogTargetsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          facility: Schema.optionalKey(
            Schema.Literals([
              'kern',
              'user',
              'mail',
              'daemon',
              'auth',
              'syslog',
              'lpr',
              'news',
              'uucp',
              'cron',
              'auth2',
              'ftp',
              'ntp',
              'audit',
              'alert',
              'cron2',
              'local0',
              'local1',
              'local2',
              'local3',
              'local4',
              'local5',
              'local6',
              'local7',
            ]),
          ),
          format: Schema.optionalKey(
            Schema.Literals([
              'local',
              'rfc3164',
              'rfc5424',
              'priority',
              'short',
              'timed',
              'iso',
              'raw',
            ]),
          ),
          global: Schema.optionalKey(Schema.Boolean),
          length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          minlevel: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          nolog: Schema.optionalKey(Schema.Boolean),
          profile: Schema.optionalKey(Schema.String),
          sample_range: Schema.optionalKey(Schema.String),
          sample_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          facility: Schema.optionalKey(
            Schema.Literals([
              'kern',
              'user',
              'mail',
              'daemon',
              'auth',
              'syslog',
              'lpr',
              'news',
              'uucp',
              'cron',
              'auth2',
              'ftp',
              'ntp',
              'audit',
              'alert',
              'cron2',
              'local0',
              'local1',
              'local2',
              'local3',
              'local4',
              'local5',
              'local6',
              'local7',
            ]),
          ),
          format: Schema.optionalKey(
            Schema.Literals([
              'local',
              'rfc3164',
              'rfc5424',
              'priority',
              'short',
              'timed',
              'iso',
              'raw',
            ]),
          ),
          global: Schema.optionalKey(Schema.Boolean),
          length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          minlevel: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          nolog: Schema.optionalKey(Schema.Boolean),
          profile: Schema.optionalKey(Schema.String),
          sample_range: Schema.optionalKey(Schema.String),
          sample_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameQuicInitialRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuicInitialRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameQuicInitialRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: QuicInitialRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuicInitialRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuicInitialRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          type: Schema.Literals(['reject', 'accept', 'send-retry', 'dgram-drop', 'do-log']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuicInitialRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          type: Schema.Literals(['reject', 'accept', 'send-retry', 'dgram-drop', 'do-log']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuicInitialRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpChecks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpChecksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpChecks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: TcpChecksSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpChecksSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpCheckSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          action: Schema.Literals([
            'comment',
            'connect',
            'expect',
            'send',
            'send-lf',
            'send-binary',
            'send-binary-lf',
            'set-var',
            'set-var-fmt',
            'unset-var',
          ]),
          addr: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          alpn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          check_comment: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(Schema.String),
          default: Schema.optionalKey(Schema.Boolean),
          error_status: Schema.optionalKey(
            Schema.Literals(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']),
          ),
          exclamation_mark: Schema.optionalKey(Schema.Boolean),
          fmt: Schema.optionalKey(Schema.String),
          hex_fmt: Schema.optionalKey(Schema.String),
          hex_string: Schema.optionalKey(Schema.String),
          linger: Schema.optionalKey(Schema.Boolean),
          match: Schema.optionalKey(
            Schema.Literals(['string', 'rstring', 'string-lf', 'binary', 'rbinary', 'binary-lf']),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          min_recv: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ok_status: Schema.optionalKey(Schema.Literals(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
          on_error: Schema.optionalKey(Schema.String),
          on_success: Schema.optionalKey(Schema.String),
          pattern: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ),
          ),
          port_string: Schema.optionalKey(Schema.String),
          proto: Schema.optionalKey(Schema.String),
          send_proxy: Schema.optionalKey(Schema.Boolean),
          sni: Schema.optionalKey(Schema.String),
          ssl: Schema.optionalKey(Schema.Boolean),
          'status-code': Schema.optionalKey(Schema.String),
          tout_status: Schema.optionalKey(Schema.Literals(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
          var_expr: Schema.optionalKey(Schema.String),
          var_fmt: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          via_socks4: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpCheckSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          action: Schema.Literals([
            'comment',
            'connect',
            'expect',
            'send',
            'send-lf',
            'send-binary',
            'send-binary-lf',
            'set-var',
            'set-var-fmt',
            'unset-var',
          ]),
          addr: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          alpn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          check_comment: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(Schema.String),
          default: Schema.optionalKey(Schema.Boolean),
          error_status: Schema.optionalKey(
            Schema.Literals(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']),
          ),
          exclamation_mark: Schema.optionalKey(Schema.Boolean),
          fmt: Schema.optionalKey(Schema.String),
          hex_fmt: Schema.optionalKey(Schema.String),
          hex_string: Schema.optionalKey(Schema.String),
          linger: Schema.optionalKey(Schema.Boolean),
          match: Schema.optionalKey(
            Schema.Literals(['string', 'rstring', 'string-lf', 'binary', 'rbinary', 'binary-lf']),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          min_recv: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ok_status: Schema.optionalKey(Schema.Literals(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
          on_error: Schema.optionalKey(Schema.String),
          on_success: Schema.optionalKey(Schema.String),
          pattern: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ),
          ),
          port_string: Schema.optionalKey(Schema.String),
          proto: Schema.optionalKey(Schema.String),
          send_proxy: Schema.optionalKey(Schema.Boolean),
          sni: Schema.optionalKey(Schema.String),
          ssl: Schema.optionalKey(Schema.Boolean),
          'status-code': Schema.optionalKey(Schema.String),
          tout_status: Schema.optionalKey(Schema.Literals(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
          var_expr: Schema.optionalKey(Schema.String),
          var_fmt: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          via_socks4: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpCheckSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpRequestRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpRequestRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpRequestRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: TcpRequestRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpRequestRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpRequestRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          action: Schema.optionalKey(
            Schema.Literals([
              'accept',
              'attach-srv',
              'capture',
              'do-resolve',
              'expect-netscaler-cip',
              'expect-proxy',
              'lua',
              'reject',
              'sc-add-gpc',
              'sc-inc-gpc',
              'sc-inc-gpc0',
              'sc-inc-gpc1',
              'sc-set-gpt',
              'sc-set-gpt0',
              'send-spoe-group',
              'set-bandwidth-limit',
              'set-bc-mark',
              'set-bc-tos',
              'set-dst-port',
              'set-dst',
              'set-fc-mark',
              'set-fc-tos',
              'set-log-level',
              'set-mark',
              'set-nice',
              'set-priority-class',
              'set-priority-offset',
              'set-src',
              'set-src-port',
              'set-tos',
              'set-var',
              'set-var-fmt',
              'silent-drop',
              'switch-mode',
              'track-sc',
              'unset-var',
              'use-service',
              'set-retries',
              'do-log',
            ]),
          ),
          bandwidth_limit_limit: Schema.optionalKey(Schema.String),
          bandwidth_limit_name: Schema.optionalKey(Schema.String),
          bandwidth_limit_period: Schema.optionalKey(Schema.String),
          capture_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capture_sample: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
          ),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          expr: Schema.optionalKey(Schema.String),
          gpt_value: Schema.optionalKey(Schema.String),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          lua_params: Schema.optionalKey(Schema.String),
          mark_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          nice_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-1024),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          resolve_protocol: Schema.optionalKey(Schema.Literals(['ipv4', 'ipv6'])),
          resolve_resolvers: Schema.optionalKey(Schema.String),
          resolve_var: Schema.optionalKey(Schema.String),
          rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.String),
          sc_inc_id: Schema.optionalKey(Schema.String),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          server_name: Schema.optionalKey(Schema.String),
          service_name: Schema.optionalKey(Schema.String),
          spoe_engine_name: Schema.optionalKey(Schema.String),
          spoe_group_name: Schema.optionalKey(Schema.String),
          switch_mode_proto: Schema.optionalKey(Schema.String),
          timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          tos_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          track_key: Schema.optionalKey(Schema.String),
          track_stick_counter: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())),
          ),
          track_table: Schema.optionalKey(Schema.String),
          type: Schema.Literals(['connection', 'content', 'inspect-delay', 'session']),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpRequestRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          action: Schema.optionalKey(
            Schema.Literals([
              'accept',
              'attach-srv',
              'capture',
              'do-resolve',
              'expect-netscaler-cip',
              'expect-proxy',
              'lua',
              'reject',
              'sc-add-gpc',
              'sc-inc-gpc',
              'sc-inc-gpc0',
              'sc-inc-gpc1',
              'sc-set-gpt',
              'sc-set-gpt0',
              'send-spoe-group',
              'set-bandwidth-limit',
              'set-bc-mark',
              'set-bc-tos',
              'set-dst-port',
              'set-dst',
              'set-fc-mark',
              'set-fc-tos',
              'set-log-level',
              'set-mark',
              'set-nice',
              'set-priority-class',
              'set-priority-offset',
              'set-src',
              'set-src-port',
              'set-tos',
              'set-var',
              'set-var-fmt',
              'silent-drop',
              'switch-mode',
              'track-sc',
              'unset-var',
              'use-service',
              'set-retries',
              'do-log',
            ]),
          ),
          bandwidth_limit_limit: Schema.optionalKey(Schema.String),
          bandwidth_limit_name: Schema.optionalKey(Schema.String),
          bandwidth_limit_period: Schema.optionalKey(Schema.String),
          capture_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capture_sample: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
          ),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          expr: Schema.optionalKey(Schema.String),
          gpt_value: Schema.optionalKey(Schema.String),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          lua_params: Schema.optionalKey(Schema.String),
          mark_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          nice_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-1024),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          resolve_protocol: Schema.optionalKey(Schema.Literals(['ipv4', 'ipv6'])),
          resolve_resolvers: Schema.optionalKey(Schema.String),
          resolve_var: Schema.optionalKey(Schema.String),
          rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.String),
          sc_inc_id: Schema.optionalKey(Schema.String),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          server_name: Schema.optionalKey(Schema.String),
          service_name: Schema.optionalKey(Schema.String),
          spoe_engine_name: Schema.optionalKey(Schema.String),
          spoe_group_name: Schema.optionalKey(Schema.String),
          switch_mode_proto: Schema.optionalKey(Schema.String),
          timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          tos_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          track_key: Schema.optionalKey(Schema.String),
          track_stick_counter: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())),
          ),
          track_table: Schema.optionalKey(Schema.String),
          type: Schema.Literals(['connection', 'content', 'inspect-delay', 'session']),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpRequestRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpResponseRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpResponseRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpResponseRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: TcpResponseRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpResponseRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpResponseRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          action: Schema.optionalKey(
            Schema.Literals([
              'accept',
              'close',
              'lua',
              'reject',
              'sc-add-gpc',
              'sc-inc-gpc',
              'sc-inc-gpc0',
              'sc-inc-gpc1',
              'sc-set-gpt',
              'sc-set-gpt0',
              'send-spoe-group',
              'set-bandwidth-limit',
              'set-fc-mark',
              'set-fc-tos',
              'set-log-level',
              'set-mark',
              'set-nice',
              'set-tos',
              'set-var',
              'set-var-fmt',
              'silent-drop',
              'unset-var',
              'do-log',
            ]),
          ),
          bandwidth_limit_limit: Schema.optionalKey(Schema.String),
          bandwidth_limit_name: Schema.optionalKey(Schema.String),
          bandwidth_limit_period: Schema.optionalKey(Schema.String),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          expr: Schema.optionalKey(Schema.String),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          lua_params: Schema.optionalKey(Schema.String),
          mark_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          nice_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-1024),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_expr: Schema.optionalKey(Schema.String),
          sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_group: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          tos_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          type: Schema.Literals(['content', 'inspect-delay']),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpResponseRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          action: Schema.optionalKey(
            Schema.Literals([
              'accept',
              'close',
              'lua',
              'reject',
              'sc-add-gpc',
              'sc-inc-gpc',
              'sc-inc-gpc0',
              'sc-inc-gpc1',
              'sc-set-gpt',
              'sc-set-gpt0',
              'send-spoe-group',
              'set-bandwidth-limit',
              'set-fc-mark',
              'set-fc-tos',
              'set-log-level',
              'set-mark',
              'set-nice',
              'set-tos',
              'set-var',
              'set-var-fmt',
              'silent-drop',
              'unset-var',
              'do-log',
            ]),
          ),
          bandwidth_limit_limit: Schema.optionalKey(Schema.String),
          bandwidth_limit_name: Schema.optionalKey(Schema.String),
          bandwidth_limit_period: Schema.optionalKey(Schema.String),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          expr: Schema.optionalKey(Schema.String),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          lua_params: Schema.optionalKey(Schema.String),
          mark_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          nice_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-1024),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_expr: Schema.optionalKey(Schema.String),
          sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_group: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          tos_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          type: Schema.Literals(['content', 'inspect-delay']),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpResponseRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFcgiApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FcgiAppsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFcgiApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: FcgiAppSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FcgiAppSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFcgiAppsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FcgiAppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFcgiAppsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: FcgiAppSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FcgiAppSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFcgiAppsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFcgiAppsParentNameAcls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          acl_name: Schema.optionalKey(Schema.String),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFcgiAppsParentNameAcls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: AclsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_name: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          criterion: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          value: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_name: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          criterion: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          value: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontends: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FrontendsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontends: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: FrontendSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FrontendSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FrontendSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: FrontendSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FrontendSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameAcls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          acl_name: Schema.optionalKey(Schema.String),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameAcls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: AclsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameAclsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameAclsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_name: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          criterion: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          value: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameAclsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_name: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          criterion: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          value: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameAclsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackendSwitchingRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: BackendSwitchingRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackendSwitchingRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackendSwitchingRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          name: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackendSwitchingRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          name: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackendSwitchingRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameBinds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BindsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameBinds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: BindSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BindSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameBindsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BindSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameBindsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: BindSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BindSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameBindsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameCaptures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CapturesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameCaptures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: CapturesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CapturesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameCapturesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaptureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameCapturesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          length: Schema.Number.check(Schema.isInt()),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          type: Schema.Literals(['request', 'response']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaptureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameCapturesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          length: Schema.Number.check(Schema.isInt()),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          type: Schema.Literals(['request', 'response']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaptureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameCapturesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterConfigsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: FilterConfigsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterConfigsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          class: Schema.Literals([
            'trace',
            'http-comp-req',
            'http-comp-res',
            'decomp-req',
            'decomp-res',
            'spoe',
            'cache-store',
            'fcgi',
            'bwlim-in',
            'bwlim-out',
            'lua',
          ]),
          default_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          default_period: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9._-]+$/)).annotate({
              description:
                'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
            }),
          ),
          key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          lua_args: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          min_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          spoe_config: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          table: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
            }),
          ),
          trace_hexdump: Schema.optionalKey(Schema.Boolean),
          trace_max_fwd: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          trace_quiet: Schema.optionalKey(Schema.Boolean),
          trace_rnd_forwarding: Schema.optionalKey(Schema.Boolean),
          trace_rnd_parsing: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          class: Schema.Literals([
            'trace',
            'http-comp-req',
            'http-comp-res',
            'decomp-req',
            'decomp-res',
            'spoe',
            'cache-store',
            'fcgi',
            'bwlim-in',
            'bwlim-out',
            'lua',
          ]),
          default_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          default_period: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9._-]+$/)).annotate({
              description:
                'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
            }),
          ),
          key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          lua_args: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          min_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          spoe_config: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          table: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
            }),
          ),
          trace_hexdump: Schema.optionalKey(Schema.Boolean),
          trace_max_fwd: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          trace_quiet: Schema.optionalKey(Schema.Boolean),
          trace_rnd_forwarding: Schema.optionalKey(Schema.Boolean),
          trace_rnd_parsing: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: FilterRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          filters: Schema.Array(FilterSelectorSchema).check(Schema.isMinLength(1)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          type: Schema.Literals(['enable', 'disable']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          filters: Schema.Array(FilterSelectorSchema).check(Schema.isMinLength(1)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          type: Schema.Literals(['enable', 'disable']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterSequences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSequencesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterSequences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: FilterSequencesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSequencesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSequenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          rules: Schema.Array(FilterSequenceRuleSchema).check(Schema.isMinLength(1)),
          side: Schema.Literals(['global', 'request', 'response']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSequenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          rules: Schema.Array(FilterSequenceRuleSchema).check(Schema.isMinLength(1)),
          side: Schema.Literals(['global', 'request', 'response']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSequenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FiltersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: FiltersSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FiltersSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFiltersIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFiltersIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          app_name: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
              description: 'Name of the fcgi-app section this filter will use.',
            }),
          ),
          bandwidth_limit_name: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
              description:
                "Filter name that will be used by 'set-bandwidth-limit' actions to reference a specific bandwidth limitation filter",
            }),
          ),
          cache_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          default_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          default_period: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
            }),
          ),
          key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          lua_args: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Optional arguments passed to the Lua filter constructor.',
            }),
          ),
          lua_name: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
              description:
                "Name of the Lua filter as registered by core.register_filter(), used in the 'filter lua.<name>' directive.",
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          min_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          spoe_config: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          table: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
            }),
          ),
          trace_hexdump: Schema.optionalKey(Schema.Boolean),
          trace_max_fwd: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          trace_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          trace_quiet: Schema.optionalKey(Schema.Boolean),
          trace_rnd_forwarding: Schema.optionalKey(Schema.Boolean),
          trace_rnd_parsing: Schema.optionalKey(Schema.Boolean),
          type: Schema.Literals([
            'bwlim-in',
            'bwlim-out',
            'cache',
            'compression',
            'comp-req',
            'comp-res',
            'fcgi-app',
            'spoe',
            'trace',
            'lua',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameFiltersIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          app_name: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
              description: 'Name of the fcgi-app section this filter will use.',
            }),
          ),
          bandwidth_limit_name: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
              description:
                "Filter name that will be used by 'set-bandwidth-limit' actions to reference a specific bandwidth limitation filter",
            }),
          ),
          cache_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          default_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          default_period: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
            }),
          ),
          key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          lua_args: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Optional arguments passed to the Lua filter constructor.',
            }),
          ),
          lua_name: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
              description:
                "Name of the Lua filter as registered by core.register_filter(), used in the 'filter lua.<name>' directive.",
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          min_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            }),
          ),
          spoe_config: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          table: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
            }),
          ),
          trace_hexdump: Schema.optionalKey(Schema.Boolean),
          trace_max_fwd: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          trace_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          trace_quiet: Schema.optionalKey(Schema.Boolean),
          trace_rnd_forwarding: Schema.optionalKey(Schema.Boolean),
          trace_rnd_parsing: Schema.optionalKey(Schema.Boolean),
          type: Schema.Literals([
            'bwlim-in',
            'bwlim-out',
            'cache',
            'compression',
            'comp-req',
            'comp-res',
            'fcgi-app',
            'spoe',
            'trace',
            'lua',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameFiltersIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameForceBeSwitches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ForceBeSwitchesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameForceBeSwitches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cond: Schema.Literals(['if', 'unless']),
          cond_test: Schema.String,
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ForceBeSwitchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ForceBeSwitchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cond: Schema.Literals(['if', 'unless']),
          cond_test: Schema.String,
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ForceBeSwitchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpAfterResponseRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: HttpAfterResponseRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpAfterResponseRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpAfterResponseRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          acl_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          capture_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          capture_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capture_sample: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
          ),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          hdr_expr: Schema.optionalKey(Schema.String),
          hdr_format: Schema.optionalKey(Schema.String),
          hdr_match: Schema.optionalKey(Schema.String),
          hdr_method: Schema.optionalKey(Schema.String),
          hdr_name: Schema.optionalKey(Schema.String),
          hdr_prefix: Schema.optionalKey(Schema.String),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          map_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_valuefmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          sc_expr: Schema.optionalKey(Schema.String),
          sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          status: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(100),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          status_reason: Schema.optionalKey(Schema.String),
          strict_mode: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          type: Schema.Literals([
            'add-header',
            'add-headers-bin',
            'allow',
            'capture',
            'del-acl',
            'del-header',
            'del-headers-bin',
            'del-map',
            'replace-header',
            'replace-value',
            'sc-add-gpc',
            'sc-inc-gpc',
            'sc-inc-gpc0',
            'sc-inc-gpc1',
            'sc-set-gpt',
            'sc-set-gpt0',
            'set-header',
            'set-headers-bin',
            'set-log-level',
            'set-map',
            'set-status',
            'set-var',
            'set-var-fmt',
            'strict-mode',
            'unset-var',
            'do-log',
          ]),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpAfterResponseRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          acl_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          capture_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          capture_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capture_sample: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
          ),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          hdr_expr: Schema.optionalKey(Schema.String),
          hdr_format: Schema.optionalKey(Schema.String),
          hdr_match: Schema.optionalKey(Schema.String),
          hdr_method: Schema.optionalKey(Schema.String),
          hdr_name: Schema.optionalKey(Schema.String),
          hdr_prefix: Schema.optionalKey(Schema.String),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          map_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_valuefmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          sc_expr: Schema.optionalKey(Schema.String),
          sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          status: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(100),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          status_reason: Schema.optionalKey(Schema.String),
          strict_mode: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          type: Schema.Literals([
            'add-header',
            'add-headers-bin',
            'allow',
            'capture',
            'del-acl',
            'del-header',
            'del-headers-bin',
            'del-map',
            'replace-header',
            'replace-value',
            'sc-add-gpc',
            'sc-inc-gpc',
            'sc-inc-gpc0',
            'sc-inc-gpc1',
            'sc-set-gpt',
            'sc-set-gpt0',
            'set-header',
            'set-headers-bin',
            'set-log-level',
            'set-map',
            'set-status',
            'set-var',
            'set-var-fmt',
            'strict-mode',
            'unset-var',
            'do-log',
          ]),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpAfterResponseRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpErrorRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpErrorRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpErrorRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: HttpErrorRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpErrorRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpErrorRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          return_content: Schema.optionalKey(Schema.String),
          return_content_format: Schema.optionalKey(
            Schema.Literals([
              'default-errorfiles',
              'errorfile',
              'errorfiles',
              'file',
              'lf-file',
              'string',
              'lf-string',
            ]),
          ),
          return_content_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          return_hdrs: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          status: Schema.Literals([
            200, 400, 401, 403, 404, 405, 407, 408, 410, 413, 425, 429, 500, 501, 502, 503, 504,
          ]),
          type: Schema.Literal('status'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpErrorRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          return_content: Schema.optionalKey(Schema.String),
          return_content_format: Schema.optionalKey(
            Schema.Literals([
              'default-errorfiles',
              'errorfile',
              'errorfiles',
              'file',
              'lf-file',
              'string',
              'lf-string',
            ]),
          ),
          return_content_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          return_hdrs: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          status: Schema.Literals([
            200, 400, 401, 403, 404, 405, 407, 408, 410, 413, 425, 429, 500, 501, 502, 503, 504,
          ]),
          type: Schema.Literal('status'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpErrorRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpRequestRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpRequestRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpRequestRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: HttpRequestRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpRequestRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpRequestRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          acl_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          auth_realm: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          bandwidth_limit_limit: Schema.optionalKey(Schema.String),
          bandwidth_limit_name: Schema.optionalKey(Schema.String),
          bandwidth_limit_period: Schema.optionalKey(Schema.String),
          cache_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          capture_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          capture_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capture_sample: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
          ),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          deny_status: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          expr: Schema.optionalKey(Schema.String),
          hdr_expr: Schema.optionalKey(Schema.String),
          hdr_format: Schema.optionalKey(Schema.String),
          hdr_match: Schema.optionalKey(Schema.String),
          hdr_method: Schema.optionalKey(Schema.String),
          hdr_name: Schema.optionalKey(Schema.String),
          hdr_prefix: Schema.optionalKey(Schema.String),
          hint_format: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          hint_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          lua_params: Schema.optionalKey(Schema.String),
          map_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_valuefmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          mark_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          method_fmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          nice_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-1024),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          no_early_hints: Schema.optionalKey(Schema.Boolean),
          normalizer: Schema.optionalKey(
            Schema.Literals([
              'fragment-encode',
              'fragment-strip',
              'path-merge-slashes',
              'path-strip-dot',
              'path-strip-dotdot',
              'percent-decode-unreserved',
              'percent-to-uppercase',
              'query-sort-by-name',
            ]),
          ),
          normalizer_full: Schema.optionalKey(Schema.Boolean),
          normalizer_strict: Schema.optionalKey(Schema.Boolean),
          path_fmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          path_match: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          protocol: Schema.optionalKey(Schema.Literals(['ipv4', 'ipv6'])),
          'query-fmt': Schema.optionalKey(Schema.String),
          redir_code: Schema.optionalKey(Schema.NullOr(Schema.Literals([301, 302, 303, 307, 308]))),
          redir_option: Schema.optionalKey(Schema.String),
          redir_type: Schema.optionalKey(Schema.Literals(['location', 'prefix', 'scheme'])),
          redir_value: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          resolvers: Schema.optionalKey(Schema.String),
          return_content: Schema.optionalKey(Schema.String),
          return_content_format: Schema.optionalKey(
            Schema.Literals([
              'default-errorfiles',
              'errorfile',
              'errorfiles',
              'file',
              'lf-file',
              'string',
              'lf-string',
            ]),
          ),
          return_content_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          return_hdrs: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          return_status_code: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_expr: Schema.optionalKey(Schema.String),
          sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          service_name: Schema.optionalKey(Schema.String),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_group: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          strict_mode: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          timeout: Schema.optionalKey(Schema.String),
          timeout_type: Schema.optionalKey(
            Schema.Literals(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
          ),
          tos_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          track_sc_key: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          track_sc_stick_counter: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())),
          ),
          track_sc_table: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          type: Schema.Literals([
            'add-acl',
            'add-header',
            'add-headers-bin',
            'allow',
            'auth',
            'cache-use',
            'capture',
            'del-acl',
            'del-header',
            'del-headers-bin',
            'del-map',
            'deny',
            'disable-l7-retry',
            'do-resolve',
            'early-hint',
            'lua',
            'normalize-uri',
            'pause',
            'redirect',
            'reject',
            'replace-header',
            'replace-path',
            'replace-pathq',
            'replace-uri',
            'replace-value',
            'return',
            'sc-add-gpc',
            'sc-inc-gpc',
            'sc-inc-gpc0',
            'sc-inc-gpc1',
            'sc-set-gpt',
            'sc-set-gpt0',
            'send-spoe-group',
            'set-bc-mark',
            'set-bc-tos',
            'set-dst',
            'set-dst-port',
            'set-fc-mark',
            'set-fc-tos',
            'set-header',
            'set-headers-bin',
            'set-log-level',
            'set-map',
            'set-mark',
            'set-method',
            'set-nice',
            'set-path',
            'set-pathq',
            'set-priority-class',
            'set-priority-offset',
            'set-query',
            'set-src',
            'set-src-port',
            'set-timeout',
            'set-tos',
            'set-uri',
            'set-var',
            'set-var-fmt',
            'silent-drop',
            'strict-mode',
            'tarpit',
            'track-sc',
            'unset-var',
            'use-service',
            'wait-for-body',
            'wait-for-handshake',
            'set-bandwidth-limit',
            'set-retries',
            'do-log',
          ]),
          'uri-fmt': Schema.optionalKey(Schema.String),
          'uri-match': Schema.optionalKey(Schema.String),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          wait_at_least: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          wait_time: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpRequestRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          acl_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          auth_realm: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          bandwidth_limit_limit: Schema.optionalKey(Schema.String),
          bandwidth_limit_name: Schema.optionalKey(Schema.String),
          bandwidth_limit_period: Schema.optionalKey(Schema.String),
          cache_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          capture_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          capture_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capture_sample: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
          ),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          deny_status: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          expr: Schema.optionalKey(Schema.String),
          hdr_expr: Schema.optionalKey(Schema.String),
          hdr_format: Schema.optionalKey(Schema.String),
          hdr_match: Schema.optionalKey(Schema.String),
          hdr_method: Schema.optionalKey(Schema.String),
          hdr_name: Schema.optionalKey(Schema.String),
          hdr_prefix: Schema.optionalKey(Schema.String),
          hint_format: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          hint_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          lua_params: Schema.optionalKey(Schema.String),
          map_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_valuefmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          mark_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          method_fmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          nice_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-1024),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          no_early_hints: Schema.optionalKey(Schema.Boolean),
          normalizer: Schema.optionalKey(
            Schema.Literals([
              'fragment-encode',
              'fragment-strip',
              'path-merge-slashes',
              'path-strip-dot',
              'path-strip-dotdot',
              'percent-decode-unreserved',
              'percent-to-uppercase',
              'query-sort-by-name',
            ]),
          ),
          normalizer_full: Schema.optionalKey(Schema.Boolean),
          normalizer_strict: Schema.optionalKey(Schema.Boolean),
          path_fmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          path_match: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          protocol: Schema.optionalKey(Schema.Literals(['ipv4', 'ipv6'])),
          'query-fmt': Schema.optionalKey(Schema.String),
          redir_code: Schema.optionalKey(Schema.NullOr(Schema.Literals([301, 302, 303, 307, 308]))),
          redir_option: Schema.optionalKey(Schema.String),
          redir_type: Schema.optionalKey(Schema.Literals(['location', 'prefix', 'scheme'])),
          redir_value: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          resolvers: Schema.optionalKey(Schema.String),
          return_content: Schema.optionalKey(Schema.String),
          return_content_format: Schema.optionalKey(
            Schema.Literals([
              'default-errorfiles',
              'errorfile',
              'errorfiles',
              'file',
              'lf-file',
              'string',
              'lf-string',
            ]),
          ),
          return_content_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          return_hdrs: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          return_status_code: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_expr: Schema.optionalKey(Schema.String),
          sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          service_name: Schema.optionalKey(Schema.String),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_group: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          strict_mode: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          timeout: Schema.optionalKey(Schema.String),
          timeout_type: Schema.optionalKey(
            Schema.Literals(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
          ),
          tos_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          track_sc_key: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          track_sc_stick_counter: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())),
          ),
          track_sc_table: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          type: Schema.Literals([
            'add-acl',
            'add-header',
            'add-headers-bin',
            'allow',
            'auth',
            'cache-use',
            'capture',
            'del-acl',
            'del-header',
            'del-headers-bin',
            'del-map',
            'deny',
            'disable-l7-retry',
            'do-resolve',
            'early-hint',
            'lua',
            'normalize-uri',
            'pause',
            'redirect',
            'reject',
            'replace-header',
            'replace-path',
            'replace-pathq',
            'replace-uri',
            'replace-value',
            'return',
            'sc-add-gpc',
            'sc-inc-gpc',
            'sc-inc-gpc0',
            'sc-inc-gpc1',
            'sc-set-gpt',
            'sc-set-gpt0',
            'send-spoe-group',
            'set-bc-mark',
            'set-bc-tos',
            'set-dst',
            'set-dst-port',
            'set-fc-mark',
            'set-fc-tos',
            'set-header',
            'set-headers-bin',
            'set-log-level',
            'set-map',
            'set-mark',
            'set-method',
            'set-nice',
            'set-path',
            'set-pathq',
            'set-priority-class',
            'set-priority-offset',
            'set-query',
            'set-src',
            'set-src-port',
            'set-timeout',
            'set-tos',
            'set-uri',
            'set-var',
            'set-var-fmt',
            'silent-drop',
            'strict-mode',
            'tarpit',
            'track-sc',
            'unset-var',
            'use-service',
            'wait-for-body',
            'wait-for-handshake',
            'set-bandwidth-limit',
            'set-retries',
            'do-log',
          ]),
          'uri-fmt': Schema.optionalKey(Schema.String),
          'uri-match': Schema.optionalKey(Schema.String),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          wait_at_least: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          wait_time: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpRequestRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpResponseRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpResponseRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpResponseRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: HttpResponseRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpResponseRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpResponseRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          acl_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          bandwidth_limit_limit: Schema.optionalKey(Schema.String),
          bandwidth_limit_name: Schema.optionalKey(Schema.String),
          bandwidth_limit_period: Schema.optionalKey(Schema.String),
          cache_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          capture_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          capture_sample: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          deny_status: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          expr: Schema.optionalKey(Schema.String),
          hdr_expr: Schema.optionalKey(Schema.String),
          hdr_format: Schema.optionalKey(Schema.String),
          hdr_match: Schema.optionalKey(Schema.String),
          hdr_method: Schema.optionalKey(Schema.String),
          hdr_name: Schema.optionalKey(Schema.String),
          hdr_prefix: Schema.optionalKey(Schema.String),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          lua_params: Schema.optionalKey(Schema.String),
          map_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_valuefmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          mark_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          nice_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-1024),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          redir_code: Schema.optionalKey(Schema.NullOr(Schema.Literals([301, 302, 303, 307, 308]))),
          redir_option: Schema.optionalKey(Schema.String),
          redir_type: Schema.optionalKey(Schema.Literals(['location', 'prefix', 'scheme'])),
          redir_value: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          return_content: Schema.optionalKey(Schema.String),
          return_content_format: Schema.optionalKey(
            Schema.Literals([
              'default-errorfiles',
              'errorfile',
              'errorfiles',
              'file',
              'lf-file',
              'string',
              'lf-string',
            ]),
          ),
          return_content_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          return_hdrs: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          return_status_code: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_expr: Schema.optionalKey(Schema.String),
          sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_group: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          status: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(100),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          status_reason: Schema.optionalKey(Schema.String),
          strict_mode: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          timeout: Schema.optionalKey(Schema.String),
          timeout_type: Schema.optionalKey(
            Schema.Literals(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
          ),
          tos_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          track_sc_key: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          track_sc_stick_counter: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())),
          ),
          track_sc_table: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          type: Schema.Literals([
            'add-acl',
            'add-header',
            'add-headers-bin',
            'allow',
            'cache-store',
            'capture',
            'del-acl',
            'del-header',
            'del-headers-bin',
            'del-map',
            'deny',
            'lua',
            'pause',
            'redirect',
            'replace-header',
            'replace-value',
            'return',
            'sc-add-gpc',
            'sc-inc-gpc',
            'sc-inc-gpc0',
            'sc-inc-gpc1',
            'sc-set-gpt',
            'sc-set-gpt0',
            'send-spoe-group',
            'set-fc-mark',
            'set-fc-tos',
            'set-header',
            'set-headers-bin',
            'set-log-level',
            'set-map',
            'set-mark',
            'set-nice',
            'set-status',
            'set-timeout',
            'set-tos',
            'set-var',
            'set-var-fmt',
            'silent-drop',
            'strict-mode',
            'track-sc',
            'unset-var',
            'wait-for-body',
            'set-bandwidth-limit',
            'do-log',
          ]),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          wait_at_least: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          wait_time: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpResponseRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          acl_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          acl_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          bandwidth_limit_limit: Schema.optionalKey(Schema.String),
          bandwidth_limit_name: Schema.optionalKey(Schema.String),
          bandwidth_limit_period: Schema.optionalKey(Schema.String),
          cache_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          capture_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          capture_sample: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          deny_status: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          expr: Schema.optionalKey(Schema.String),
          hdr_expr: Schema.optionalKey(Schema.String),
          hdr_format: Schema.optionalKey(Schema.String),
          hdr_match: Schema.optionalKey(Schema.String),
          hdr_method: Schema.optionalKey(Schema.String),
          hdr_name: Schema.optionalKey(Schema.String),
          hdr_prefix: Schema.optionalKey(Schema.String),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          lua_params: Schema.optionalKey(Schema.String),
          map_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          map_valuefmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          mark_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          nice_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-1024),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          redir_code: Schema.optionalKey(Schema.NullOr(Schema.Literals([301, 302, 303, 307, 308]))),
          redir_option: Schema.optionalKey(Schema.String),
          redir_type: Schema.optionalKey(Schema.Literals(['location', 'prefix', 'scheme'])),
          redir_value: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          return_content: Schema.optionalKey(Schema.String),
          return_content_format: Schema.optionalKey(
            Schema.Literals([
              'default-errorfiles',
              'errorfile',
              'errorfiles',
              'file',
              'lf-file',
              'string',
              'lf-string',
            ]),
          ),
          return_content_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          return_hdrs: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          return_status_code: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(200),
                Schema.isLessThanOrEqualTo(599),
              ),
            ),
          ),
          rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_expr: Schema.optionalKey(Schema.String),
          sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          spoe_group: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          status: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(100),
              Schema.isLessThanOrEqualTo(999),
            ),
          ),
          status_reason: Schema.optionalKey(Schema.String),
          strict_mode: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          timeout: Schema.optionalKey(Schema.String),
          timeout_type: Schema.optionalKey(
            Schema.Literals(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
          ),
          tos_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          track_sc_key: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          track_sc_stick_counter: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())),
          ),
          track_sc_table: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          type: Schema.Literals([
            'add-acl',
            'add-header',
            'add-headers-bin',
            'allow',
            'cache-store',
            'capture',
            'del-acl',
            'del-header',
            'del-headers-bin',
            'del-map',
            'deny',
            'lua',
            'pause',
            'redirect',
            'replace-header',
            'replace-value',
            'return',
            'sc-add-gpc',
            'sc-inc-gpc',
            'sc-inc-gpc0',
            'sc-inc-gpc1',
            'sc-set-gpt',
            'sc-set-gpt0',
            'send-spoe-group',
            'set-fc-mark',
            'set-fc-tos',
            'set-header',
            'set-headers-bin',
            'set-log-level',
            'set-map',
            'set-mark',
            'set-nice',
            'set-status',
            'set-timeout',
            'set-tos',
            'set-var',
            'set-var-fmt',
            'silent-drop',
            'strict-mode',
            'track-sc',
            'unset-var',
            'wait-for-body',
            'set-bandwidth-limit',
            'do-log',
          ]),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          wait_at_least: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          wait_time: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpResponseRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameLogTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameLogTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: LogTargetsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          facility: Schema.optionalKey(
            Schema.Literals([
              'kern',
              'user',
              'mail',
              'daemon',
              'auth',
              'syslog',
              'lpr',
              'news',
              'uucp',
              'cron',
              'auth2',
              'ftp',
              'ntp',
              'audit',
              'alert',
              'cron2',
              'local0',
              'local1',
              'local2',
              'local3',
              'local4',
              'local5',
              'local6',
              'local7',
            ]),
          ),
          format: Schema.optionalKey(
            Schema.Literals([
              'local',
              'rfc3164',
              'rfc5424',
              'priority',
              'short',
              'timed',
              'iso',
              'raw',
            ]),
          ),
          global: Schema.optionalKey(Schema.Boolean),
          length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          minlevel: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          nolog: Schema.optionalKey(Schema.Boolean),
          profile: Schema.optionalKey(Schema.String),
          sample_range: Schema.optionalKey(Schema.String),
          sample_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          facility: Schema.optionalKey(
            Schema.Literals([
              'kern',
              'user',
              'mail',
              'daemon',
              'auth',
              'syslog',
              'lpr',
              'news',
              'uucp',
              'cron',
              'auth2',
              'ftp',
              'ntp',
              'audit',
              'alert',
              'cron2',
              'local0',
              'local1',
              'local2',
              'local3',
              'local4',
              'local5',
              'local6',
              'local7',
            ]),
          ),
          format: Schema.optionalKey(
            Schema.Literals([
              'local',
              'rfc3164',
              'rfc5424',
              'priority',
              'short',
              'timed',
              'iso',
              'raw',
            ]),
          ),
          global: Schema.optionalKey(Schema.Boolean),
          length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          minlevel: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          nolog: Schema.optionalKey(Schema.Boolean),
          profile: Schema.optionalKey(Schema.String),
          sample_range: Schema.optionalKey(Schema.String),
          sample_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameQuicInitialRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuicInitialRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameQuicInitialRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: QuicInitialRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuicInitialRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuicInitialRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          type: Schema.Literals(['reject', 'accept', 'send-retry', 'dgram-drop', 'do-log']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuicInitialRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          type: Schema.Literals(['reject', 'accept', 'send-retry', 'dgram-drop', 'do-log']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuicInitialRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameSslFrontUses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SslFrontUsesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameSslFrontUses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          allow_0rtt: Schema.optionalKey(Schema.Boolean),
          alpn: Schema.optionalKey(Schema.String),
          ca_file: Schema.optionalKey(Schema.String),
          certificate: Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
            description: 'Certificate filename',
          }),
          ciphers: Schema.optionalKey(Schema.String),
          ciphersuites: Schema.optionalKey(Schema.String),
          client_sigalgs: Schema.optionalKey(Schema.String),
          crl_file: Schema.optionalKey(Schema.String),
          curves: Schema.optionalKey(Schema.String),
          ecdhe: Schema.optionalKey(Schema.String),
          issuer: Schema.optionalKey(
            Schema.String.annotate({ description: 'OCSP issuer filename' }),
          ),
          key: Schema.optionalKey(Schema.String.annotate({ description: 'Private key filename' })),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          no_alpn: Schema.optionalKey(Schema.Boolean),
          no_ca_names: Schema.optionalKey(Schema.Boolean),
          npn: Schema.optionalKey(Schema.String),
          ocsp: Schema.optionalKey(
            Schema.String.annotate({ description: 'OCSP response filename' }),
          ),
          ocsp_update: Schema.optionalKey(
            Schema.Literals(['enabled', 'disabled']).annotate({
              description: 'Automatic OCSP response update',
            }),
          ),
          sctl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Signed Certificate Timestamp List filename' }),
          ),
          sigalgs: Schema.optionalKey(Schema.String),
          ssl_max_ver: Schema.optionalKey(
            Schema.Literals(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']),
          ),
          ssl_min_ver: Schema.optionalKey(
            Schema.Literals(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']),
          ),
          verify: Schema.optionalKey(Schema.Literals(['none', 'optional', 'required'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SslFrontUseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SslFrontUseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          allow_0rtt: Schema.optionalKey(Schema.Boolean),
          alpn: Schema.optionalKey(Schema.String),
          ca_file: Schema.optionalKey(Schema.String),
          certificate: Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
            description: 'Certificate filename',
          }),
          ciphers: Schema.optionalKey(Schema.String),
          ciphersuites: Schema.optionalKey(Schema.String),
          client_sigalgs: Schema.optionalKey(Schema.String),
          crl_file: Schema.optionalKey(Schema.String),
          curves: Schema.optionalKey(Schema.String),
          ecdhe: Schema.optionalKey(Schema.String),
          issuer: Schema.optionalKey(
            Schema.String.annotate({ description: 'OCSP issuer filename' }),
          ),
          key: Schema.optionalKey(Schema.String.annotate({ description: 'Private key filename' })),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          no_alpn: Schema.optionalKey(Schema.Boolean),
          no_ca_names: Schema.optionalKey(Schema.Boolean),
          npn: Schema.optionalKey(Schema.String),
          ocsp: Schema.optionalKey(
            Schema.String.annotate({ description: 'OCSP response filename' }),
          ),
          ocsp_update: Schema.optionalKey(
            Schema.Literals(['enabled', 'disabled']).annotate({
              description: 'Automatic OCSP response update',
            }),
          ),
          sctl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Signed Certificate Timestamp List filename' }),
          ),
          sigalgs: Schema.optionalKey(Schema.String),
          ssl_max_ver: Schema.optionalKey(
            Schema.Literals(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']),
          ),
          ssl_min_ver: Schema.optionalKey(
            Schema.Literals(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']),
          ),
          verify: Schema.optionalKey(Schema.Literals(['none', 'optional', 'required'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SslFrontUseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameTcpRequestRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpRequestRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameTcpRequestRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: TcpRequestRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpRequestRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpRequestRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          action: Schema.optionalKey(
            Schema.Literals([
              'accept',
              'attach-srv',
              'capture',
              'do-resolve',
              'expect-netscaler-cip',
              'expect-proxy',
              'lua',
              'reject',
              'sc-add-gpc',
              'sc-inc-gpc',
              'sc-inc-gpc0',
              'sc-inc-gpc1',
              'sc-set-gpt',
              'sc-set-gpt0',
              'send-spoe-group',
              'set-bandwidth-limit',
              'set-bc-mark',
              'set-bc-tos',
              'set-dst-port',
              'set-dst',
              'set-fc-mark',
              'set-fc-tos',
              'set-log-level',
              'set-mark',
              'set-nice',
              'set-priority-class',
              'set-priority-offset',
              'set-src',
              'set-src-port',
              'set-tos',
              'set-var',
              'set-var-fmt',
              'silent-drop',
              'switch-mode',
              'track-sc',
              'unset-var',
              'use-service',
              'set-retries',
              'do-log',
            ]),
          ),
          bandwidth_limit_limit: Schema.optionalKey(Schema.String),
          bandwidth_limit_name: Schema.optionalKey(Schema.String),
          bandwidth_limit_period: Schema.optionalKey(Schema.String),
          capture_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capture_sample: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
          ),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          expr: Schema.optionalKey(Schema.String),
          gpt_value: Schema.optionalKey(Schema.String),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          lua_params: Schema.optionalKey(Schema.String),
          mark_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          nice_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-1024),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          resolve_protocol: Schema.optionalKey(Schema.Literals(['ipv4', 'ipv6'])),
          resolve_resolvers: Schema.optionalKey(Schema.String),
          resolve_var: Schema.optionalKey(Schema.String),
          rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.String),
          sc_inc_id: Schema.optionalKey(Schema.String),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          server_name: Schema.optionalKey(Schema.String),
          service_name: Schema.optionalKey(Schema.String),
          spoe_engine_name: Schema.optionalKey(Schema.String),
          spoe_group_name: Schema.optionalKey(Schema.String),
          switch_mode_proto: Schema.optionalKey(Schema.String),
          timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          tos_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          track_key: Schema.optionalKey(Schema.String),
          track_stick_counter: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())),
          ),
          track_table: Schema.optionalKey(Schema.String),
          type: Schema.Literals(['connection', 'content', 'inspect-delay', 'session']),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpRequestRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          action: Schema.optionalKey(
            Schema.Literals([
              'accept',
              'attach-srv',
              'capture',
              'do-resolve',
              'expect-netscaler-cip',
              'expect-proxy',
              'lua',
              'reject',
              'sc-add-gpc',
              'sc-inc-gpc',
              'sc-inc-gpc0',
              'sc-inc-gpc1',
              'sc-set-gpt',
              'sc-set-gpt0',
              'send-spoe-group',
              'set-bandwidth-limit',
              'set-bc-mark',
              'set-bc-tos',
              'set-dst-port',
              'set-dst',
              'set-fc-mark',
              'set-fc-tos',
              'set-log-level',
              'set-mark',
              'set-nice',
              'set-priority-class',
              'set-priority-offset',
              'set-src',
              'set-src-port',
              'set-tos',
              'set-var',
              'set-var-fmt',
              'silent-drop',
              'switch-mode',
              'track-sc',
              'unset-var',
              'use-service',
              'set-retries',
              'do-log',
            ]),
          ),
          bandwidth_limit_limit: Schema.optionalKey(Schema.String),
          bandwidth_limit_name: Schema.optionalKey(Schema.String),
          bandwidth_limit_period: Schema.optionalKey(Schema.String),
          capture_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capture_sample: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
          ),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          expr: Schema.optionalKey(Schema.String),
          gpt_value: Schema.optionalKey(Schema.String),
          log_level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
              'silent',
            ]),
          ),
          log_profile: Schema.optionalKey(Schema.String),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to log to instead of the loggers of the proxy.',
            }),
          ),
          lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          lua_params: Schema.optionalKey(Schema.String),
          mark_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          nice_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-1024),
              Schema.isLessThanOrEqualTo(1024),
            ),
          ),
          resolve_protocol: Schema.optionalKey(Schema.Literals(['ipv4', 'ipv6'])),
          resolve_resolvers: Schema.optionalKey(Schema.String),
          resolve_var: Schema.optionalKey(Schema.String),
          rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sc_idx: Schema.optionalKey(Schema.String),
          sc_inc_id: Schema.optionalKey(Schema.String),
          sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          server_name: Schema.optionalKey(Schema.String),
          service_name: Schema.optionalKey(Schema.String),
          spoe_engine_name: Schema.optionalKey(Schema.String),
          spoe_group_name: Schema.optionalKey(Schema.String),
          switch_mode_proto: Schema.optionalKey(Schema.String),
          timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          tos_value: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
          ),
          track_key: Schema.optionalKey(Schema.String),
          track_stick_counter: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())),
          ),
          track_table: Schema.optionalKey(Schema.String),
          type: Schema.Literals(['connection', 'content', 'inspect-delay', 'session']),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpRequestRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationGlobal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationGlobal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: GlobalSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationGlobalLogTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ transaction_id: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationGlobalLogTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: LogTargetsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationGlobalLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationGlobalLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          facility: Schema.optionalKey(
            Schema.Literals([
              'kern',
              'user',
              'mail',
              'daemon',
              'auth',
              'syslog',
              'lpr',
              'news',
              'uucp',
              'cron',
              'auth2',
              'ftp',
              'ntp',
              'audit',
              'alert',
              'cron2',
              'local0',
              'local1',
              'local2',
              'local3',
              'local4',
              'local5',
              'local6',
              'local7',
            ]),
          ),
          format: Schema.optionalKey(
            Schema.Literals([
              'local',
              'rfc3164',
              'rfc5424',
              'priority',
              'short',
              'timed',
              'iso',
              'raw',
            ]),
          ),
          global: Schema.optionalKey(Schema.Boolean),
          length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          minlevel: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          nolog: Schema.optionalKey(Schema.Boolean),
          profile: Schema.optionalKey(Schema.String),
          sample_range: Schema.optionalKey(Schema.String),
          sample_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationGlobalLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          facility: Schema.optionalKey(
            Schema.Literals([
              'kern',
              'user',
              'mail',
              'daemon',
              'auth',
              'syslog',
              'lpr',
              'news',
              'uucp',
              'cron',
              'auth2',
              'ftp',
              'ntp',
              'audit',
              'alert',
              'cron2',
              'local0',
              'local1',
              'local2',
              'local3',
              'local4',
              'local5',
              'local6',
              'local7',
            ]),
          ),
          format: Schema.optionalKey(
            Schema.Literals([
              'local',
              'rfc3164',
              'rfc5424',
              'priority',
              'short',
              'timed',
              'iso',
              'raw',
            ]),
          ),
          global: Schema.optionalKey(Schema.Boolean),
          length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          minlevel: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          nolog: Schema.optionalKey(Schema.Boolean),
          profile: Schema.optionalKey(Schema.String),
          sample_range: Schema.optionalKey(Schema.String),
          sample_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationGlobalLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userlist: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userlist: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:${}"]+$/)),
          users: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationGroupsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          userlist: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationGroupsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          userlist: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          users: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationGroupsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          userlist: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HealthChecksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationHealthchecks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: HealthCheckSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HealthCheckSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecksName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HealthCheckSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHealthchecksName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: HealthCheckSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HealthCheckSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationHealthchecksName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecksParentNameHttpChecks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpChecksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHealthchecksParentNameHttpChecks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: HttpChecksSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpChecksSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpCheckSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addr: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          alpn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          body: Schema.optionalKey(Schema.String),
          body_log_format: Schema.optionalKey(Schema.String),
          check_comment: Schema.optionalKey(Schema.String),
          default: Schema.optionalKey(Schema.Boolean),
          error_status: Schema.optionalKey(
            Schema.Literals(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']),
          ),
          exclamation_mark: Schema.optionalKey(Schema.Boolean),
          headers: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          linger: Schema.optionalKey(Schema.Boolean),
          match: Schema.optionalKey(
            Schema.Literals(['status', 'rstatus', 'hdr', 'fhdr', 'string', 'rstring']),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          method: Schema.optionalKey(
            Schema.Literals([
              'HEAD',
              'PUT',
              'POST',
              'GET',
              'TRACE',
              'PATCH',
              'DELETE',
              'CONNECT',
              'OPTIONS',
            ]),
          ),
          min_recv: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          ok_status: Schema.optionalKey(Schema.Literals(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
          on_error: Schema.optionalKey(Schema.String),
          on_success: Schema.optionalKey(Schema.String),
          pattern: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ),
          ),
          port_string: Schema.optionalKey(Schema.String),
          proto: Schema.optionalKey(Schema.String),
          send_proxy: Schema.optionalKey(Schema.Boolean),
          sni: Schema.optionalKey(Schema.String),
          ssl: Schema.optionalKey(Schema.Boolean),
          'status-code': Schema.optionalKey(Schema.String),
          tout_status: Schema.optionalKey(Schema.Literals(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
          type: Schema.Literals([
            'comment',
            'connect',
            'disable-on-404',
            'expect',
            'send',
            'send-state',
            'set-var',
            'set-var-fmt',
            'unset-var',
          ]),
          uri: Schema.optionalKey(Schema.String),
          uri_log_format: Schema.optionalKey(Schema.String),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          via_socks4: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpCheckSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addr: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          alpn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          body: Schema.optionalKey(Schema.String),
          body_log_format: Schema.optionalKey(Schema.String),
          check_comment: Schema.optionalKey(Schema.String),
          default: Schema.optionalKey(Schema.Boolean),
          error_status: Schema.optionalKey(
            Schema.Literals(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']),
          ),
          exclamation_mark: Schema.optionalKey(Schema.Boolean),
          headers: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
          linger: Schema.optionalKey(Schema.Boolean),
          match: Schema.optionalKey(
            Schema.Literals(['status', 'rstatus', 'hdr', 'fhdr', 'string', 'rstring']),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          method: Schema.optionalKey(
            Schema.Literals([
              'HEAD',
              'PUT',
              'POST',
              'GET',
              'TRACE',
              'PATCH',
              'DELETE',
              'CONNECT',
              'OPTIONS',
            ]),
          ),
          min_recv: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          ok_status: Schema.optionalKey(Schema.Literals(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
          on_error: Schema.optionalKey(Schema.String),
          on_success: Schema.optionalKey(Schema.String),
          pattern: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ),
          ),
          port_string: Schema.optionalKey(Schema.String),
          proto: Schema.optionalKey(Schema.String),
          send_proxy: Schema.optionalKey(Schema.Boolean),
          sni: Schema.optionalKey(Schema.String),
          ssl: Schema.optionalKey(Schema.Boolean),
          'status-code': Schema.optionalKey(Schema.String),
          tout_status: Schema.optionalKey(Schema.Literals(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
          type: Schema.Literals([
            'comment',
            'connect',
            'disable-on-404',
            'expect',
            'send',
            'send-state',
            'set-var',
            'set-var-fmt',
            'unset-var',
          ]),
          uri: Schema.optionalKey(Schema.String),
          uri_log_format: Schema.optionalKey(Schema.String),
          var_expr: Schema.optionalKey(Schema.String),
          var_format: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          via_socks4: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpCheckSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecksParentNameTcpChecks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpChecksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHealthchecksParentNameTcpChecks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: TcpChecksSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpChecksSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpCheckSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          action: Schema.Literals([
            'comment',
            'connect',
            'expect',
            'send',
            'send-lf',
            'send-binary',
            'send-binary-lf',
            'set-var',
            'set-var-fmt',
            'unset-var',
          ]),
          addr: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          alpn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          check_comment: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(Schema.String),
          default: Schema.optionalKey(Schema.Boolean),
          error_status: Schema.optionalKey(
            Schema.Literals(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']),
          ),
          exclamation_mark: Schema.optionalKey(Schema.Boolean),
          fmt: Schema.optionalKey(Schema.String),
          hex_fmt: Schema.optionalKey(Schema.String),
          hex_string: Schema.optionalKey(Schema.String),
          linger: Schema.optionalKey(Schema.Boolean),
          match: Schema.optionalKey(
            Schema.Literals(['string', 'rstring', 'string-lf', 'binary', 'rbinary', 'binary-lf']),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          min_recv: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ok_status: Schema.optionalKey(Schema.Literals(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
          on_error: Schema.optionalKey(Schema.String),
          on_success: Schema.optionalKey(Schema.String),
          pattern: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ),
          ),
          port_string: Schema.optionalKey(Schema.String),
          proto: Schema.optionalKey(Schema.String),
          send_proxy: Schema.optionalKey(Schema.Boolean),
          sni: Schema.optionalKey(Schema.String),
          ssl: Schema.optionalKey(Schema.Boolean),
          'status-code': Schema.optionalKey(Schema.String),
          tout_status: Schema.optionalKey(Schema.Literals(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
          var_expr: Schema.optionalKey(Schema.String),
          var_fmt: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          via_socks4: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpCheckSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          action: Schema.Literals([
            'comment',
            'connect',
            'expect',
            'send',
            'send-lf',
            'send-binary',
            'send-binary-lf',
            'set-var',
            'set-var-fmt',
            'unset-var',
          ]),
          addr: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          alpn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          check_comment: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(Schema.String),
          default: Schema.optionalKey(Schema.Boolean),
          error_status: Schema.optionalKey(
            Schema.Literals(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']),
          ),
          exclamation_mark: Schema.optionalKey(Schema.Boolean),
          fmt: Schema.optionalKey(Schema.String),
          hex_fmt: Schema.optionalKey(Schema.String),
          hex_string: Schema.optionalKey(Schema.String),
          linger: Schema.optionalKey(Schema.Boolean),
          match: Schema.optionalKey(
            Schema.Literals(['string', 'rstring', 'string-lf', 'binary', 'rbinary', 'binary-lf']),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          min_recv: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ok_status: Schema.optionalKey(Schema.Literals(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
          on_error: Schema.optionalKey(Schema.String),
          on_success: Schema.optionalKey(Schema.String),
          pattern: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ),
          ),
          port_string: Schema.optionalKey(Schema.String),
          proto: Schema.optionalKey(Schema.String),
          send_proxy: Schema.optionalKey(Schema.Boolean),
          sni: Schema.optionalKey(Schema.String),
          ssl: Schema.optionalKey(Schema.Boolean),
          'status-code': Schema.optionalKey(Schema.String),
          tout_status: Schema.optionalKey(Schema.Literals(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
          var_expr: Schema.optionalKey(Schema.String),
          var_fmt: Schema.optionalKey(Schema.String),
          var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          via_socks4: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TcpCheckSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHttpErrorsSections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ transaction_id: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpErrorsSectionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationHttpErrorsSections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_files: Schema.Array(ErrorfileSchema),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_]+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpErrorsSectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHttpErrorsSectionsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, transaction_id: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpErrorsSectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHttpErrorsSectionsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_files: Schema.Array(ErrorfileSchema),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpErrorsSectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationHttpErrorsSectionsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHttpHardenings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ transaction_id: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpHardeningsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationHttpHardenings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          all: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Enables or disables every hardening check.',
            }),
          ),
          all_delete: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Enables or disables every delete check.',
            }),
          ),
          all_reject: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Enables or disables every reject check.',
            }),
          ),
          delete_all_trailer_fields: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({ description: 'Deletes all trailer fields.' }),
          ),
          delete_underscore_in_header_name: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Deletes header fields whose name contains an underscore.',
            }),
          ),
          delete_underscore_in_trailer_name: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Deletes trailer fields whose name contains an underscore.',
            }),
          ),
          delete_unregistered_header_fields: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Deletes unregistered header fields.',
            }),
          ),
          delete_unregistered_trailer_fields: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Deletes unregistered trailer fields.',
            }),
          ),
          from: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)).annotate({
              description: 'Profile whose settings are copied when this profile is declared.',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)).annotate({
            description:
              'Name of the HTTP hardening profile. The reserved name "auto" cannot be declared.',
          }),
          reject_content_length_leading_zero: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Rejects a Content-Length value with a leading zero.',
            }),
          ),
          reject_content_length_with_te: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Rejects a message carrying both Content-Length and Transfer-Encoding.',
            }),
          ),
          reject_ctl_in_header_trailer: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Rejects control characters in header or trailer values.',
            }),
          ),
          reject_duplicate_host_header: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Rejects duplicate Host headers.',
            }),
          ),
          reject_header_trailer_folding: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Rejects folded header or trailer lines.',
            }),
          ),
          reject_lowercase_method: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Rejects methods containing lowercase characters.',
            }),
          ),
          reject_underscore_in_header_name: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Rejects header names containing an underscore.',
            }),
          ),
          reject_underscore_in_trailer_name: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Rejects trailer names containing an underscore.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpHardeningSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHttpHardeningsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, transaction_id: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpHardeningSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHttpHardeningsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          all: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Enables or disables every hardening check.',
            }),
          ),
          all_delete: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Enables or disables every delete check.',
            }),
          ),
          all_reject: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Enables or disables every reject check.',
            }),
          ),
          delete_all_trailer_fields: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({ description: 'Deletes all trailer fields.' }),
          ),
          delete_underscore_in_header_name: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Deletes header fields whose name contains an underscore.',
            }),
          ),
          delete_underscore_in_trailer_name: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Deletes trailer fields whose name contains an underscore.',
            }),
          ),
          delete_unregistered_header_fields: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Deletes unregistered header fields.',
            }),
          ),
          delete_unregistered_trailer_fields: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Deletes unregistered trailer fields.',
            }),
          ),
          from: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)).annotate({
              description: 'Profile whose settings are copied when this profile is declared.',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          reject_content_length_leading_zero: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Rejects a Content-Length value with a leading zero.',
            }),
          ),
          reject_content_length_with_te: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Rejects a message carrying both Content-Length and Transfer-Encoding.',
            }),
          ),
          reject_ctl_in_header_trailer: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Rejects control characters in header or trailer values.',
            }),
          ),
          reject_duplicate_host_header: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Rejects duplicate Host headers.',
            }),
          ),
          reject_header_trailer_folding: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Rejects folded header or trailer lines.',
            }),
          ),
          reject_lowercase_method: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Rejects methods containing lowercase characters.',
            }),
          ),
          reject_underscore_in_header_name: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Rejects header names containing an underscore.',
            }),
          ),
          reject_underscore_in_trailer_name: Schema.optionalKey(
            Schema.Literals(['on', 'off']).annotate({
              description: 'Rejects trailer names containing an underscore.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HttpHardeningSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationHttpHardeningsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogForwardsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLogForwards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: LogForwardSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogForwardSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogForwardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogForwardsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: LogForwardSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogForwardSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLogForwardsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameBinds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BindsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLogForwardsParentNameBinds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: BindSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BindSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameBindsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BindSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogForwardsParentNameBindsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: BindSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BindSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLogForwardsParentNameBindsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameDgramBinds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DgramBindsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLogForwardsParentNameDgramBinds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          interface: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          name: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          namespace: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ),
          ),
          'port-range-end': Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ),
          ),
          transparent: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DgramBindSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameDgramBindsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DgramBindSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogForwardsParentNameDgramBindsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          interface: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          namespace: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ),
          ),
          'port-range-end': Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ),
          ),
          transparent: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DgramBindSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLogForwardsParentNameDgramBindsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameLogTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogForwardsParentNameLogTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: LogTargetsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          facility: Schema.optionalKey(
            Schema.Literals([
              'kern',
              'user',
              'mail',
              'daemon',
              'auth',
              'syslog',
              'lpr',
              'news',
              'uucp',
              'cron',
              'auth2',
              'ftp',
              'ntp',
              'audit',
              'alert',
              'cron2',
              'local0',
              'local1',
              'local2',
              'local3',
              'local4',
              'local5',
              'local6',
              'local7',
            ]),
          ),
          format: Schema.optionalKey(
            Schema.Literals([
              'local',
              'rfc3164',
              'rfc5424',
              'priority',
              'short',
              'timed',
              'iso',
              'raw',
            ]),
          ),
          global: Schema.optionalKey(Schema.Boolean),
          length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          minlevel: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          nolog: Schema.optionalKey(Schema.Boolean),
          profile: Schema.optionalKey(Schema.String),
          sample_range: Schema.optionalKey(Schema.String),
          sample_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          facility: Schema.optionalKey(
            Schema.Literals([
              'kern',
              'user',
              'mail',
              'daemon',
              'auth',
              'syslog',
              'lpr',
              'news',
              'uucp',
              'cron',
              'auth2',
              'ftp',
              'ntp',
              'audit',
              'alert',
              'cron2',
              'local0',
              'local1',
              'local2',
              'local3',
              'local4',
              'local5',
              'local6',
              'local7',
            ]),
          ),
          format: Schema.optionalKey(
            Schema.Literals([
              'local',
              'rfc3164',
              'rfc5424',
              'priority',
              'short',
              'timed',
              'iso',
              'raw',
            ]),
          ),
          global: Schema.optionalKey(Schema.Boolean),
          length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          minlevel: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          nolog: Schema.optionalKey(Schema.Boolean),
          profile: Schema.optionalKey(Schema.String),
          sample_range: Schema.optionalKey(Schema.String),
          sample_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ transaction_id: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogProfilesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLogProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          log_tag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Override syslog log tag set by other "log-tag" directives.',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Name of the logging profile.' }),
          steps: Schema.optionalKey(LogProfileStepsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogProfilesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, transaction_id: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogProfilesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          log_tag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Override syslog log tag set by other "log-tag" directives.',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          steps: Schema.optionalKey(LogProfileStepsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLogProfilesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLoggersSections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoggersSectionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLoggersSections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: LoggersSectionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoggersSectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLoggersSectionsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoggersSectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLoggersSectionsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: LoggersSectionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoggersSectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLoggersSectionsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLoggersSectionsParentNameLogTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLoggersSectionsParentNameLogTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: LogTargetsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          facility: Schema.optionalKey(
            Schema.Literals([
              'kern',
              'user',
              'mail',
              'daemon',
              'auth',
              'syslog',
              'lpr',
              'news',
              'uucp',
              'cron',
              'auth2',
              'ftp',
              'ntp',
              'audit',
              'alert',
              'cron2',
              'local0',
              'local1',
              'local2',
              'local3',
              'local4',
              'local5',
              'local6',
              'local7',
            ]),
          ),
          format: Schema.optionalKey(
            Schema.Literals([
              'local',
              'rfc3164',
              'rfc5424',
              'priority',
              'short',
              'timed',
              'iso',
              'raw',
            ]),
          ),
          global: Schema.optionalKey(Schema.Boolean),
          length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          minlevel: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          nolog: Schema.optionalKey(Schema.Boolean),
          profile: Schema.optionalKey(Schema.String),
          sample_range: Schema.optionalKey(Schema.String),
          sample_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          facility: Schema.optionalKey(
            Schema.Literals([
              'kern',
              'user',
              'mail',
              'daemon',
              'auth',
              'syslog',
              'lpr',
              'news',
              'uucp',
              'cron',
              'auth2',
              'ftp',
              'ntp',
              'audit',
              'alert',
              'cron2',
              'local0',
              'local1',
              'local2',
              'local3',
              'local4',
              'local5',
              'local6',
              'local7',
            ]),
          ),
          format: Schema.optionalKey(
            Schema.Literals([
              'local',
              'rfc3164',
              'rfc5424',
              'priority',
              'short',
              'timed',
              'iso',
              'raw',
            ]),
          ),
          global: Schema.optionalKey(Schema.Boolean),
          length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          minlevel: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          nolog: Schema.optionalKey(Schema.Boolean),
          profile: Schema.optionalKey(Schema.String),
          sample_range: Schema.optionalKey(Schema.String),
          sample_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationMailerEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mailers_section: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MailerEntriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationMailerEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mailers_section: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.String.check(Schema.isPattern(/^\S+$/)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_${}"]+$/)),
          port: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(65535),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MailerEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationMailerEntriesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          mailers_section: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MailerEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationMailerEntriesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          mailers_section: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.String.check(Schema.isPattern(/^\S+$/)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          port: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(65535),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MailerEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationMailerEntriesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          mailers_section: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationMailersSection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MailersSectionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationMailersSection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: MailersSectionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MailersSectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationMailersSectionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MailersSectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationMailersSectionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: MailersSectionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MailersSectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationMailersSectionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationNameservers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resolver: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NameserversSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationNameservers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resolver: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:${}"]+$/)),
          port: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NameserverSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationNameserversName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          resolver: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NameserverSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationNameserversName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          resolver: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          port: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NameserverSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationNameserversName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          resolver: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeerEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          peer_section: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PeerEntriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeerEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          peer_section: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:${}"]+$/)),
          port: Schema.NullOr(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(65535),
            ),
          ),
          shard: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PeerEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeerEntriesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          peer_section: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PeerEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeerEntriesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          peer_section: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          port: Schema.NullOr(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(65535),
            ),
          ),
          shard: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PeerEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeerEntriesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          peer_section: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeerSection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PeerSectionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeerSection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: PeerSectionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PeerSectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeerSectionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PeerSectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeerSectionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameBinds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BindsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeersParentNameBinds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: BindSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BindSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameBindsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BindSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeersParentNameBindsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: BindSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BindSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeersParentNameBindsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameLogTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeersParentNameLogTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: LogTargetsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeersParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          facility: Schema.optionalKey(
            Schema.Literals([
              'kern',
              'user',
              'mail',
              'daemon',
              'auth',
              'syslog',
              'lpr',
              'news',
              'uucp',
              'cron',
              'auth2',
              'ftp',
              'ntp',
              'audit',
              'alert',
              'cron2',
              'local0',
              'local1',
              'local2',
              'local3',
              'local4',
              'local5',
              'local6',
              'local7',
            ]),
          ),
          format: Schema.optionalKey(
            Schema.Literals([
              'local',
              'rfc3164',
              'rfc5424',
              'priority',
              'short',
              'timed',
              'iso',
              'raw',
            ]),
          ),
          global: Schema.optionalKey(Schema.Boolean),
          length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          minlevel: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          nolog: Schema.optionalKey(Schema.Boolean),
          profile: Schema.optionalKey(Schema.String),
          sample_range: Schema.optionalKey(Schema.String),
          sample_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeersParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          address: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          facility: Schema.optionalKey(
            Schema.Literals([
              'kern',
              'user',
              'mail',
              'daemon',
              'auth',
              'syslog',
              'lpr',
              'news',
              'uucp',
              'cron',
              'auth2',
              'ftp',
              'ntp',
              'audit',
              'alert',
              'cron2',
              'local0',
              'local1',
              'local2',
              'local3',
              'local4',
              'local5',
              'local6',
              'local7',
            ]),
          ),
          format: Schema.optionalKey(
            Schema.Literals([
              'local',
              'rfc3164',
              'rfc5424',
              'priority',
              'short',
              'timed',
              'iso',
              'raw',
            ]),
          ),
          global: Schema.optionalKey(Schema.Boolean),
          length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          level: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          loggers: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
              description:
                'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          minlevel: Schema.optionalKey(
            Schema.Literals([
              'emerg',
              'alert',
              'crit',
              'err',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
          ),
          nolog: Schema.optionalKey(Schema.Boolean),
          profile: Schema.optionalKey(Schema.String),
          sample_range: Schema.optionalKey(Schema.String),
          sample_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogTargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeersParentNameLogTargetsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt()),
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeersParentNameServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: ServerSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameServersName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeersParentNameServersName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: ServerSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeersParentNameServersName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameTables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TablesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeersParentNameTables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          expire: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d+(ms|s|m|h|d)?$/))),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          name: Schema.String,
          no_purge: Schema.optionalKey(Schema.Boolean),
          recv_only: Schema.optionalKey(Schema.Boolean),
          size: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^\d+(k|K|m|M|g|G)?$/))),
          store: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['ip', 'integer', 'string', 'binary'])),
          type_len: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          write_to: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameTablesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeersParentNameTablesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          expire: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d+(ms|s|m|h|d)?$/))),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          no_purge: Schema.optionalKey(Schema.Boolean),
          recv_only: Schema.optionalKey(Schema.Boolean),
          size: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^\d+(k|K|m|M|g|G)?$/))),
          store: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['ip', 'integer', 'string', 'binary'])),
          type_len: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          write_to: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeersParentNameTablesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationRaw: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationRaw: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          skip_version: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          skip_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          only_validate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationResolvers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResolversSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationResolvers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: ResolverSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResolverSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationResolversName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResolverSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationResolversName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: ResolverSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResolverSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationResolversName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationRings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationRings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: RingSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationRingsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationRingsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: RingSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationRingsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationRingsParentNameServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationRingsParentNameServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: ServerSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationRingsParentNameServersName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationRingsParentNameServersName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: ServerSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationRingsParentNameServersName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationTraces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TracesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationTraces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          entries: Schema.optionalKey(TraceEntriesSchema),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TracesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationTraces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          entries: Schema.optionalKey(TraceEntriesSchema),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TracesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationTraces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationTracesEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          trace: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Trace parameters' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TraceEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationTracesEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          trace: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Trace parameters' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationUserlists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserlistsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationUserlists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: UserlistSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserlistSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationUserlistsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          full_section: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserlistSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationUserlistsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userlist: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userlist: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          groups: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          password: Schema.String,
          secure_password: Schema.Boolean,
          username: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:${}"]+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationUsersUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          userlist: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationUsersUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          userlist: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          groups: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          password: Schema.String,
          secure_password: Schema.Boolean,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationUsersUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          userlist: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ transaction_id: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyReloads: t.procedure
    .output(Schema.toStandardSchemaV1(ReloadsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyReloadsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}-\d+$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReloadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntime: t.procedure
    .output(Schema.toStandardSchemaV1(EndpointsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeAcls: t.procedure
    .output(Schema.toStandardSchemaV1(AclFilesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeAclsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeAclsParentNameEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclFilesEntriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeAclsParentNameEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          body: AclFilesEntriesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclFilesEntriesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeAclsParentNameEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          value: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclFileEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeAclsParentNameEntriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          id: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclFileEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeAclsParentNameEntriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          id: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeAcme: t.procedure
    .output(Schema.toStandardSchemaV1(AcmeStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeAcme: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificate: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeBackendsParentNameServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RuntimeServersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeBackendsParentNameServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          address: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({ readOnly: true }),
          ),
          'agent-addr': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          'agent-check': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          'agent-inter': Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          'agent-port': Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ),
          ),
          'agent-send': Schema.optionalKey(Schema.String),
          allow_0rtt: Schema.optionalKey(Schema.Boolean),
          alpn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          backup: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          check: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          'check-send-proxy': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          'check-sni': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          'check-ssl': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          check_alpn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          check_proto: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          check_via_socks4: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          ciphers: Schema.optionalKey(Schema.String),
          ciphersuites: Schema.optionalKey(Schema.String),
          crl_file: Schema.optionalKey(Schema.String),
          downinter: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          error_limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          fall: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          fastinter: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          force_sslv3: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          force_tlsv10: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          force_tlsv11: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          force_tlsv12: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          force_tlsv13: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          health_check_address: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          ),
          health_check_port: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          inter: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          maintenance: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          maxconn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          maxqueue: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          minconn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          no_sslv3: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          no_tlsv10: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          no_tlsv11: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          no_tlsv12: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          no_tlsv13: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          npn: Schema.optionalKey(Schema.String),
          observe: Schema.optionalKey(Schema.Literals(['layer4', 'layer7'])),
          'on-error': Schema.optionalKey(
            Schema.Literals(['fastinter', 'fail-check', 'sudden-death', 'mark-down']),
          ),
          'on-marked-down': Schema.optionalKey(Schema.Literal('shutdown-sessions')),
          'on-marked-up': Schema.optionalKey(Schema.Literal('shutdown-backup-sessions')),
          pool_low_conn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          pool_max_conn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          pool_purge_delay: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          port: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ).annotate({ readOnly: true }),
          ),
          proto: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          'proxy-v2-options': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'authority',
                'cert-cn',
                'cert-key',
                'cert-sig',
                'crc32c',
                'ssl',
                'ssl-cipher',
                'unique-id',
              ]),
            ),
          ),
          rise: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          'send-proxy': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          'send-proxy-v2': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          send_proxy_v2_ssl: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          send_proxy_v2_ssl_cn: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          slowstart: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          sni: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          source: Schema.optionalKey(Schema.String),
          ssl: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          ssl_cafile: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          ssl_certificate: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          ssl_max_ver: Schema.optionalKey(
            Schema.Literals(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']),
          ),
          ssl_min_ver: Schema.optionalKey(
            Schema.Literals(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']),
          ),
          ssl_reuse: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          tfo: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          tls_tickets: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          track: Schema.optionalKey(Schema.String),
          verify: Schema.optionalKey(Schema.Literals(['none', 'required'])),
          verifyhost: Schema.optionalKey(Schema.String),
          weight: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          ws: Schema.optionalKey(Schema.Literals(['auto', 'h1', 'h2'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RuntimeAddServerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeBackendsParentNameServersName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RuntimeServerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeBackendsParentNameServersName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          address: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          admin_state: Schema.optionalKey(Schema.Literals(['ready', 'maint', 'drain'])),
          agent_addr: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          agent_port: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ).annotate({ readOnly: true }),
          ),
          agent_state: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
          ),
          backend_forced_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
          ),
          backend_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
          ),
          backend_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          check_addr: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          check_health: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
          ),
          check_port: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ).annotate({ readOnly: true }),
          ),
          check_result: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
          ),
          check_state: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
          ),
          check_status: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
          ),
          forced_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
          ),
          fqdn: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          iweight: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
          ),
          last_time_change: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
          ),
          operational_state: Schema.optionalKey(Schema.Literals(['up', 'down', 'stopping'])),
          port: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              ),
            ),
          ),
          srvrecord: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          use_ssl: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          uweight: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
          ),
          weight: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RuntimeServerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeBackendsParentNameServersName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeInfo: t.procedure
    .output(Schema.toStandardSchemaV1(ProcessInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeMaps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_unmanaged: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MapsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeMapsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MapSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeMapsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          force_sync: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: MapEntriesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MapEntriesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeMapsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          forceDelete: Schema.optionalKey(Schema.Boolean),
          force_sync: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeMapsParentNameEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MapEntriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeMapsParentNameEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          force_sync: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: MapEntriesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MapEntriesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeMapsParentNameEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          force_sync: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          key: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MapEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeMapsParentNameEntriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          id: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MapEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeMapsParentNameEntriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          id: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          force_sync: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          value: Schema.String.annotate({ description: 'Map value' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MapEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeMapsParentNameEntriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          id: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          force_sync: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeSslCaFiles: t.procedure
    .output(Schema.toStandardSchemaV1(SslCaFilesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeSslCaFiles: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyRuntimeSslCaFilesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SslCaFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeSslCaFilesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeSslCaFilesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeSslCaFilesNameEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SslCertificateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeSslCaFilesNameEntriesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SslCertificateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeSslCerts: t.procedure
    .output(Schema.toStandardSchemaV1(SslCertificatesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeSslCerts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyRuntimeSslCertsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SslCertificateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeSslCertsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeSslCertsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeSslCrlFiles: t.procedure
    .output(Schema.toStandardSchemaV1(SslCrlsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeSslCrlFiles: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyRuntimeSslCrlFilesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          index: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SslCrlEntriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeSslCrlFilesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeSslCrlFilesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeSslCrtLists: t.procedure
    .output(Schema.toStandardSchemaV1(SslCrtListsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeSslCrtListsEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SslCrtListEntriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeSslCrtListsEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          file: Schema.optionalKey(Schema.String),
          line_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          sni_filter: Schema.optionalKey(Schema.Array(Schema.String)),
          ssl_bind_config: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeSslCrtListsEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          cert_file: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          line_number: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeStickTables: t.procedure
    .output(Schema.toStandardSchemaV1(StickTablesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeStickTablesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StickTableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeStickTablesParentNameEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          filter: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\r\n;#]+$/))),
          key: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\r\n;#]+$/))),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StickTableEntriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeStickTablesParentNameEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          data_type: StickTableEntrySchema,
          key: Schema.String.check(Schema.isPattern(/^[^\r\n;#]+$/)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ transaction_id: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SitesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          farms: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                balance: Schema.optionalKey(BalanceSchema),
                cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
                cond_test: Schema.optionalKey(Schema.String),
                forwardfor: Schema.optionalKey(ForwardforSchema),
                mode: Schema.optionalKey(Schema.Literals(['http', 'tcp'])),
                name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)),
                servers: Schema.optionalKey(Schema.Array(ServerSchema)),
                use_as: Schema.Literals(['default', 'conditional']),
              }),
            ),
          ),
          name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)),
          service: Schema.optionalKey(
            Schema.Struct({
              http_connection_mode: Schema.optionalKey(
                Schema.Literals([
                  'http-tunnel',
                  'httpclose',
                  'forced-close',
                  'http-server-close',
                  'http-keep-alive',
                ]),
              ),
              listeners: Schema.optionalKey(Schema.Array(BindSchema)),
              maxconn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
              mode: Schema.optionalKey(Schema.Literals(['http', 'tcp'])),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySitesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, transaction_id: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxySitesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          farms: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                balance: Schema.optionalKey(BalanceSchema),
                cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
                cond_test: Schema.optionalKey(Schema.String),
                forwardfor: Schema.optionalKey(ForwardforSchema),
                mode: Schema.optionalKey(Schema.Literals(['http', 'tcp'])),
                name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)),
                servers: Schema.optionalKey(Schema.Array(ServerSchema)),
                use_as: Schema.Literals(['default', 'conditional']),
              }),
            ),
          ),
          service: Schema.optionalKey(
            Schema.Struct({
              http_connection_mode: Schema.optionalKey(
                Schema.Literals([
                  'http-tunnel',
                  'httpclose',
                  'forced-close',
                  'http-server-close',
                  'http-keep-alive',
                ]),
              ),
              listeners: Schema.optionalKey(Schema.Array(BindSchema)),
              maxconn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
              mode: Schema.optionalKey(Schema.Literals(['http', 'tcp'])),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySitesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoe: t.procedure
    .output(Schema.toStandardSchemaV1(EndpointsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeParentNameVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFiles: t.procedure
    .output(Schema.toStandardSchemaV1(SpoeFilesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySpoeSpoeFiles: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpoeScopesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySpoeSpoeFilesParentNameScopes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          body: SpoeScopeSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpoeScopeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpoeScopeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesParentNameScopesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          scope_name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpoeAgentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          scope_name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          async: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          'continue-on-error': Schema.optionalKey(Schema.Literal('enabled')),
          'dontlog-normal': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          'engine-name': Schema.optionalKey(Schema.String),
          'force-set-var': Schema.optionalKey(Schema.Literal('enabled')),
          groups: Schema.optionalKey(Schema.String),
          hello_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          idle_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          log: Schema.optionalKey(LogTargetsSchema),
          'max-frame-size': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'max-waiting-frames': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          maxconnrate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          maxerrrate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          messages: Schema.optionalKey(Schema.String),
          name: Schema.String,
          'option_set-on-error': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.]+$/)),
          ),
          'option_set-process-time': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.]+$/)),
          ),
          'option_set-total-time': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.]+$/)),
          ),
          'option_var-prefix': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.]+$/)),
          ),
          pipelining: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          processing_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'register-var-names': Schema.optionalKey(Schema.String),
          'send-frag-payload': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          'use-backend': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpoeAgentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          scope_name: Schema.String,
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpoeAgentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          scope_name: Schema.String,
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          async: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          'continue-on-error': Schema.optionalKey(Schema.Literal('enabled')),
          'dontlog-normal': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          'engine-name': Schema.optionalKey(Schema.String),
          'force-set-var': Schema.optionalKey(Schema.Literal('enabled')),
          groups: Schema.optionalKey(Schema.String),
          hello_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          idle_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          log: Schema.optionalKey(LogTargetsSchema),
          'max-frame-size': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'max-waiting-frames': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          maxconnrate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          maxerrrate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          messages: Schema.optionalKey(Schema.String),
          'option_set-on-error': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.]+$/)),
          ),
          'option_set-process-time': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.]+$/)),
          ),
          'option_set-total-time': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.]+$/)),
          ),
          'option_var-prefix': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.]+$/)),
          ),
          pipelining: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          processing_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'register-var-names': Schema.optionalKey(Schema.String),
          'send-frag-payload': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          'use-backend': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpoeAgentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          scope_name: Schema.String,
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          scope_name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpoeGroupsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          scope_name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          messages: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpoeGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          scope_name: Schema.String,
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpoeGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          scope_name: Schema.String,
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          messages: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpoeGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          scope_name: Schema.String,
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          scope_name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpoeMessagesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          scope_name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          acl: Schema.optionalKey(AclsSchema),
          args: Schema.optionalKey(Schema.String),
          event: Schema.optionalKey(
            Schema.Struct({
              cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
              cond_test: Schema.optionalKey(Schema.String),
              name: Schema.Literals([
                'on-backend-http-request',
                'on-backend-tcp-request',
                'on-client-session',
                'on-frontend-http-request',
                'on-frontend-tcp-request',
                'on-http-response',
                'on-server-session',
                'on-tcp-response',
              ]),
            }),
          ),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpoeMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          scope_name: Schema.String,
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpoeMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          scope_name: Schema.String,
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          acl: Schema.optionalKey(AclsSchema),
          args: Schema.optionalKey(Schema.String),
          event: Schema.optionalKey(
            Schema.Struct({
              cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
              cond_test: Schema.optionalKey(Schema.String),
              name: Schema.Literals([
                'on-backend-http-request',
                'on-backend-tcp-request',
                'on-client-session',
                'on-frontend-http-request',
                'on-frontend-tcp-request',
                'on-http-response',
                'on-server-session',
                'on-tcp-response',
              ]),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpoeMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          scope_name: Schema.String,
          name: Schema.String,
          transaction_id: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          status: Schema.optionalKey(Schema.Literals(['failed', 'in_progress'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpoeTransactionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySpoeSpoeFilesParentNameTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          version: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpoeTransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameTransactionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpoeTransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxySpoeSpoeFilesParentNameTransactionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          id: Schema.String,
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpoeTransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesParentNameTransactionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_name: Schema.String.check(Schema.isPattern(/^[^\r\n<>*;$#&{}"]+$/)),
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStats: t.procedure
    .output(Schema.toStandardSchemaV1(EndpointsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStatsNative: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Literals(['frontend', 'backend', 'server'])),
          name: Schema.optionalKey(Schema.String),
          parent: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NativeStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorage: t.procedure
    .output(Schema.toStandardSchemaV1(EndpointsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageGeneral: t.procedure
    .output(Schema.toStandardSchemaV1(GeneralFilesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyStorageGeneral: t.procedure
    .output(Schema.toStandardSchemaV1(GeneralFileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageGeneralName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyStorageGeneralName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          skip_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyStorageGeneralName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageMaps: t.procedure
    .output(Schema.toStandardSchemaV1(MapsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyStorageMaps: t.procedure
    .output(Schema.toStandardSchemaV1(MapSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageMapsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyStorageMapsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          skip_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyStorageMapsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageSslCertificates: t.procedure
    .output(Schema.toStandardSchemaV1(SslCertificatesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyStorageSslCertificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skip_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SslCertificateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageSslCertificatesName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(SslCertificateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyStorageSslCertificatesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          skip_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SslCertificateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyStorageSslCertificatesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          skip_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageSslCrtLists: t.procedure
    .output(Schema.toStandardSchemaV1(SslCrtListFilesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyStorageSslCrtLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SslCrtListFileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageSslCrtListsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyStorageSslCrtListsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          skip_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SslCrtListFileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyStorageSslCrtListsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          skip_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageSslCrtListsNameEntries: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(SslCrtListEntriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyStorageSslCrtListsNameEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          file: Schema.optionalKey(Schema.String),
          line_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          sni_filter: Schema.optionalKey(Schema.Array(Schema.String)),
          ssl_bind_config: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SslCrtListEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyStorageSslCrtListsNameEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          certificate: Schema.String,
          line_number: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: Schema.optionalKey(Schema.Literals(['failed', 'in_progress'])) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyTransactionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyTransactionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          force_reload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyTransactionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
