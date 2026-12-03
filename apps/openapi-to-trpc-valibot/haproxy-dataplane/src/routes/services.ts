import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getServices: t.procedure.output(EndpointsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxy: t.procedure.output(EndpointsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyConfiguration: t.procedure.output(EndpointsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyConfigurationAcme: t.procedure
    .input(v.partial(v.object({ transaction_id: v.string() })))
    .output(AcmeProvidersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationAcme: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        account_key: v.optional(
          v.pipe(v.string(), v.description('Path where the the ACME account key is stored')),
        ),
        acme_provider: v.optional(
          v.pipe(v.string(), v.description('DNS provider for the dns-01 challenge')),
        ),
        acme_vars: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('List of variables passed to the dns-01 provider (typically API keys)'),
          ),
        ),
        bits: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Number of bits used when generating an RSA certificate. Ignored when keytype is ECDSA (curves is used instead).',
            ),
          ),
        ),
        challenge: v.optional(
          v.pipe(
            v.picklist(['http-01', 'dns-01', 'dns-persist-01']),
            v.description('ACME challenge type.'),
          ),
        ),
        challenge_ready: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.picklist(['cli', 'dns', 'none'])),
              v.minLength(1),
              v.maxLength(2),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'How to wait for the DNS propagation: either wait for a CLI event on\nthe runtime socket (useful with dataplaneapi), or let HAProxy query\nthe DNS TXT record by itself using the default resolvers, or both,\nor none at all.\n',
            ),
          ),
        ),
        contact: v.optional(
          v.pipe(v.string(), v.description('Contact email for the ACME account')),
        ),
        curves: v.optional(
          v.pipe(v.string(), v.description('Curves used with the ECDSA key type')),
        ),
        directory: v.pipe(
          v.pipe(v.string(), v.regex(/^https:\/\/[^\s]+$/)),
          v.description(
            "URL to the ACME provider's directory. For example:\nhttps://acme-staging-v02.api.letsencrypt.org/directory\n",
          ),
        ),
        dns_delay: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Delay before the first DNS resolution attempt and between retries.'),
          ),
        ),
        dns_timeout: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              "Timeout before DNS propagation check fails when using 'dns' in 'challenge_ready'.",
            ),
          ),
        ),
        eab_key_id: v.optional(
          v.pipe(v.string(), v.description('Path where the EAB key id is stored')),
        ),
        eab_mac_alg: v.optional(
          v.pipe(
            v.picklist(['HS256', 'HS384', 'HS512']),
            v.description('MAC algorithm used for EAB signing'),
          ),
        ),
        eab_mac_key: v.optional(
          v.pipe(v.string(), v.description('Path where the EAB MAC key is stored')),
        ),
        keytype: v.optional(
          v.pipe(v.picklist(['RSA', 'ECDSA']), v.description('Type of key to generate')),
        ),
        map: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The map which will be used to store the ACME token (key) and thumbprint',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        name: v.pipe(v.string(), v.description("ACME provider's name")),
        profile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Request a specific certificate profile from the CA by including a 'profile'\nfield in the newOrder request (draft-ietf-acme-profiles). Profile names\nare CA-specific short identifiers (e.g. 'classic', 'shortlived').\n",
            ),
          ),
        ),
        reuse_key: v.optional(
          v.pipe(
            v.picklist(['enabled', 'disabled']),
            v.description('Try to reuse the private key instead of generating a new one.'),
          ),
        ),
      }),
    )
    .output(AcmeProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationAcmeName: t.procedure
    .input(v.object({ name: v.string(), transaction_id: v.optional(v.string()) }))
    .output(AcmeProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationAcmeName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        account_key: v.optional(
          v.pipe(v.string(), v.description('Path where the the ACME account key is stored')),
        ),
        acme_provider: v.optional(
          v.pipe(v.string(), v.description('DNS provider for the dns-01 challenge')),
        ),
        acme_vars: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('List of variables passed to the dns-01 provider (typically API keys)'),
          ),
        ),
        bits: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Number of bits used when generating an RSA certificate. Ignored when keytype is ECDSA (curves is used instead).',
            ),
          ),
        ),
        challenge: v.optional(
          v.pipe(
            v.picklist(['http-01', 'dns-01', 'dns-persist-01']),
            v.description('ACME challenge type.'),
          ),
        ),
        challenge_ready: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.picklist(['cli', 'dns', 'none'])),
              v.minLength(1),
              v.maxLength(2),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'How to wait for the DNS propagation: either wait for a CLI event on\nthe runtime socket (useful with dataplaneapi), or let HAProxy query\nthe DNS TXT record by itself using the default resolvers, or both,\nor none at all.\n',
            ),
          ),
        ),
        contact: v.optional(
          v.pipe(v.string(), v.description('Contact email for the ACME account')),
        ),
        curves: v.optional(
          v.pipe(v.string(), v.description('Curves used with the ECDSA key type')),
        ),
        directory: v.pipe(
          v.pipe(v.string(), v.regex(/^https:\/\/[^\s]+$/)),
          v.description(
            "URL to the ACME provider's directory. For example:\nhttps://acme-staging-v02.api.letsencrypt.org/directory\n",
          ),
        ),
        dns_delay: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Delay before the first DNS resolution attempt and between retries.'),
          ),
        ),
        dns_timeout: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              "Timeout before DNS propagation check fails when using 'dns' in 'challenge_ready'.",
            ),
          ),
        ),
        eab_key_id: v.optional(
          v.pipe(v.string(), v.description('Path where the EAB key id is stored')),
        ),
        eab_mac_alg: v.optional(
          v.pipe(
            v.picklist(['HS256', 'HS384', 'HS512']),
            v.description('MAC algorithm used for EAB signing'),
          ),
        ),
        eab_mac_key: v.optional(
          v.pipe(v.string(), v.description('Path where the EAB MAC key is stored')),
        ),
        keytype: v.optional(
          v.pipe(v.picklist(['RSA', 'ECDSA']), v.description('Type of key to generate')),
        ),
        map: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The map which will be used to store the ACME token (key) and thumbprint',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        profile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Request a specific certificate profile from the CA by including a 'profile'\nfield in the newOrder request (draft-ietf-acme-profiles). Profile names\nare CA-specific short identifiers (e.g. 'classic', 'shortlived').\n",
            ),
          ),
        ),
        reuse_key: v.optional(
          v.pipe(
            v.picklist(['enabled', 'disabled']),
            v.description('Try to reuse the private key instead of generating a new one.'),
          ),
        ),
      }),
    )
    .output(AcmeProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationAcmeName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackends: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(BackendsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackends: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: BackendSchema,
      }),
    )
    .output(BackendSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(BackendSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: BackendSchema,
      }),
    )
    .output(BackendSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameAcls: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        acl_name: v.optional(v.string()),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(AclsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameAcls: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: AclsSchema,
      }),
    )
    .output(AclsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameAclsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(AclSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameAclsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        criterion: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        value: v.optional(v.string()),
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameAclsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        criterion: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        value: v.optional(v.string()),
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameAclsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterConfigs: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(FilterConfigsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterConfigs: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: FilterConfigsSchema,
      }),
    )
    .output(FilterConfigsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(FilterConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        class: v.picklist([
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
        default_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        default_period: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
            ),
          ),
        ),
        enabled: v.optional(v.boolean()),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9._-]+$/)),
            v.description(
              'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
            ),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        lua_args: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        min_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        spoe_config: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        table: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
            ),
          ),
        ),
        trace_hexdump: v.optional(v.boolean()),
        trace_max_fwd: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        trace_quiet: v.optional(v.boolean()),
        trace_rnd_forwarding: v.optional(v.boolean()),
        trace_rnd_parsing: v.optional(v.boolean()),
      }),
    )
    .output(FilterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        class: v.picklist([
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
        default_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        default_period: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
            ),
          ),
        ),
        enabled: v.optional(v.boolean()),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9._-]+$/)),
            v.description(
              'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
            ),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        lua_args: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        min_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        spoe_config: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        table: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
            ),
          ),
        ),
        trace_hexdump: v.optional(v.boolean()),
        trace_max_fwd: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        trace_quiet: v.optional(v.boolean()),
        trace_rnd_forwarding: v.optional(v.boolean()),
        trace_rnd_parsing: v.optional(v.boolean()),
      }),
    )
    .output(FilterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(FilterRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: FilterRulesSchema,
      }),
    )
    .output(FilterRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(FilterRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        filters: v.pipe(v.array(FilterSelectorSchema), v.minLength(1)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        type: v.picklist(['enable', 'disable']),
      }),
    )
    .output(FilterRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        filters: v.pipe(v.array(FilterSelectorSchema), v.minLength(1)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        type: v.picklist(['enable', 'disable']),
      }),
    )
    .output(FilterRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterSequences: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(FilterSequencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterSequences: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: FilterSequencesSchema,
      }),
    )
    .output(FilterSequencesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(FilterSequenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        rules: v.pipe(v.array(FilterSequenceRuleSchema), v.minLength(1)),
        side: v.picklist(['global', 'request', 'response']),
      }),
    )
    .output(FilterSequenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        rules: v.pipe(v.array(FilterSequenceRuleSchema), v.minLength(1)),
        side: v.picklist(['global', 'request', 'response']),
      }),
    )
    .output(FilterSequenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilters: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(FiltersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilters: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: FiltersSchema,
      }),
    )
    .output(FiltersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFiltersIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(FilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFiltersIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        app_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[^\s]+$/)),
            v.description('Name of the fcgi-app section this filter will use.'),
          ),
        ),
        bandwidth_limit_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[^\s]+$/)),
            v.description(
              "Filter name that will be used by 'set-bandwidth-limit' actions to reference a specific bandwidth limitation filter",
            ),
          ),
        ),
        cache_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        default_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        default_period: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
            ),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        lua_args: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Optional arguments passed to the Lua filter constructor.'),
          ),
        ),
        lua_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[^\s]+$/)),
            v.description(
              "Name of the Lua filter as registered by core.register_filter(), used in the 'filter lua.<name>' directive.",
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        min_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        spoe_config: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        table: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
            ),
          ),
        ),
        trace_hexdump: v.optional(v.boolean()),
        trace_max_fwd: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        trace_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        trace_quiet: v.optional(v.boolean()),
        trace_rnd_forwarding: v.optional(v.boolean()),
        trace_rnd_parsing: v.optional(v.boolean()),
        type: v.picklist([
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
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameFiltersIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        app_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[^\s]+$/)),
            v.description('Name of the fcgi-app section this filter will use.'),
          ),
        ),
        bandwidth_limit_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[^\s]+$/)),
            v.description(
              "Filter name that will be used by 'set-bandwidth-limit' actions to reference a specific bandwidth limitation filter",
            ),
          ),
        ),
        cache_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        default_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        default_period: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
            ),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        lua_args: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Optional arguments passed to the Lua filter constructor.'),
          ),
        ),
        lua_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[^\s]+$/)),
            v.description(
              "Name of the Lua filter as registered by core.register_filter(), used in the 'filter lua.<name>' directive.",
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        min_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        spoe_config: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        table: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
            ),
          ),
        ),
        trace_hexdump: v.optional(v.boolean()),
        trace_max_fwd: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        trace_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        trace_quiet: v.optional(v.boolean()),
        trace_rnd_forwarding: v.optional(v.boolean()),
        trace_rnd_parsing: v.optional(v.boolean()),
        type: v.picklist([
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
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameFiltersIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpAfterResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: HttpAfterResponseRulesSchema,
      }),
    )
    .output(HttpAfterResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        acl_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        capture_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        capture_len: v.optional(v.pipe(v.number(), v.integer())),
        capture_sample: v.optional(
          v.pipe(v.string(), v.regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        hdr_expr: v.optional(v.string()),
        hdr_format: v.optional(v.string()),
        hdr_match: v.optional(v.string()),
        hdr_method: v.optional(v.string()),
        hdr_name: v.optional(v.string()),
        hdr_prefix: v.optional(v.string()),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        map_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_valuefmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        sc_expr: v.optional(v.string()),
        sc_id: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.pipe(v.number(), v.integer())),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        status: v.optional(v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(999))),
        status_reason: v.optional(v.string()),
        strict_mode: v.optional(v.picklist(['on', 'off'])),
        type: v.picklist([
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
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        acl_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        capture_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        capture_len: v.optional(v.pipe(v.number(), v.integer())),
        capture_sample: v.optional(
          v.pipe(v.string(), v.regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        hdr_expr: v.optional(v.string()),
        hdr_format: v.optional(v.string()),
        hdr_match: v.optional(v.string()),
        hdr_method: v.optional(v.string()),
        hdr_name: v.optional(v.string()),
        hdr_prefix: v.optional(v.string()),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        map_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_valuefmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        sc_expr: v.optional(v.string()),
        sc_id: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.pipe(v.number(), v.integer())),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        status: v.optional(v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(999))),
        status_reason: v.optional(v.string()),
        strict_mode: v.optional(v.picklist(['on', 'off'])),
        type: v.picklist([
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
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpChecks: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpChecks: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: HttpChecksSchema,
      }),
    )
    .output(HttpChecksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        addr: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        alpn: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        body: v.optional(v.string()),
        body_log_format: v.optional(v.string()),
        check_comment: v.optional(v.string()),
        default: v.optional(v.boolean()),
        error_status: v.optional(v.picklist(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON'])),
        exclamation_mark: v.optional(v.boolean()),
        headers: v.optional(v.array(ReturnHeaderSchema)),
        linger: v.optional(v.boolean()),
        match: v.optional(v.picklist(['status', 'rstatus', 'hdr', 'fhdr', 'string', 'rstring'])),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        method: v.optional(
          v.picklist([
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
        min_recv: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        ok_status: v.optional(v.picklist(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
        on_error: v.optional(v.string()),
        on_success: v.optional(v.string()),
        pattern: v.optional(v.string()),
        port: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
        port_string: v.optional(v.string()),
        proto: v.optional(v.string()),
        send_proxy: v.optional(v.boolean()),
        sni: v.optional(v.string()),
        ssl: v.optional(v.boolean()),
        'status-code': v.optional(v.string()),
        tout_status: v.optional(v.picklist(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
        type: v.picklist([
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
        uri: v.optional(v.string()),
        uri_log_format: v.optional(v.string()),
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        via_socks4: v.optional(v.boolean()),
      }),
    )
    .output(HttpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        addr: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        alpn: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        body: v.optional(v.string()),
        body_log_format: v.optional(v.string()),
        check_comment: v.optional(v.string()),
        default: v.optional(v.boolean()),
        error_status: v.optional(v.picklist(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON'])),
        exclamation_mark: v.optional(v.boolean()),
        headers: v.optional(v.array(ReturnHeaderSchema)),
        linger: v.optional(v.boolean()),
        match: v.optional(v.picklist(['status', 'rstatus', 'hdr', 'fhdr', 'string', 'rstring'])),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        method: v.optional(
          v.picklist([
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
        min_recv: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        ok_status: v.optional(v.picklist(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
        on_error: v.optional(v.string()),
        on_success: v.optional(v.string()),
        pattern: v.optional(v.string()),
        port: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
        port_string: v.optional(v.string()),
        proto: v.optional(v.string()),
        send_proxy: v.optional(v.boolean()),
        sni: v.optional(v.string()),
        ssl: v.optional(v.boolean()),
        'status-code': v.optional(v.string()),
        tout_status: v.optional(v.picklist(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
        type: v.picklist([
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
        uri: v.optional(v.string()),
        uri_log_format: v.optional(v.string()),
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        via_socks4: v.optional(v.boolean()),
      }),
    )
    .output(HttpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpErrorRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpErrorRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpErrorRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: HttpErrorRulesSchema,
      }),
    )
    .output(HttpErrorRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpErrorRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        return_content: v.optional(v.string()),
        return_content_format: v.optional(
          v.picklist([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ]),
        ),
        return_content_type: v.optional(v.nullable(v.string())),
        return_hdrs: v.optional(v.array(ReturnHeaderSchema)),
        status: v.union([
          v.literal(200),
          v.literal(400),
          v.literal(401),
          v.literal(403),
          v.literal(404),
          v.literal(405),
          v.literal(407),
          v.literal(408),
          v.literal(410),
          v.literal(413),
          v.literal(425),
          v.literal(429),
          v.literal(500),
          v.literal(501),
          v.literal(502),
          v.literal(503),
          v.literal(504),
        ]),
        type: v.literal('status'),
      }),
    )
    .output(HttpErrorRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        return_content: v.optional(v.string()),
        return_content_format: v.optional(
          v.picklist([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ]),
        ),
        return_content_type: v.optional(v.nullable(v.string())),
        return_hdrs: v.optional(v.array(ReturnHeaderSchema)),
        status: v.union([
          v.literal(200),
          v.literal(400),
          v.literal(401),
          v.literal(403),
          v.literal(404),
          v.literal(405),
          v.literal(407),
          v.literal(408),
          v.literal(410),
          v.literal(413),
          v.literal(425),
          v.literal(429),
          v.literal(500),
          v.literal(501),
          v.literal(502),
          v.literal(503),
          v.literal(504),
        ]),
        type: v.literal('status'),
      }),
    )
    .output(HttpErrorRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpRequestRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpRequestRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpRequestRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: HttpRequestRulesSchema,
      }),
    )
    .output(HttpRequestRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpRequestRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        acl_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        auth_realm: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        bandwidth_limit_limit: v.optional(v.string()),
        bandwidth_limit_name: v.optional(v.string()),
        bandwidth_limit_period: v.optional(v.string()),
        cache_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        capture_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        capture_len: v.optional(v.pipe(v.number(), v.integer())),
        capture_sample: v.optional(
          v.pipe(v.string(), v.regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        deny_status: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        expr: v.optional(v.string()),
        hdr_expr: v.optional(v.string()),
        hdr_format: v.optional(v.string()),
        hdr_match: v.optional(v.string()),
        hdr_method: v.optional(v.string()),
        hdr_name: v.optional(v.string()),
        hdr_prefix: v.optional(v.string()),
        hint_format: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        hint_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        lua_params: v.optional(v.string()),
        map_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_valuefmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        method_fmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        nice_value: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024)),
        ),
        no_early_hints: v.optional(v.boolean()),
        normalizer: v.optional(
          v.picklist([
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
        normalizer_full: v.optional(v.boolean()),
        normalizer_strict: v.optional(v.boolean()),
        path_fmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        path_match: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        protocol: v.optional(v.picklist(['ipv4', 'ipv6'])),
        'query-fmt': v.optional(v.string()),
        redir_code: v.optional(
          v.nullable(
            v.union([
              v.literal(301),
              v.literal(302),
              v.literal(303),
              v.literal(307),
              v.literal(308),
            ]),
          ),
        ),
        redir_option: v.optional(v.string()),
        redir_type: v.optional(v.picklist(['location', 'prefix', 'scheme'])),
        redir_value: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        resolvers: v.optional(v.string()),
        return_content: v.optional(v.string()),
        return_content_format: v.optional(
          v.picklist([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ]),
        ),
        return_content_type: v.optional(v.nullable(v.string())),
        return_hdrs: v.optional(v.array(ReturnHeaderSchema)),
        return_status_code: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
        sc_expr: v.optional(v.string()),
        sc_id: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.pipe(v.number(), v.integer())),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        service_name: v.optional(v.string()),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_group: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        strict_mode: v.optional(v.picklist(['on', 'off'])),
        timeout: v.optional(v.string()),
        timeout_type: v.optional(
          v.picklist(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
        ),
        tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        track_sc_key: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        track_sc_stick_counter: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        track_sc_table: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        type: v.picklist([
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
        'uri-fmt': v.optional(v.string()),
        'uri-match': v.optional(v.string()),
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        wait_at_least: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        wait_time: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
      }),
    )
    .output(HttpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        acl_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        auth_realm: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        bandwidth_limit_limit: v.optional(v.string()),
        bandwidth_limit_name: v.optional(v.string()),
        bandwidth_limit_period: v.optional(v.string()),
        cache_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        capture_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        capture_len: v.optional(v.pipe(v.number(), v.integer())),
        capture_sample: v.optional(
          v.pipe(v.string(), v.regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        deny_status: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        expr: v.optional(v.string()),
        hdr_expr: v.optional(v.string()),
        hdr_format: v.optional(v.string()),
        hdr_match: v.optional(v.string()),
        hdr_method: v.optional(v.string()),
        hdr_name: v.optional(v.string()),
        hdr_prefix: v.optional(v.string()),
        hint_format: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        hint_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        lua_params: v.optional(v.string()),
        map_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_valuefmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        method_fmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        nice_value: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024)),
        ),
        no_early_hints: v.optional(v.boolean()),
        normalizer: v.optional(
          v.picklist([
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
        normalizer_full: v.optional(v.boolean()),
        normalizer_strict: v.optional(v.boolean()),
        path_fmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        path_match: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        protocol: v.optional(v.picklist(['ipv4', 'ipv6'])),
        'query-fmt': v.optional(v.string()),
        redir_code: v.optional(
          v.nullable(
            v.union([
              v.literal(301),
              v.literal(302),
              v.literal(303),
              v.literal(307),
              v.literal(308),
            ]),
          ),
        ),
        redir_option: v.optional(v.string()),
        redir_type: v.optional(v.picklist(['location', 'prefix', 'scheme'])),
        redir_value: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        resolvers: v.optional(v.string()),
        return_content: v.optional(v.string()),
        return_content_format: v.optional(
          v.picklist([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ]),
        ),
        return_content_type: v.optional(v.nullable(v.string())),
        return_hdrs: v.optional(v.array(ReturnHeaderSchema)),
        return_status_code: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
        sc_expr: v.optional(v.string()),
        sc_id: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.pipe(v.number(), v.integer())),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        service_name: v.optional(v.string()),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_group: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        strict_mode: v.optional(v.picklist(['on', 'off'])),
        timeout: v.optional(v.string()),
        timeout_type: v.optional(
          v.picklist(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
        ),
        tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        track_sc_key: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        track_sc_stick_counter: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        track_sc_table: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        type: v.picklist([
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
        'uri-fmt': v.optional(v.string()),
        'uri-match': v.optional(v.string()),
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        wait_at_least: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        wait_time: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
      }),
    )
    .output(HttpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpResponseRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpResponseRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: HttpResponseRulesSchema,
      }),
    )
    .output(HttpResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        acl_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        bandwidth_limit_limit: v.optional(v.string()),
        bandwidth_limit_name: v.optional(v.string()),
        bandwidth_limit_period: v.optional(v.string()),
        cache_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        capture_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        capture_sample: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        deny_status: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        expr: v.optional(v.string()),
        hdr_expr: v.optional(v.string()),
        hdr_format: v.optional(v.string()),
        hdr_match: v.optional(v.string()),
        hdr_method: v.optional(v.string()),
        hdr_name: v.optional(v.string()),
        hdr_prefix: v.optional(v.string()),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        lua_params: v.optional(v.string()),
        map_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_valuefmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        nice_value: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024)),
        ),
        redir_code: v.optional(
          v.nullable(
            v.union([
              v.literal(301),
              v.literal(302),
              v.literal(303),
              v.literal(307),
              v.literal(308),
            ]),
          ),
        ),
        redir_option: v.optional(v.string()),
        redir_type: v.optional(v.picklist(['location', 'prefix', 'scheme'])),
        redir_value: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        return_content: v.optional(v.string()),
        return_content_format: v.optional(
          v.picklist([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ]),
        ),
        return_content_type: v.optional(v.nullable(v.string())),
        return_hdrs: v.optional(v.array(ReturnHeaderSchema)),
        return_status_code: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
        sc_expr: v.optional(v.string()),
        sc_id: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.pipe(v.number(), v.integer())),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_group: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        status: v.optional(v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(999))),
        status_reason: v.optional(v.string()),
        strict_mode: v.optional(v.picklist(['on', 'off'])),
        timeout: v.optional(v.string()),
        timeout_type: v.optional(
          v.picklist(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
        ),
        tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        track_sc_key: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        track_sc_stick_counter: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        track_sc_table: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        type: v.picklist([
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
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        wait_at_least: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        wait_time: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
      }),
    )
    .output(HttpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        acl_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        bandwidth_limit_limit: v.optional(v.string()),
        bandwidth_limit_name: v.optional(v.string()),
        bandwidth_limit_period: v.optional(v.string()),
        cache_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        capture_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        capture_sample: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        deny_status: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        expr: v.optional(v.string()),
        hdr_expr: v.optional(v.string()),
        hdr_format: v.optional(v.string()),
        hdr_match: v.optional(v.string()),
        hdr_method: v.optional(v.string()),
        hdr_name: v.optional(v.string()),
        hdr_prefix: v.optional(v.string()),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        lua_params: v.optional(v.string()),
        map_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_valuefmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        nice_value: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024)),
        ),
        redir_code: v.optional(
          v.nullable(
            v.union([
              v.literal(301),
              v.literal(302),
              v.literal(303),
              v.literal(307),
              v.literal(308),
            ]),
          ),
        ),
        redir_option: v.optional(v.string()),
        redir_type: v.optional(v.picklist(['location', 'prefix', 'scheme'])),
        redir_value: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        return_content: v.optional(v.string()),
        return_content_format: v.optional(
          v.picklist([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ]),
        ),
        return_content_type: v.optional(v.nullable(v.string())),
        return_hdrs: v.optional(v.array(ReturnHeaderSchema)),
        return_status_code: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
        sc_expr: v.optional(v.string()),
        sc_id: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.pipe(v.number(), v.integer())),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_group: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        status: v.optional(v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(999))),
        status_reason: v.optional(v.string()),
        strict_mode: v.optional(v.picklist(['on', 'off'])),
        timeout: v.optional(v.string()),
        timeout_type: v.optional(
          v.picklist(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
        ),
        tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        track_sc_key: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        track_sc_stick_counter: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        track_sc_table: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        type: v.picklist([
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
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        wait_at_least: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        wait_time: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
      }),
    )
    .output(HttpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameLogTargets: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(LogTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameLogTargets: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: LogTargetsSchema,
      }),
    )
    .output(LogTargetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(LogTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        address: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        facility: v.optional(
          v.picklist([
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
        format: v.optional(
          v.picklist(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw']),
        ),
        global: v.optional(v.boolean()),
        length: v.optional(v.pipe(v.number(), v.integer())),
        level: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        minlevel: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        nolog: v.optional(v.boolean()),
        profile: v.optional(v.string()),
        sample_range: v.optional(v.string()),
        sample_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        address: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        facility: v.optional(
          v.picklist([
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
        format: v.optional(
          v.picklist(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw']),
        ),
        global: v.optional(v.boolean()),
        length: v.optional(v.pipe(v.number(), v.integer())),
        level: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        minlevel: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        nolog: v.optional(v.boolean()),
        profile: v.optional(v.string()),
        sample_range: v.optional(v.string()),
        sample_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServerSwitchingRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(ServerSwitchingRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameServerSwitchingRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: ServerSwitchingRulesSchema,
      }),
    )
    .output(ServerSwitchingRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(ServerSwitchingRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        target_server: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      }),
    )
    .output(ServerSwitchingRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        target_server: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      }),
    )
    .output(ServerSwitchingRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServerTemplates: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(ServerTemplatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameServerTemplates: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: ServerTemplateSchema,
      }),
    )
    .output(ServerTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefix: t.procedure
    .input(
      v.object({
        prefix: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(ServerTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefix: t.procedure
    .input(
      v.object({
        prefix: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: ServerTemplateSchema,
      }),
    )
    .output(ServerTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefix: t.procedure
    .input(
      v.object({
        prefix: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServers: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(ServersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameServers: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: ServerSchema,
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServersName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(ServerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameServersName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: ServerSchema,
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameServersName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameStickRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(StickRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameStickRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: StickRulesSchema,
      }),
    )
    .output(StickRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameStickRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(StickRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameStickRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        pattern: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        table: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        type: v.picklist(['match', 'on', 'store-request', 'store-response']),
      }),
    )
    .output(StickRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameStickRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        pattern: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        table: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        type: v.picklist(['match', 'on', 'store-request', 'store-response']),
      }),
    )
    .output(StickRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameStickRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpChecks: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(TcpChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpChecks: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: TcpChecksSchema,
      }),
    )
    .output(TcpChecksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(TcpCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        action: v.picklist([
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
        addr: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        alpn: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        check_comment: v.optional(v.string()),
        data: v.optional(v.string()),
        default: v.optional(v.boolean()),
        error_status: v.optional(v.picklist(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON'])),
        exclamation_mark: v.optional(v.boolean()),
        fmt: v.optional(v.string()),
        hex_fmt: v.optional(v.string()),
        hex_string: v.optional(v.string()),
        linger: v.optional(v.boolean()),
        match: v.optional(
          v.picklist(['string', 'rstring', 'string-lf', 'binary', 'rbinary', 'binary-lf']),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        min_recv: v.optional(v.pipe(v.number(), v.integer())),
        ok_status: v.optional(v.picklist(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
        on_error: v.optional(v.string()),
        on_success: v.optional(v.string()),
        pattern: v.optional(v.string()),
        port: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
        port_string: v.optional(v.string()),
        proto: v.optional(v.string()),
        send_proxy: v.optional(v.boolean()),
        sni: v.optional(v.string()),
        ssl: v.optional(v.boolean()),
        'status-code': v.optional(v.string()),
        tout_status: v.optional(v.picklist(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
        var_expr: v.optional(v.string()),
        var_fmt: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        via_socks4: v.optional(v.boolean()),
      }),
    )
    .output(TcpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        action: v.picklist([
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
        addr: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        alpn: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        check_comment: v.optional(v.string()),
        data: v.optional(v.string()),
        default: v.optional(v.boolean()),
        error_status: v.optional(v.picklist(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON'])),
        exclamation_mark: v.optional(v.boolean()),
        fmt: v.optional(v.string()),
        hex_fmt: v.optional(v.string()),
        hex_string: v.optional(v.string()),
        linger: v.optional(v.boolean()),
        match: v.optional(
          v.picklist(['string', 'rstring', 'string-lf', 'binary', 'rbinary', 'binary-lf']),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        min_recv: v.optional(v.pipe(v.number(), v.integer())),
        ok_status: v.optional(v.picklist(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
        on_error: v.optional(v.string()),
        on_success: v.optional(v.string()),
        pattern: v.optional(v.string()),
        port: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
        port_string: v.optional(v.string()),
        proto: v.optional(v.string()),
        send_proxy: v.optional(v.boolean()),
        sni: v.optional(v.string()),
        ssl: v.optional(v.boolean()),
        'status-code': v.optional(v.string()),
        tout_status: v.optional(v.picklist(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
        var_expr: v.optional(v.string()),
        var_fmt: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        via_socks4: v.optional(v.boolean()),
      }),
    )
    .output(TcpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpRequestRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(TcpRequestRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpRequestRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: TcpRequestRulesSchema,
      }),
    )
    .output(TcpRequestRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(TcpRequestRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        action: v.optional(
          v.picklist([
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
        bandwidth_limit_limit: v.optional(v.string()),
        bandwidth_limit_name: v.optional(v.string()),
        bandwidth_limit_period: v.optional(v.string()),
        capture_len: v.optional(v.pipe(v.number(), v.integer())),
        capture_sample: v.optional(
          v.pipe(v.string(), v.regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        expr: v.optional(v.string()),
        gpt_value: v.optional(v.string()),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        lua_params: v.optional(v.string()),
        mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        nice_value: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024)),
        ),
        resolve_protocol: v.optional(v.picklist(['ipv4', 'ipv6'])),
        resolve_resolvers: v.optional(v.string()),
        resolve_var: v.optional(v.string()),
        rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.string()),
        sc_inc_id: v.optional(v.string()),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        server_name: v.optional(v.string()),
        service_name: v.optional(v.string()),
        spoe_engine_name: v.optional(v.string()),
        spoe_group_name: v.optional(v.string()),
        switch_mode_proto: v.optional(v.string()),
        timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        track_key: v.optional(v.string()),
        track_stick_counter: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        track_table: v.optional(v.string()),
        type: v.picklist(['connection', 'content', 'inspect-delay', 'session']),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
      }),
    )
    .output(TcpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        action: v.optional(
          v.picklist([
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
        bandwidth_limit_limit: v.optional(v.string()),
        bandwidth_limit_name: v.optional(v.string()),
        bandwidth_limit_period: v.optional(v.string()),
        capture_len: v.optional(v.pipe(v.number(), v.integer())),
        capture_sample: v.optional(
          v.pipe(v.string(), v.regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        expr: v.optional(v.string()),
        gpt_value: v.optional(v.string()),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        lua_params: v.optional(v.string()),
        mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        nice_value: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024)),
        ),
        resolve_protocol: v.optional(v.picklist(['ipv4', 'ipv6'])),
        resolve_resolvers: v.optional(v.string()),
        resolve_var: v.optional(v.string()),
        rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.string()),
        sc_inc_id: v.optional(v.string()),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        server_name: v.optional(v.string()),
        service_name: v.optional(v.string()),
        spoe_engine_name: v.optional(v.string()),
        spoe_group_name: v.optional(v.string()),
        switch_mode_proto: v.optional(v.string()),
        timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        track_key: v.optional(v.string()),
        track_stick_counter: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        track_table: v.optional(v.string()),
        type: v.picklist(['connection', 'content', 'inspect-delay', 'session']),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
      }),
    )
    .output(TcpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpResponseRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(TcpResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpResponseRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: TcpResponseRulesSchema,
      }),
    )
    .output(TcpResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(TcpResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        action: v.optional(
          v.picklist([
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
        bandwidth_limit_limit: v.optional(v.string()),
        bandwidth_limit_name: v.optional(v.string()),
        bandwidth_limit_period: v.optional(v.string()),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        expr: v.optional(v.string()),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        lua_params: v.optional(v.string()),
        mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        nice_value: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024)),
        ),
        rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
        sc_expr: v.optional(v.string()),
        sc_id: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.pipe(v.number(), v.integer())),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_group: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        type: v.picklist(['content', 'inspect-delay']),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
      }),
    )
    .output(TcpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        action: v.optional(
          v.picklist([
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
        bandwidth_limit_limit: v.optional(v.string()),
        bandwidth_limit_name: v.optional(v.string()),
        bandwidth_limit_period: v.optional(v.string()),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        expr: v.optional(v.string()),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        lua_params: v.optional(v.string()),
        mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        nice_value: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024)),
        ),
        rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
        sc_expr: v.optional(v.string()),
        sc_id: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.pipe(v.number(), v.integer())),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_group: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        type: v.picklist(['content', 'inspect-delay']),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
      }),
    )
    .output(TcpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCaches: t.procedure
    .input(v.partial(v.object({ transaction_id: v.string() })))
    .output(CachesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationCaches: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        early_hints: v.optional(
          v.nullable(
            v.object({
              mode: v.picklist(['on', 'off', 'only']),
              ratio: v.optional(
                v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99))),
              ),
            }),
          ),
        ),
        max_age: v.optional(v.pipe(v.number(), v.integer())),
        max_object_size: v.optional(v.pipe(v.number(), v.integer())),
        max_secondary_entries: v.optional(v.pipe(v.number(), v.integer())),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
        process_vary: v.optional(v.nullable(v.boolean())),
        total_max_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4095)),
        ),
      }),
    )
    .output(CacheSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCachesName: t.procedure
    .input(v.object({ name: v.string(), transaction_id: v.optional(v.string()) }))
    .output(CacheSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationCachesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        early_hints: v.optional(
          v.nullable(
            v.object({
              mode: v.picklist(['on', 'off', 'only']),
              ratio: v.optional(
                v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99))),
              ),
            }),
          ),
        ),
        max_age: v.optional(v.pipe(v.number(), v.integer())),
        max_object_size: v.optional(v.pipe(v.number(), v.integer())),
        max_secondary_entries: v.optional(v.pipe(v.number(), v.integer())),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        process_vary: v.optional(v.nullable(v.boolean())),
        total_max_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4095)),
        ),
      }),
    )
    .output(CacheSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationCachesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCrtStores: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(CrtStoresSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationCrtStores: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: CrtStoreSchema,
      }),
    )
    .output(CrtStoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoads: t.procedure
    .input(v.object({ crt_store: v.string(), transaction_id: v.optional(v.string()) }))
    .output(CrtLoadsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoads: t.procedure
    .input(
      v.object({
        crt_store: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acme: v.optional(v.pipe(v.string(), v.description('ACME section name to use'))),
        alias: v.optional(v.pipe(v.string(), v.description('Certificate alias'))),
        bits: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Number of bits used with generate-dummy and the RSA key type (default 2048)',
            ),
          ),
        ),
        certificate: v.pipe(v.string(), v.description('Certificate filename')),
        curves: v.optional(
          v.pipe(
            v.string(),
            v.description('Curves used with generate-dummy and the ECDSA key type (default P-384)'),
          ),
        ),
        domains: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of domains used to generate the certificate with ACME'),
          ),
        ),
        generate_dummy: v.optional(
          v.pipe(
            v.picklist(['enabled', 'disabled']),
            v.description(
              'Generate a private key and self-signed certificate at configuration parsing time (default disabled)',
            ),
          ),
        ),
        ips: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of IP addresses included as IP SANs in the ACME certificate'),
          ),
        ),
        issuer: v.optional(v.pipe(v.string(), v.description('OCSP issuer filename'))),
        jwt: v.optional(
          v.pipe(
            v.picklist(['enabled', 'disabled']),
            v.description(
              'Allow this certificate to be used for JWT validation or decryption (default disabled)',
            ),
          ),
        ),
        key: v.optional(v.pipe(v.string(), v.description('Private key filename'))),
        keytype: v.optional(
          v.pipe(
            v.picklist(['RSA', 'ECDSA']),
            v.description('Private key type used with generate-dummy (default RSA)'),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        ocsp: v.optional(v.pipe(v.string(), v.description('OCSP response filename'))),
        ocsp_update: v.optional(
          v.pipe(
            v.picklist(['enabled', 'disabled']),
            v.description('Automatic OCSP response update'),
          ),
        ),
        sctl: v.optional(
          v.pipe(v.string(), v.description('Signed Certificate Timestamp List filename')),
        ),
      }),
    )
    .output(CrtLoadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificate: t.procedure
    .input(
      v.object({
        crt_store: v.string(),
        certificate: v.string(),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(CrtLoadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificate: t.procedure
    .input(
      v.object({
        crt_store: v.string(),
        certificate: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acme: v.optional(v.pipe(v.string(), v.description('ACME section name to use'))),
        alias: v.optional(v.pipe(v.string(), v.description('Certificate alias'))),
        bits: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Number of bits used with generate-dummy and the RSA key type (default 2048)',
            ),
          ),
        ),
        curves: v.optional(
          v.pipe(
            v.string(),
            v.description('Curves used with generate-dummy and the ECDSA key type (default P-384)'),
          ),
        ),
        domains: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of domains used to generate the certificate with ACME'),
          ),
        ),
        generate_dummy: v.optional(
          v.pipe(
            v.picklist(['enabled', 'disabled']),
            v.description(
              'Generate a private key and self-signed certificate at configuration parsing time (default disabled)',
            ),
          ),
        ),
        ips: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of IP addresses included as IP SANs in the ACME certificate'),
          ),
        ),
        issuer: v.optional(v.pipe(v.string(), v.description('OCSP issuer filename'))),
        jwt: v.optional(
          v.pipe(
            v.picklist(['enabled', 'disabled']),
            v.description(
              'Allow this certificate to be used for JWT validation or decryption (default disabled)',
            ),
          ),
        ),
        key: v.optional(v.pipe(v.string(), v.description('Private key filename'))),
        keytype: v.optional(
          v.pipe(
            v.picklist(['RSA', 'ECDSA']),
            v.description('Private key type used with generate-dummy (default RSA)'),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        ocsp: v.optional(v.pipe(v.string(), v.description('OCSP response filename'))),
        ocsp_update: v.optional(
          v.pipe(
            v.picklist(['enabled', 'disabled']),
            v.description('Automatic OCSP response update'),
          ),
        ),
        sctl: v.optional(
          v.pipe(v.string(), v.description('Signed Certificate Timestamp List filename')),
        ),
      }),
    )
    .output(CrtLoadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificate: t.procedure
    .input(
      v.object({
        crt_store: v.string(),
        certificate: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCrtStoresName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(CrtStoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationCrtStoresName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: CrtStoreSchema,
      }),
    )
    .output(CrtStoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationCrtStoresName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaults: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(DefaultsSectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaults: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: DefaultsSchema,
      }),
    )
    .output(DefaultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaults: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: DefaultsSchema,
      }),
    )
    .output(DefaultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(DefaultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: DefaultsSchema,
      }),
    )
    .output(DefaultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameAcls: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        acl_name: v.optional(v.string()),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(AclsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameAcls: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: AclsSchema,
      }),
    )
    .output(AclsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameAclsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(AclSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameAclsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        criterion: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        value: v.optional(v.string()),
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameAclsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        criterion: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        value: v.optional(v.string()),
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameAclsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterConfigs: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(FilterConfigsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterConfigs: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: FilterConfigsSchema,
      }),
    )
    .output(FilterConfigsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(FilterConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        class: v.picklist([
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
        default_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        default_period: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
            ),
          ),
        ),
        enabled: v.optional(v.boolean()),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9._-]+$/)),
            v.description(
              'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
            ),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        lua_args: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        min_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        spoe_config: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        table: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
            ),
          ),
        ),
        trace_hexdump: v.optional(v.boolean()),
        trace_max_fwd: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        trace_quiet: v.optional(v.boolean()),
        trace_rnd_forwarding: v.optional(v.boolean()),
        trace_rnd_parsing: v.optional(v.boolean()),
      }),
    )
    .output(FilterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        class: v.picklist([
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
        default_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        default_period: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
            ),
          ),
        ),
        enabled: v.optional(v.boolean()),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9._-]+$/)),
            v.description(
              'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
            ),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        lua_args: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        min_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        spoe_config: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        table: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
            ),
          ),
        ),
        trace_hexdump: v.optional(v.boolean()),
        trace_max_fwd: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        trace_quiet: v.optional(v.boolean()),
        trace_rnd_forwarding: v.optional(v.boolean()),
        trace_rnd_parsing: v.optional(v.boolean()),
      }),
    )
    .output(FilterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(FilterRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: FilterRulesSchema,
      }),
    )
    .output(FilterRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(FilterRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        filters: v.pipe(v.array(FilterSelectorSchema), v.minLength(1)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        type: v.picklist(['enable', 'disable']),
      }),
    )
    .output(FilterRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        filters: v.pipe(v.array(FilterSelectorSchema), v.minLength(1)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        type: v.picklist(['enable', 'disable']),
      }),
    )
    .output(FilterRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterSequences: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(FilterSequencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterSequences: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: FilterSequencesSchema,
      }),
    )
    .output(FilterSequencesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(FilterSequenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        rules: v.pipe(v.array(FilterSequenceRuleSchema), v.minLength(1)),
        side: v.picklist(['global', 'request', 'response']),
      }),
    )
    .output(FilterSequenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        rules: v.pipe(v.array(FilterSequenceRuleSchema), v.minLength(1)),
        side: v.picklist(['global', 'request', 'response']),
      }),
    )
    .output(FilterSequenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpAfterResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: HttpAfterResponseRulesSchema,
      }),
    )
    .output(HttpAfterResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        acl_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        capture_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        capture_len: v.optional(v.pipe(v.number(), v.integer())),
        capture_sample: v.optional(
          v.pipe(v.string(), v.regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        hdr_expr: v.optional(v.string()),
        hdr_format: v.optional(v.string()),
        hdr_match: v.optional(v.string()),
        hdr_method: v.optional(v.string()),
        hdr_name: v.optional(v.string()),
        hdr_prefix: v.optional(v.string()),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        map_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_valuefmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        sc_expr: v.optional(v.string()),
        sc_id: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.pipe(v.number(), v.integer())),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        status: v.optional(v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(999))),
        status_reason: v.optional(v.string()),
        strict_mode: v.optional(v.picklist(['on', 'off'])),
        type: v.picklist([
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
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        acl_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        capture_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        capture_len: v.optional(v.pipe(v.number(), v.integer())),
        capture_sample: v.optional(
          v.pipe(v.string(), v.regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        hdr_expr: v.optional(v.string()),
        hdr_format: v.optional(v.string()),
        hdr_match: v.optional(v.string()),
        hdr_method: v.optional(v.string()),
        hdr_name: v.optional(v.string()),
        hdr_prefix: v.optional(v.string()),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        map_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_valuefmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        sc_expr: v.optional(v.string()),
        sc_id: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.pipe(v.number(), v.integer())),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        status: v.optional(v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(999))),
        status_reason: v.optional(v.string()),
        strict_mode: v.optional(v.picklist(['on', 'off'])),
        type: v.picklist([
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
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpChecks: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpChecks: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: HttpChecksSchema,
      }),
    )
    .output(HttpChecksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        addr: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        alpn: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        body: v.optional(v.string()),
        body_log_format: v.optional(v.string()),
        check_comment: v.optional(v.string()),
        default: v.optional(v.boolean()),
        error_status: v.optional(v.picklist(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON'])),
        exclamation_mark: v.optional(v.boolean()),
        headers: v.optional(v.array(ReturnHeaderSchema)),
        linger: v.optional(v.boolean()),
        match: v.optional(v.picklist(['status', 'rstatus', 'hdr', 'fhdr', 'string', 'rstring'])),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        method: v.optional(
          v.picklist([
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
        min_recv: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        ok_status: v.optional(v.picklist(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
        on_error: v.optional(v.string()),
        on_success: v.optional(v.string()),
        pattern: v.optional(v.string()),
        port: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
        port_string: v.optional(v.string()),
        proto: v.optional(v.string()),
        send_proxy: v.optional(v.boolean()),
        sni: v.optional(v.string()),
        ssl: v.optional(v.boolean()),
        'status-code': v.optional(v.string()),
        tout_status: v.optional(v.picklist(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
        type: v.picklist([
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
        uri: v.optional(v.string()),
        uri_log_format: v.optional(v.string()),
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        via_socks4: v.optional(v.boolean()),
      }),
    )
    .output(HttpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        addr: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        alpn: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        body: v.optional(v.string()),
        body_log_format: v.optional(v.string()),
        check_comment: v.optional(v.string()),
        default: v.optional(v.boolean()),
        error_status: v.optional(v.picklist(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON'])),
        exclamation_mark: v.optional(v.boolean()),
        headers: v.optional(v.array(ReturnHeaderSchema)),
        linger: v.optional(v.boolean()),
        match: v.optional(v.picklist(['status', 'rstatus', 'hdr', 'fhdr', 'string', 'rstring'])),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        method: v.optional(
          v.picklist([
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
        min_recv: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        ok_status: v.optional(v.picklist(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
        on_error: v.optional(v.string()),
        on_success: v.optional(v.string()),
        pattern: v.optional(v.string()),
        port: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
        port_string: v.optional(v.string()),
        proto: v.optional(v.string()),
        send_proxy: v.optional(v.boolean()),
        sni: v.optional(v.string()),
        ssl: v.optional(v.boolean()),
        'status-code': v.optional(v.string()),
        tout_status: v.optional(v.picklist(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
        type: v.picklist([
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
        uri: v.optional(v.string()),
        uri_log_format: v.optional(v.string()),
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        via_socks4: v.optional(v.boolean()),
      }),
    )
    .output(HttpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpErrorRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpErrorRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpErrorRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: HttpErrorRulesSchema,
      }),
    )
    .output(HttpErrorRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpErrorRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        return_content: v.optional(v.string()),
        return_content_format: v.optional(
          v.picklist([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ]),
        ),
        return_content_type: v.optional(v.nullable(v.string())),
        return_hdrs: v.optional(v.array(ReturnHeaderSchema)),
        status: v.union([
          v.literal(200),
          v.literal(400),
          v.literal(401),
          v.literal(403),
          v.literal(404),
          v.literal(405),
          v.literal(407),
          v.literal(408),
          v.literal(410),
          v.literal(413),
          v.literal(425),
          v.literal(429),
          v.literal(500),
          v.literal(501),
          v.literal(502),
          v.literal(503),
          v.literal(504),
        ]),
        type: v.literal('status'),
      }),
    )
    .output(HttpErrorRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        return_content: v.optional(v.string()),
        return_content_format: v.optional(
          v.picklist([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ]),
        ),
        return_content_type: v.optional(v.nullable(v.string())),
        return_hdrs: v.optional(v.array(ReturnHeaderSchema)),
        status: v.union([
          v.literal(200),
          v.literal(400),
          v.literal(401),
          v.literal(403),
          v.literal(404),
          v.literal(405),
          v.literal(407),
          v.literal(408),
          v.literal(410),
          v.literal(413),
          v.literal(425),
          v.literal(429),
          v.literal(500),
          v.literal(501),
          v.literal(502),
          v.literal(503),
          v.literal(504),
        ]),
        type: v.literal('status'),
      }),
    )
    .output(HttpErrorRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpRequestRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpRequestRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpRequestRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: HttpRequestRulesSchema,
      }),
    )
    .output(HttpRequestRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpRequestRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        acl_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        auth_realm: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        bandwidth_limit_limit: v.optional(v.string()),
        bandwidth_limit_name: v.optional(v.string()),
        bandwidth_limit_period: v.optional(v.string()),
        cache_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        capture_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        capture_len: v.optional(v.pipe(v.number(), v.integer())),
        capture_sample: v.optional(
          v.pipe(v.string(), v.regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        deny_status: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        expr: v.optional(v.string()),
        hdr_expr: v.optional(v.string()),
        hdr_format: v.optional(v.string()),
        hdr_match: v.optional(v.string()),
        hdr_method: v.optional(v.string()),
        hdr_name: v.optional(v.string()),
        hdr_prefix: v.optional(v.string()),
        hint_format: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        hint_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        lua_params: v.optional(v.string()),
        map_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_valuefmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        method_fmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        nice_value: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024)),
        ),
        no_early_hints: v.optional(v.boolean()),
        normalizer: v.optional(
          v.picklist([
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
        normalizer_full: v.optional(v.boolean()),
        normalizer_strict: v.optional(v.boolean()),
        path_fmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        path_match: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        protocol: v.optional(v.picklist(['ipv4', 'ipv6'])),
        'query-fmt': v.optional(v.string()),
        redir_code: v.optional(
          v.nullable(
            v.union([
              v.literal(301),
              v.literal(302),
              v.literal(303),
              v.literal(307),
              v.literal(308),
            ]),
          ),
        ),
        redir_option: v.optional(v.string()),
        redir_type: v.optional(v.picklist(['location', 'prefix', 'scheme'])),
        redir_value: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        resolvers: v.optional(v.string()),
        return_content: v.optional(v.string()),
        return_content_format: v.optional(
          v.picklist([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ]),
        ),
        return_content_type: v.optional(v.nullable(v.string())),
        return_hdrs: v.optional(v.array(ReturnHeaderSchema)),
        return_status_code: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
        sc_expr: v.optional(v.string()),
        sc_id: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.pipe(v.number(), v.integer())),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        service_name: v.optional(v.string()),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_group: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        strict_mode: v.optional(v.picklist(['on', 'off'])),
        timeout: v.optional(v.string()),
        timeout_type: v.optional(
          v.picklist(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
        ),
        tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        track_sc_key: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        track_sc_stick_counter: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        track_sc_table: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        type: v.picklist([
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
        'uri-fmt': v.optional(v.string()),
        'uri-match': v.optional(v.string()),
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        wait_at_least: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        wait_time: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
      }),
    )
    .output(HttpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        acl_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        auth_realm: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        bandwidth_limit_limit: v.optional(v.string()),
        bandwidth_limit_name: v.optional(v.string()),
        bandwidth_limit_period: v.optional(v.string()),
        cache_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        capture_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        capture_len: v.optional(v.pipe(v.number(), v.integer())),
        capture_sample: v.optional(
          v.pipe(v.string(), v.regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        deny_status: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        expr: v.optional(v.string()),
        hdr_expr: v.optional(v.string()),
        hdr_format: v.optional(v.string()),
        hdr_match: v.optional(v.string()),
        hdr_method: v.optional(v.string()),
        hdr_name: v.optional(v.string()),
        hdr_prefix: v.optional(v.string()),
        hint_format: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        hint_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        lua_params: v.optional(v.string()),
        map_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_valuefmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        method_fmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        nice_value: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024)),
        ),
        no_early_hints: v.optional(v.boolean()),
        normalizer: v.optional(
          v.picklist([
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
        normalizer_full: v.optional(v.boolean()),
        normalizer_strict: v.optional(v.boolean()),
        path_fmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        path_match: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        protocol: v.optional(v.picklist(['ipv4', 'ipv6'])),
        'query-fmt': v.optional(v.string()),
        redir_code: v.optional(
          v.nullable(
            v.union([
              v.literal(301),
              v.literal(302),
              v.literal(303),
              v.literal(307),
              v.literal(308),
            ]),
          ),
        ),
        redir_option: v.optional(v.string()),
        redir_type: v.optional(v.picklist(['location', 'prefix', 'scheme'])),
        redir_value: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        resolvers: v.optional(v.string()),
        return_content: v.optional(v.string()),
        return_content_format: v.optional(
          v.picklist([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ]),
        ),
        return_content_type: v.optional(v.nullable(v.string())),
        return_hdrs: v.optional(v.array(ReturnHeaderSchema)),
        return_status_code: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
        sc_expr: v.optional(v.string()),
        sc_id: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.pipe(v.number(), v.integer())),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        service_name: v.optional(v.string()),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_group: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        strict_mode: v.optional(v.picklist(['on', 'off'])),
        timeout: v.optional(v.string()),
        timeout_type: v.optional(
          v.picklist(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
        ),
        tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        track_sc_key: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        track_sc_stick_counter: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        track_sc_table: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        type: v.picklist([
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
        'uri-fmt': v.optional(v.string()),
        'uri-match': v.optional(v.string()),
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        wait_at_least: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        wait_time: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
      }),
    )
    .output(HttpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpResponseRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpResponseRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: HttpResponseRulesSchema,
      }),
    )
    .output(HttpResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        acl_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        bandwidth_limit_limit: v.optional(v.string()),
        bandwidth_limit_name: v.optional(v.string()),
        bandwidth_limit_period: v.optional(v.string()),
        cache_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        capture_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        capture_sample: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        deny_status: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        expr: v.optional(v.string()),
        hdr_expr: v.optional(v.string()),
        hdr_format: v.optional(v.string()),
        hdr_match: v.optional(v.string()),
        hdr_method: v.optional(v.string()),
        hdr_name: v.optional(v.string()),
        hdr_prefix: v.optional(v.string()),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        lua_params: v.optional(v.string()),
        map_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_valuefmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        nice_value: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024)),
        ),
        redir_code: v.optional(
          v.nullable(
            v.union([
              v.literal(301),
              v.literal(302),
              v.literal(303),
              v.literal(307),
              v.literal(308),
            ]),
          ),
        ),
        redir_option: v.optional(v.string()),
        redir_type: v.optional(v.picklist(['location', 'prefix', 'scheme'])),
        redir_value: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        return_content: v.optional(v.string()),
        return_content_format: v.optional(
          v.picklist([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ]),
        ),
        return_content_type: v.optional(v.nullable(v.string())),
        return_hdrs: v.optional(v.array(ReturnHeaderSchema)),
        return_status_code: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
        sc_expr: v.optional(v.string()),
        sc_id: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.pipe(v.number(), v.integer())),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_group: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        status: v.optional(v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(999))),
        status_reason: v.optional(v.string()),
        strict_mode: v.optional(v.picklist(['on', 'off'])),
        timeout: v.optional(v.string()),
        timeout_type: v.optional(
          v.picklist(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
        ),
        tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        track_sc_key: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        track_sc_stick_counter: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        track_sc_table: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        type: v.picklist([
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
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        wait_at_least: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        wait_time: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
      }),
    )
    .output(HttpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        acl_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        bandwidth_limit_limit: v.optional(v.string()),
        bandwidth_limit_name: v.optional(v.string()),
        bandwidth_limit_period: v.optional(v.string()),
        cache_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        capture_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        capture_sample: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        deny_status: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        expr: v.optional(v.string()),
        hdr_expr: v.optional(v.string()),
        hdr_format: v.optional(v.string()),
        hdr_match: v.optional(v.string()),
        hdr_method: v.optional(v.string()),
        hdr_name: v.optional(v.string()),
        hdr_prefix: v.optional(v.string()),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        lua_params: v.optional(v.string()),
        map_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_valuefmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        nice_value: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024)),
        ),
        redir_code: v.optional(
          v.nullable(
            v.union([
              v.literal(301),
              v.literal(302),
              v.literal(303),
              v.literal(307),
              v.literal(308),
            ]),
          ),
        ),
        redir_option: v.optional(v.string()),
        redir_type: v.optional(v.picklist(['location', 'prefix', 'scheme'])),
        redir_value: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        return_content: v.optional(v.string()),
        return_content_format: v.optional(
          v.picklist([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ]),
        ),
        return_content_type: v.optional(v.nullable(v.string())),
        return_hdrs: v.optional(v.array(ReturnHeaderSchema)),
        return_status_code: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
        sc_expr: v.optional(v.string()),
        sc_id: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.pipe(v.number(), v.integer())),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_group: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        status: v.optional(v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(999))),
        status_reason: v.optional(v.string()),
        strict_mode: v.optional(v.picklist(['on', 'off'])),
        timeout: v.optional(v.string()),
        timeout_type: v.optional(
          v.picklist(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
        ),
        tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        track_sc_key: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        track_sc_stick_counter: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        track_sc_table: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        type: v.picklist([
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
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        wait_at_least: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        wait_time: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
      }),
    )
    .output(HttpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameLogTargets: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(LogTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameLogTargets: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: LogTargetsSchema,
      }),
    )
    .output(LogTargetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(LogTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        address: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        facility: v.optional(
          v.picklist([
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
        format: v.optional(
          v.picklist(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw']),
        ),
        global: v.optional(v.boolean()),
        length: v.optional(v.pipe(v.number(), v.integer())),
        level: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        minlevel: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        nolog: v.optional(v.boolean()),
        profile: v.optional(v.string()),
        sample_range: v.optional(v.string()),
        sample_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        address: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        facility: v.optional(
          v.picklist([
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
        format: v.optional(
          v.picklist(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw']),
        ),
        global: v.optional(v.boolean()),
        length: v.optional(v.pipe(v.number(), v.integer())),
        level: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        minlevel: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        nolog: v.optional(v.boolean()),
        profile: v.optional(v.string()),
        sample_range: v.optional(v.string()),
        sample_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameQuicInitialRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(QuicInitialRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameQuicInitialRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: QuicInitialRulesSchema,
      }),
    )
    .output(QuicInitialRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(QuicInitialRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        type: v.picklist(['reject', 'accept', 'send-retry', 'dgram-drop', 'do-log']),
      }),
    )
    .output(QuicInitialRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        type: v.picklist(['reject', 'accept', 'send-retry', 'dgram-drop', 'do-log']),
      }),
    )
    .output(QuicInitialRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpChecks: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(TcpChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpChecks: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: TcpChecksSchema,
      }),
    )
    .output(TcpChecksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(TcpCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        action: v.picklist([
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
        addr: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        alpn: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        check_comment: v.optional(v.string()),
        data: v.optional(v.string()),
        default: v.optional(v.boolean()),
        error_status: v.optional(v.picklist(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON'])),
        exclamation_mark: v.optional(v.boolean()),
        fmt: v.optional(v.string()),
        hex_fmt: v.optional(v.string()),
        hex_string: v.optional(v.string()),
        linger: v.optional(v.boolean()),
        match: v.optional(
          v.picklist(['string', 'rstring', 'string-lf', 'binary', 'rbinary', 'binary-lf']),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        min_recv: v.optional(v.pipe(v.number(), v.integer())),
        ok_status: v.optional(v.picklist(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
        on_error: v.optional(v.string()),
        on_success: v.optional(v.string()),
        pattern: v.optional(v.string()),
        port: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
        port_string: v.optional(v.string()),
        proto: v.optional(v.string()),
        send_proxy: v.optional(v.boolean()),
        sni: v.optional(v.string()),
        ssl: v.optional(v.boolean()),
        'status-code': v.optional(v.string()),
        tout_status: v.optional(v.picklist(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
        var_expr: v.optional(v.string()),
        var_fmt: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        via_socks4: v.optional(v.boolean()),
      }),
    )
    .output(TcpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        action: v.picklist([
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
        addr: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        alpn: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        check_comment: v.optional(v.string()),
        data: v.optional(v.string()),
        default: v.optional(v.boolean()),
        error_status: v.optional(v.picklist(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON'])),
        exclamation_mark: v.optional(v.boolean()),
        fmt: v.optional(v.string()),
        hex_fmt: v.optional(v.string()),
        hex_string: v.optional(v.string()),
        linger: v.optional(v.boolean()),
        match: v.optional(
          v.picklist(['string', 'rstring', 'string-lf', 'binary', 'rbinary', 'binary-lf']),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        min_recv: v.optional(v.pipe(v.number(), v.integer())),
        ok_status: v.optional(v.picklist(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
        on_error: v.optional(v.string()),
        on_success: v.optional(v.string()),
        pattern: v.optional(v.string()),
        port: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
        port_string: v.optional(v.string()),
        proto: v.optional(v.string()),
        send_proxy: v.optional(v.boolean()),
        sni: v.optional(v.string()),
        ssl: v.optional(v.boolean()),
        'status-code': v.optional(v.string()),
        tout_status: v.optional(v.picklist(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
        var_expr: v.optional(v.string()),
        var_fmt: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        via_socks4: v.optional(v.boolean()),
      }),
    )
    .output(TcpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpRequestRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(TcpRequestRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpRequestRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: TcpRequestRulesSchema,
      }),
    )
    .output(TcpRequestRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(TcpRequestRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        action: v.optional(
          v.picklist([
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
        bandwidth_limit_limit: v.optional(v.string()),
        bandwidth_limit_name: v.optional(v.string()),
        bandwidth_limit_period: v.optional(v.string()),
        capture_len: v.optional(v.pipe(v.number(), v.integer())),
        capture_sample: v.optional(
          v.pipe(v.string(), v.regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        expr: v.optional(v.string()),
        gpt_value: v.optional(v.string()),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        lua_params: v.optional(v.string()),
        mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        nice_value: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024)),
        ),
        resolve_protocol: v.optional(v.picklist(['ipv4', 'ipv6'])),
        resolve_resolvers: v.optional(v.string()),
        resolve_var: v.optional(v.string()),
        rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.string()),
        sc_inc_id: v.optional(v.string()),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        server_name: v.optional(v.string()),
        service_name: v.optional(v.string()),
        spoe_engine_name: v.optional(v.string()),
        spoe_group_name: v.optional(v.string()),
        switch_mode_proto: v.optional(v.string()),
        timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        track_key: v.optional(v.string()),
        track_stick_counter: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        track_table: v.optional(v.string()),
        type: v.picklist(['connection', 'content', 'inspect-delay', 'session']),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
      }),
    )
    .output(TcpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        action: v.optional(
          v.picklist([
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
        bandwidth_limit_limit: v.optional(v.string()),
        bandwidth_limit_name: v.optional(v.string()),
        bandwidth_limit_period: v.optional(v.string()),
        capture_len: v.optional(v.pipe(v.number(), v.integer())),
        capture_sample: v.optional(
          v.pipe(v.string(), v.regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        expr: v.optional(v.string()),
        gpt_value: v.optional(v.string()),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        lua_params: v.optional(v.string()),
        mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        nice_value: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024)),
        ),
        resolve_protocol: v.optional(v.picklist(['ipv4', 'ipv6'])),
        resolve_resolvers: v.optional(v.string()),
        resolve_var: v.optional(v.string()),
        rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.string()),
        sc_inc_id: v.optional(v.string()),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        server_name: v.optional(v.string()),
        service_name: v.optional(v.string()),
        spoe_engine_name: v.optional(v.string()),
        spoe_group_name: v.optional(v.string()),
        switch_mode_proto: v.optional(v.string()),
        timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        track_key: v.optional(v.string()),
        track_stick_counter: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        track_table: v.optional(v.string()),
        type: v.picklist(['connection', 'content', 'inspect-delay', 'session']),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
      }),
    )
    .output(TcpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpResponseRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(TcpResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpResponseRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: TcpResponseRulesSchema,
      }),
    )
    .output(TcpResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(TcpResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        action: v.optional(
          v.picklist([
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
        bandwidth_limit_limit: v.optional(v.string()),
        bandwidth_limit_name: v.optional(v.string()),
        bandwidth_limit_period: v.optional(v.string()),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        expr: v.optional(v.string()),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        lua_params: v.optional(v.string()),
        mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        nice_value: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024)),
        ),
        rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
        sc_expr: v.optional(v.string()),
        sc_id: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.pipe(v.number(), v.integer())),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_group: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        type: v.picklist(['content', 'inspect-delay']),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
      }),
    )
    .output(TcpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        action: v.optional(
          v.picklist([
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
        bandwidth_limit_limit: v.optional(v.string()),
        bandwidth_limit_name: v.optional(v.string()),
        bandwidth_limit_period: v.optional(v.string()),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        expr: v.optional(v.string()),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        lua_params: v.optional(v.string()),
        mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        nice_value: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024)),
        ),
        rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
        sc_expr: v.optional(v.string()),
        sc_id: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.pipe(v.number(), v.integer())),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_group: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        type: v.picklist(['content', 'inspect-delay']),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
      }),
    )
    .output(TcpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFcgiApps: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(FcgiAppsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFcgiApps: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: FcgiAppSchema,
      }),
    )
    .output(FcgiAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFcgiAppsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(FcgiAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFcgiAppsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: FcgiAppSchema,
      }),
    )
    .output(FcgiAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFcgiAppsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFcgiAppsParentNameAcls: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        acl_name: v.optional(v.string()),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(AclsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFcgiAppsParentNameAcls: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: AclsSchema,
      }),
    )
    .output(AclsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(AclSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        criterion: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        value: v.optional(v.string()),
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        criterion: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        value: v.optional(v.string()),
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontends: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(FrontendsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontends: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: FrontendSchema,
      }),
    )
    .output(FrontendSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(FrontendSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: FrontendSchema,
      }),
    )
    .output(FrontendSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameAcls: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        acl_name: v.optional(v.string()),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(AclsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameAcls: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: AclsSchema,
      }),
    )
    .output(AclsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameAclsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(AclSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameAclsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        criterion: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        value: v.optional(v.string()),
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameAclsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        criterion: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        value: v.optional(v.string()),
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameAclsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(BackendSwitchingRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: BackendSwitchingRulesSchema,
      }),
    )
    .output(BackendSwitchingRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(BackendSwitchingRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      }),
    )
    .output(BackendSwitchingRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      }),
    )
    .output(BackendSwitchingRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameBinds: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(BindsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameBinds: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: BindSchema,
      }),
    )
    .output(BindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameBindsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(BindSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameBindsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: BindSchema,
      }),
    )
    .output(BindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameBindsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameCaptures: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(CapturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameCaptures: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: CapturesSchema,
      }),
    )
    .output(CapturesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameCapturesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(CaptureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameCapturesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        length: v.pipe(v.number(), v.integer()),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        type: v.picklist(['request', 'response']),
      }),
    )
    .output(CaptureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameCapturesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        length: v.pipe(v.number(), v.integer()),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        type: v.picklist(['request', 'response']),
      }),
    )
    .output(CaptureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameCapturesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterConfigs: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(FilterConfigsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterConfigs: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: FilterConfigsSchema,
      }),
    )
    .output(FilterConfigsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(FilterConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        class: v.picklist([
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
        default_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        default_period: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
            ),
          ),
        ),
        enabled: v.optional(v.boolean()),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9._-]+$/)),
            v.description(
              'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
            ),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        lua_args: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        min_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        spoe_config: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        table: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
            ),
          ),
        ),
        trace_hexdump: v.optional(v.boolean()),
        trace_max_fwd: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        trace_quiet: v.optional(v.boolean()),
        trace_rnd_forwarding: v.optional(v.boolean()),
        trace_rnd_parsing: v.optional(v.boolean()),
      }),
    )
    .output(FilterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        class: v.picklist([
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
        default_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        default_period: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
            ),
          ),
        ),
        enabled: v.optional(v.boolean()),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9._-]+$/)),
            v.description(
              'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
            ),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        lua_args: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        min_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        spoe_config: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        table: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
            ),
          ),
        ),
        trace_hexdump: v.optional(v.boolean()),
        trace_max_fwd: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        trace_quiet: v.optional(v.boolean()),
        trace_rnd_forwarding: v.optional(v.boolean()),
        trace_rnd_parsing: v.optional(v.boolean()),
      }),
    )
    .output(FilterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(FilterRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: FilterRulesSchema,
      }),
    )
    .output(FilterRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(FilterRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        filters: v.pipe(v.array(FilterSelectorSchema), v.minLength(1)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        type: v.picklist(['enable', 'disable']),
      }),
    )
    .output(FilterRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        filters: v.pipe(v.array(FilterSelectorSchema), v.minLength(1)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        type: v.picklist(['enable', 'disable']),
      }),
    )
    .output(FilterRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterSequences: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(FilterSequencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterSequences: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: FilterSequencesSchema,
      }),
    )
    .output(FilterSequencesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(FilterSequenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        rules: v.pipe(v.array(FilterSequenceRuleSchema), v.minLength(1)),
        side: v.picklist(['global', 'request', 'response']),
      }),
    )
    .output(FilterSequenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        rules: v.pipe(v.array(FilterSequenceRuleSchema), v.minLength(1)),
        side: v.picklist(['global', 'request', 'response']),
      }),
    )
    .output(FilterSequenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilters: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(FiltersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilters: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: FiltersSchema,
      }),
    )
    .output(FiltersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFiltersIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(FilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFiltersIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        app_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[^\s]+$/)),
            v.description('Name of the fcgi-app section this filter will use.'),
          ),
        ),
        bandwidth_limit_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[^\s]+$/)),
            v.description(
              "Filter name that will be used by 'set-bandwidth-limit' actions to reference a specific bandwidth limitation filter",
            ),
          ),
        ),
        cache_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        default_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        default_period: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
            ),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        lua_args: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Optional arguments passed to the Lua filter constructor.'),
          ),
        ),
        lua_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[^\s]+$/)),
            v.description(
              "Name of the Lua filter as registered by core.register_filter(), used in the 'filter lua.<name>' directive.",
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        min_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        spoe_config: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        table: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
            ),
          ),
        ),
        trace_hexdump: v.optional(v.boolean()),
        trace_max_fwd: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        trace_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        trace_quiet: v.optional(v.boolean()),
        trace_rnd_forwarding: v.optional(v.boolean()),
        trace_rnd_parsing: v.optional(v.boolean()),
        type: v.picklist([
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
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameFiltersIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        app_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[^\s]+$/)),
            v.description('Name of the fcgi-app section this filter will use.'),
          ),
        ),
        bandwidth_limit_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[^\s]+$/)),
            v.description(
              "Filter name that will be used by 'set-bandwidth-limit' actions to reference a specific bandwidth limitation filter",
            ),
          ),
        ),
        cache_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        default_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        default_period: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
            ),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        lua_args: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Optional arguments passed to the Lua filter constructor.'),
          ),
        ),
        lua_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[^\s]+$/)),
            v.description(
              "Name of the Lua filter as registered by core.register_filter(), used in the 'filter lua.<name>' directive.",
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        min_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
            ),
          ),
        ),
        spoe_config: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        table: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
            ),
          ),
        ),
        trace_hexdump: v.optional(v.boolean()),
        trace_max_fwd: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        trace_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        trace_quiet: v.optional(v.boolean()),
        trace_rnd_forwarding: v.optional(v.boolean()),
        trace_rnd_parsing: v.optional(v.boolean()),
        type: v.picklist([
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
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameFiltersIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameForceBeSwitches: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(ForceBeSwitchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameForceBeSwitches: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        cond: v.picklist(['if', 'unless']),
        cond_test: v.string(),
        metadata: v.optional(v.record(v.string(), v.object({}))),
      }),
    )
    .output(ForceBeSwitchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(ForceBeSwitchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        cond: v.picklist(['if', 'unless']),
        cond_test: v.string(),
        metadata: v.optional(v.record(v.string(), v.object({}))),
      }),
    )
    .output(ForceBeSwitchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpAfterResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: HttpAfterResponseRulesSchema,
      }),
    )
    .output(HttpAfterResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        acl_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        capture_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        capture_len: v.optional(v.pipe(v.number(), v.integer())),
        capture_sample: v.optional(
          v.pipe(v.string(), v.regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        hdr_expr: v.optional(v.string()),
        hdr_format: v.optional(v.string()),
        hdr_match: v.optional(v.string()),
        hdr_method: v.optional(v.string()),
        hdr_name: v.optional(v.string()),
        hdr_prefix: v.optional(v.string()),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        map_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_valuefmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        sc_expr: v.optional(v.string()),
        sc_id: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.pipe(v.number(), v.integer())),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        status: v.optional(v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(999))),
        status_reason: v.optional(v.string()),
        strict_mode: v.optional(v.picklist(['on', 'off'])),
        type: v.picklist([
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
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        acl_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        capture_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        capture_len: v.optional(v.pipe(v.number(), v.integer())),
        capture_sample: v.optional(
          v.pipe(v.string(), v.regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        hdr_expr: v.optional(v.string()),
        hdr_format: v.optional(v.string()),
        hdr_match: v.optional(v.string()),
        hdr_method: v.optional(v.string()),
        hdr_name: v.optional(v.string()),
        hdr_prefix: v.optional(v.string()),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        map_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_valuefmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        sc_expr: v.optional(v.string()),
        sc_id: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.pipe(v.number(), v.integer())),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        status: v.optional(v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(999))),
        status_reason: v.optional(v.string()),
        strict_mode: v.optional(v.picklist(['on', 'off'])),
        type: v.picklist([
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
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpErrorRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpErrorRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpErrorRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: HttpErrorRulesSchema,
      }),
    )
    .output(HttpErrorRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpErrorRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        return_content: v.optional(v.string()),
        return_content_format: v.optional(
          v.picklist([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ]),
        ),
        return_content_type: v.optional(v.nullable(v.string())),
        return_hdrs: v.optional(v.array(ReturnHeaderSchema)),
        status: v.union([
          v.literal(200),
          v.literal(400),
          v.literal(401),
          v.literal(403),
          v.literal(404),
          v.literal(405),
          v.literal(407),
          v.literal(408),
          v.literal(410),
          v.literal(413),
          v.literal(425),
          v.literal(429),
          v.literal(500),
          v.literal(501),
          v.literal(502),
          v.literal(503),
          v.literal(504),
        ]),
        type: v.literal('status'),
      }),
    )
    .output(HttpErrorRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        return_content: v.optional(v.string()),
        return_content_format: v.optional(
          v.picklist([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ]),
        ),
        return_content_type: v.optional(v.nullable(v.string())),
        return_hdrs: v.optional(v.array(ReturnHeaderSchema)),
        status: v.union([
          v.literal(200),
          v.literal(400),
          v.literal(401),
          v.literal(403),
          v.literal(404),
          v.literal(405),
          v.literal(407),
          v.literal(408),
          v.literal(410),
          v.literal(413),
          v.literal(425),
          v.literal(429),
          v.literal(500),
          v.literal(501),
          v.literal(502),
          v.literal(503),
          v.literal(504),
        ]),
        type: v.literal('status'),
      }),
    )
    .output(HttpErrorRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpRequestRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpRequestRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpRequestRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: HttpRequestRulesSchema,
      }),
    )
    .output(HttpRequestRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpRequestRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        acl_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        auth_realm: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        bandwidth_limit_limit: v.optional(v.string()),
        bandwidth_limit_name: v.optional(v.string()),
        bandwidth_limit_period: v.optional(v.string()),
        cache_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        capture_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        capture_len: v.optional(v.pipe(v.number(), v.integer())),
        capture_sample: v.optional(
          v.pipe(v.string(), v.regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        deny_status: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        expr: v.optional(v.string()),
        hdr_expr: v.optional(v.string()),
        hdr_format: v.optional(v.string()),
        hdr_match: v.optional(v.string()),
        hdr_method: v.optional(v.string()),
        hdr_name: v.optional(v.string()),
        hdr_prefix: v.optional(v.string()),
        hint_format: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        hint_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        lua_params: v.optional(v.string()),
        map_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_valuefmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        method_fmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        nice_value: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024)),
        ),
        no_early_hints: v.optional(v.boolean()),
        normalizer: v.optional(
          v.picklist([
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
        normalizer_full: v.optional(v.boolean()),
        normalizer_strict: v.optional(v.boolean()),
        path_fmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        path_match: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        protocol: v.optional(v.picklist(['ipv4', 'ipv6'])),
        'query-fmt': v.optional(v.string()),
        redir_code: v.optional(
          v.nullable(
            v.union([
              v.literal(301),
              v.literal(302),
              v.literal(303),
              v.literal(307),
              v.literal(308),
            ]),
          ),
        ),
        redir_option: v.optional(v.string()),
        redir_type: v.optional(v.picklist(['location', 'prefix', 'scheme'])),
        redir_value: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        resolvers: v.optional(v.string()),
        return_content: v.optional(v.string()),
        return_content_format: v.optional(
          v.picklist([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ]),
        ),
        return_content_type: v.optional(v.nullable(v.string())),
        return_hdrs: v.optional(v.array(ReturnHeaderSchema)),
        return_status_code: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
        sc_expr: v.optional(v.string()),
        sc_id: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.pipe(v.number(), v.integer())),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        service_name: v.optional(v.string()),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_group: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        strict_mode: v.optional(v.picklist(['on', 'off'])),
        timeout: v.optional(v.string()),
        timeout_type: v.optional(
          v.picklist(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
        ),
        tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        track_sc_key: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        track_sc_stick_counter: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        track_sc_table: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        type: v.picklist([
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
        'uri-fmt': v.optional(v.string()),
        'uri-match': v.optional(v.string()),
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        wait_at_least: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        wait_time: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
      }),
    )
    .output(HttpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        acl_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        auth_realm: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        bandwidth_limit_limit: v.optional(v.string()),
        bandwidth_limit_name: v.optional(v.string()),
        bandwidth_limit_period: v.optional(v.string()),
        cache_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        capture_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        capture_len: v.optional(v.pipe(v.number(), v.integer())),
        capture_sample: v.optional(
          v.pipe(v.string(), v.regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        deny_status: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        expr: v.optional(v.string()),
        hdr_expr: v.optional(v.string()),
        hdr_format: v.optional(v.string()),
        hdr_match: v.optional(v.string()),
        hdr_method: v.optional(v.string()),
        hdr_name: v.optional(v.string()),
        hdr_prefix: v.optional(v.string()),
        hint_format: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        hint_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        lua_params: v.optional(v.string()),
        map_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_valuefmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        method_fmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        nice_value: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024)),
        ),
        no_early_hints: v.optional(v.boolean()),
        normalizer: v.optional(
          v.picklist([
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
        normalizer_full: v.optional(v.boolean()),
        normalizer_strict: v.optional(v.boolean()),
        path_fmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        path_match: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        protocol: v.optional(v.picklist(['ipv4', 'ipv6'])),
        'query-fmt': v.optional(v.string()),
        redir_code: v.optional(
          v.nullable(
            v.union([
              v.literal(301),
              v.literal(302),
              v.literal(303),
              v.literal(307),
              v.literal(308),
            ]),
          ),
        ),
        redir_option: v.optional(v.string()),
        redir_type: v.optional(v.picklist(['location', 'prefix', 'scheme'])),
        redir_value: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        resolvers: v.optional(v.string()),
        return_content: v.optional(v.string()),
        return_content_format: v.optional(
          v.picklist([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ]),
        ),
        return_content_type: v.optional(v.nullable(v.string())),
        return_hdrs: v.optional(v.array(ReturnHeaderSchema)),
        return_status_code: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
        sc_expr: v.optional(v.string()),
        sc_id: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.pipe(v.number(), v.integer())),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        service_name: v.optional(v.string()),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_group: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        strict_mode: v.optional(v.picklist(['on', 'off'])),
        timeout: v.optional(v.string()),
        timeout_type: v.optional(
          v.picklist(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
        ),
        tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        track_sc_key: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        track_sc_stick_counter: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        track_sc_table: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        type: v.picklist([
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
        'uri-fmt': v.optional(v.string()),
        'uri-match': v.optional(v.string()),
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        wait_at_least: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        wait_time: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
      }),
    )
    .output(HttpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpResponseRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpResponseRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: HttpResponseRulesSchema,
      }),
    )
    .output(HttpResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        acl_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        bandwidth_limit_limit: v.optional(v.string()),
        bandwidth_limit_name: v.optional(v.string()),
        bandwidth_limit_period: v.optional(v.string()),
        cache_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        capture_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        capture_sample: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        deny_status: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        expr: v.optional(v.string()),
        hdr_expr: v.optional(v.string()),
        hdr_format: v.optional(v.string()),
        hdr_match: v.optional(v.string()),
        hdr_method: v.optional(v.string()),
        hdr_name: v.optional(v.string()),
        hdr_prefix: v.optional(v.string()),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        lua_params: v.optional(v.string()),
        map_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_valuefmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        nice_value: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024)),
        ),
        redir_code: v.optional(
          v.nullable(
            v.union([
              v.literal(301),
              v.literal(302),
              v.literal(303),
              v.literal(307),
              v.literal(308),
            ]),
          ),
        ),
        redir_option: v.optional(v.string()),
        redir_type: v.optional(v.picklist(['location', 'prefix', 'scheme'])),
        redir_value: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        return_content: v.optional(v.string()),
        return_content_format: v.optional(
          v.picklist([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ]),
        ),
        return_content_type: v.optional(v.nullable(v.string())),
        return_hdrs: v.optional(v.array(ReturnHeaderSchema)),
        return_status_code: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
        sc_expr: v.optional(v.string()),
        sc_id: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.pipe(v.number(), v.integer())),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_group: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        status: v.optional(v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(999))),
        status_reason: v.optional(v.string()),
        strict_mode: v.optional(v.picklist(['on', 'off'])),
        timeout: v.optional(v.string()),
        timeout_type: v.optional(
          v.picklist(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
        ),
        tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        track_sc_key: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        track_sc_stick_counter: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        track_sc_table: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        type: v.picklist([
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
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        wait_at_least: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        wait_time: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
      }),
    )
    .output(HttpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        acl_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        acl_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        bandwidth_limit_limit: v.optional(v.string()),
        bandwidth_limit_name: v.optional(v.string()),
        bandwidth_limit_period: v.optional(v.string()),
        cache_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        capture_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        capture_sample: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        deny_status: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        expr: v.optional(v.string()),
        hdr_expr: v.optional(v.string()),
        hdr_format: v.optional(v.string()),
        hdr_match: v.optional(v.string()),
        hdr_method: v.optional(v.string()),
        hdr_name: v.optional(v.string()),
        hdr_prefix: v.optional(v.string()),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        lua_params: v.optional(v.string()),
        map_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        map_valuefmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        nice_value: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024)),
        ),
        redir_code: v.optional(
          v.nullable(
            v.union([
              v.literal(301),
              v.literal(302),
              v.literal(303),
              v.literal(307),
              v.literal(308),
            ]),
          ),
        ),
        redir_option: v.optional(v.string()),
        redir_type: v.optional(v.picklist(['location', 'prefix', 'scheme'])),
        redir_value: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        return_content: v.optional(v.string()),
        return_content_format: v.optional(
          v.picklist([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ]),
        ),
        return_content_type: v.optional(v.nullable(v.string())),
        return_hdrs: v.optional(v.array(ReturnHeaderSchema)),
        return_status_code: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
        ),
        rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
        sc_expr: v.optional(v.string()),
        sc_id: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.pipe(v.number(), v.integer())),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        spoe_group: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        status: v.optional(v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(999))),
        status_reason: v.optional(v.string()),
        strict_mode: v.optional(v.picklist(['on', 'off'])),
        timeout: v.optional(v.string()),
        timeout_type: v.optional(
          v.picklist(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
        ),
        tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        track_sc_key: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        track_sc_stick_counter: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        track_sc_table: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        type: v.picklist([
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
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        wait_at_least: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        wait_time: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
      }),
    )
    .output(HttpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameLogTargets: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(LogTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameLogTargets: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: LogTargetsSchema,
      }),
    )
    .output(LogTargetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(LogTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        address: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        facility: v.optional(
          v.picklist([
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
        format: v.optional(
          v.picklist(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw']),
        ),
        global: v.optional(v.boolean()),
        length: v.optional(v.pipe(v.number(), v.integer())),
        level: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        minlevel: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        nolog: v.optional(v.boolean()),
        profile: v.optional(v.string()),
        sample_range: v.optional(v.string()),
        sample_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        address: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        facility: v.optional(
          v.picklist([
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
        format: v.optional(
          v.picklist(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw']),
        ),
        global: v.optional(v.boolean()),
        length: v.optional(v.pipe(v.number(), v.integer())),
        level: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        minlevel: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        nolog: v.optional(v.boolean()),
        profile: v.optional(v.string()),
        sample_range: v.optional(v.string()),
        sample_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameQuicInitialRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(QuicInitialRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameQuicInitialRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: QuicInitialRulesSchema,
      }),
    )
    .output(QuicInitialRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(QuicInitialRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        type: v.picklist(['reject', 'accept', 'send-retry', 'dgram-drop', 'do-log']),
      }),
    )
    .output(QuicInitialRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        type: v.picklist(['reject', 'accept', 'send-retry', 'dgram-drop', 'do-log']),
      }),
    )
    .output(QuicInitialRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameSslFrontUses: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(SslFrontUsesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameSslFrontUses: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        allow_0rtt: v.optional(v.boolean()),
        alpn: v.optional(v.string()),
        ca_file: v.optional(v.string()),
        certificate: v.pipe(
          v.pipe(v.string(), v.regex(/^[^\s]+$/)),
          v.description('Certificate filename'),
        ),
        ciphers: v.optional(v.string()),
        ciphersuites: v.optional(v.string()),
        client_sigalgs: v.optional(v.string()),
        crl_file: v.optional(v.string()),
        curves: v.optional(v.string()),
        ecdhe: v.optional(v.string()),
        issuer: v.optional(v.pipe(v.string(), v.description('OCSP issuer filename'))),
        key: v.optional(v.pipe(v.string(), v.description('Private key filename'))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        no_alpn: v.optional(v.boolean()),
        no_ca_names: v.optional(v.boolean()),
        npn: v.optional(v.string()),
        ocsp: v.optional(v.pipe(v.string(), v.description('OCSP response filename'))),
        ocsp_update: v.optional(
          v.pipe(
            v.picklist(['enabled', 'disabled']),
            v.description('Automatic OCSP response update'),
          ),
        ),
        sctl: v.optional(
          v.pipe(v.string(), v.description('Signed Certificate Timestamp List filename')),
        ),
        sigalgs: v.optional(v.string()),
        ssl_max_ver: v.optional(v.picklist(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3'])),
        ssl_min_ver: v.optional(v.picklist(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3'])),
        verify: v.optional(v.picklist(['none', 'optional', 'required'])),
      }),
    )
    .output(SslFrontUseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(SslFrontUseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        allow_0rtt: v.optional(v.boolean()),
        alpn: v.optional(v.string()),
        ca_file: v.optional(v.string()),
        certificate: v.pipe(
          v.pipe(v.string(), v.regex(/^[^\s]+$/)),
          v.description('Certificate filename'),
        ),
        ciphers: v.optional(v.string()),
        ciphersuites: v.optional(v.string()),
        client_sigalgs: v.optional(v.string()),
        crl_file: v.optional(v.string()),
        curves: v.optional(v.string()),
        ecdhe: v.optional(v.string()),
        issuer: v.optional(v.pipe(v.string(), v.description('OCSP issuer filename'))),
        key: v.optional(v.pipe(v.string(), v.description('Private key filename'))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        no_alpn: v.optional(v.boolean()),
        no_ca_names: v.optional(v.boolean()),
        npn: v.optional(v.string()),
        ocsp: v.optional(v.pipe(v.string(), v.description('OCSP response filename'))),
        ocsp_update: v.optional(
          v.pipe(
            v.picklist(['enabled', 'disabled']),
            v.description('Automatic OCSP response update'),
          ),
        ),
        sctl: v.optional(
          v.pipe(v.string(), v.description('Signed Certificate Timestamp List filename')),
        ),
        sigalgs: v.optional(v.string()),
        ssl_max_ver: v.optional(v.picklist(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3'])),
        ssl_min_ver: v.optional(v.picklist(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3'])),
        verify: v.optional(v.picklist(['none', 'optional', 'required'])),
      }),
    )
    .output(SslFrontUseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameTcpRequestRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(TcpRequestRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameTcpRequestRules: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: TcpRequestRulesSchema,
      }),
    )
    .output(TcpRequestRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(TcpRequestRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        action: v.optional(
          v.picklist([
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
        bandwidth_limit_limit: v.optional(v.string()),
        bandwidth_limit_name: v.optional(v.string()),
        bandwidth_limit_period: v.optional(v.string()),
        capture_len: v.optional(v.pipe(v.number(), v.integer())),
        capture_sample: v.optional(
          v.pipe(v.string(), v.regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        expr: v.optional(v.string()),
        gpt_value: v.optional(v.string()),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        lua_params: v.optional(v.string()),
        mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        nice_value: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024)),
        ),
        resolve_protocol: v.optional(v.picklist(['ipv4', 'ipv6'])),
        resolve_resolvers: v.optional(v.string()),
        resolve_var: v.optional(v.string()),
        rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.string()),
        sc_inc_id: v.optional(v.string()),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        server_name: v.optional(v.string()),
        service_name: v.optional(v.string()),
        spoe_engine_name: v.optional(v.string()),
        spoe_group_name: v.optional(v.string()),
        switch_mode_proto: v.optional(v.string()),
        timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        track_key: v.optional(v.string()),
        track_stick_counter: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        track_table: v.optional(v.string()),
        type: v.picklist(['connection', 'content', 'inspect-delay', 'session']),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
      }),
    )
    .output(TcpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        action: v.optional(
          v.picklist([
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
        bandwidth_limit_limit: v.optional(v.string()),
        bandwidth_limit_name: v.optional(v.string()),
        bandwidth_limit_period: v.optional(v.string()),
        capture_len: v.optional(v.pipe(v.number(), v.integer())),
        capture_sample: v.optional(
          v.pipe(v.string(), v.regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        expr: v.optional(v.string()),
        gpt_value: v.optional(v.string()),
        log_level: v.optional(
          v.picklist([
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
        log_profile: v.optional(v.string()),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
            ),
          ),
        ),
        lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        lua_params: v.optional(v.string()),
        mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        nice_value: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024)),
        ),
        resolve_protocol: v.optional(v.picklist(['ipv4', 'ipv6'])),
        resolve_resolvers: v.optional(v.string()),
        resolve_var: v.optional(v.string()),
        rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
        sc_idx: v.optional(v.string()),
        sc_inc_id: v.optional(v.string()),
        sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        server_name: v.optional(v.string()),
        service_name: v.optional(v.string()),
        spoe_engine_name: v.optional(v.string()),
        spoe_group_name: v.optional(v.string()),
        switch_mode_proto: v.optional(v.string()),
        timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
        track_key: v.optional(v.string()),
        track_stick_counter: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        track_table: v.optional(v.string()),
        type: v.picklist(['connection', 'content', 'inspect-delay', 'session']),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
      }),
    )
    .output(TcpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationGlobal: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(GlobalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationGlobal: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: GlobalSchema,
      }),
    )
    .output(GlobalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationGlobalLogTargets: t.procedure
    .input(v.partial(v.object({ transaction_id: v.string() })))
    .output(LogTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationGlobalLogTargets: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: LogTargetsSchema,
      }),
    )
    .output(LogTargetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationGlobalLogTargetsIndex: t.procedure
    .input(
      v.object({ index: v.pipe(v.number(), v.integer()), transaction_id: v.optional(v.string()) }),
    )
    .output(LogTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationGlobalLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        address: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        facility: v.optional(
          v.picklist([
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
        format: v.optional(
          v.picklist(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw']),
        ),
        global: v.optional(v.boolean()),
        length: v.optional(v.pipe(v.number(), v.integer())),
        level: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        minlevel: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        nolog: v.optional(v.boolean()),
        profile: v.optional(v.string()),
        sample_range: v.optional(v.string()),
        sample_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationGlobalLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        address: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        facility: v.optional(
          v.picklist([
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
        format: v.optional(
          v.picklist(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw']),
        ),
        global: v.optional(v.boolean()),
        length: v.optional(v.pipe(v.number(), v.integer())),
        level: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        minlevel: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        nolog: v.optional(v.boolean()),
        profile: v.optional(v.string()),
        sample_range: v.optional(v.string()),
        sample_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationGlobalLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationGroups: t.procedure
    .input(v.object({ userlist: v.string(), transaction_id: v.optional(v.string()) }))
    .output(GroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationGroups: t.procedure
    .input(
      v.object({
        userlist: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:${}"]+$/)),
        users: v.optional(v.string()),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationGroupsName: t.procedure
    .input(
      v.object({ name: v.string(), userlist: v.string(), transaction_id: v.optional(v.string()) }),
    )
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationGroupsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        userlist: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        users: v.optional(v.string()),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationGroupsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        userlist: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecks: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(HealthChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationHealthchecks: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: HealthCheckSchema,
      }),
    )
    .output(HealthCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecksName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(HealthCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHealthchecksName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: HealthCheckSchema,
      }),
    )
    .output(HealthCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationHealthchecksName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecksParentNameHttpChecks: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHealthchecksParentNameHttpChecks: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: HttpChecksSchema,
      }),
    )
    .output(HttpChecksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(HttpCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        addr: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        alpn: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        body: v.optional(v.string()),
        body_log_format: v.optional(v.string()),
        check_comment: v.optional(v.string()),
        default: v.optional(v.boolean()),
        error_status: v.optional(v.picklist(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON'])),
        exclamation_mark: v.optional(v.boolean()),
        headers: v.optional(v.array(ReturnHeaderSchema)),
        linger: v.optional(v.boolean()),
        match: v.optional(v.picklist(['status', 'rstatus', 'hdr', 'fhdr', 'string', 'rstring'])),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        method: v.optional(
          v.picklist([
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
        min_recv: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        ok_status: v.optional(v.picklist(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
        on_error: v.optional(v.string()),
        on_success: v.optional(v.string()),
        pattern: v.optional(v.string()),
        port: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
        port_string: v.optional(v.string()),
        proto: v.optional(v.string()),
        send_proxy: v.optional(v.boolean()),
        sni: v.optional(v.string()),
        ssl: v.optional(v.boolean()),
        'status-code': v.optional(v.string()),
        tout_status: v.optional(v.picklist(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
        type: v.picklist([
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
        uri: v.optional(v.string()),
        uri_log_format: v.optional(v.string()),
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        via_socks4: v.optional(v.boolean()),
      }),
    )
    .output(HttpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        addr: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        alpn: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        body: v.optional(v.string()),
        body_log_format: v.optional(v.string()),
        check_comment: v.optional(v.string()),
        default: v.optional(v.boolean()),
        error_status: v.optional(v.picklist(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON'])),
        exclamation_mark: v.optional(v.boolean()),
        headers: v.optional(v.array(ReturnHeaderSchema)),
        linger: v.optional(v.boolean()),
        match: v.optional(v.picklist(['status', 'rstatus', 'hdr', 'fhdr', 'string', 'rstring'])),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        method: v.optional(
          v.picklist([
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
        min_recv: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        ok_status: v.optional(v.picklist(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
        on_error: v.optional(v.string()),
        on_success: v.optional(v.string()),
        pattern: v.optional(v.string()),
        port: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
        port_string: v.optional(v.string()),
        proto: v.optional(v.string()),
        send_proxy: v.optional(v.boolean()),
        sni: v.optional(v.string()),
        ssl: v.optional(v.boolean()),
        'status-code': v.optional(v.string()),
        tout_status: v.optional(v.picklist(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
        type: v.picklist([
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
        uri: v.optional(v.string()),
        uri_log_format: v.optional(v.string()),
        var_expr: v.optional(v.string()),
        var_format: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        via_socks4: v.optional(v.boolean()),
      }),
    )
    .output(HttpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecksParentNameTcpChecks: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(TcpChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHealthchecksParentNameTcpChecks: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: TcpChecksSchema,
      }),
    )
    .output(TcpChecksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(TcpCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        action: v.picklist([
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
        addr: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        alpn: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        check_comment: v.optional(v.string()),
        data: v.optional(v.string()),
        default: v.optional(v.boolean()),
        error_status: v.optional(v.picklist(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON'])),
        exclamation_mark: v.optional(v.boolean()),
        fmt: v.optional(v.string()),
        hex_fmt: v.optional(v.string()),
        hex_string: v.optional(v.string()),
        linger: v.optional(v.boolean()),
        match: v.optional(
          v.picklist(['string', 'rstring', 'string-lf', 'binary', 'rbinary', 'binary-lf']),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        min_recv: v.optional(v.pipe(v.number(), v.integer())),
        ok_status: v.optional(v.picklist(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
        on_error: v.optional(v.string()),
        on_success: v.optional(v.string()),
        pattern: v.optional(v.string()),
        port: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
        port_string: v.optional(v.string()),
        proto: v.optional(v.string()),
        send_proxy: v.optional(v.boolean()),
        sni: v.optional(v.string()),
        ssl: v.optional(v.boolean()),
        'status-code': v.optional(v.string()),
        tout_status: v.optional(v.picklist(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
        var_expr: v.optional(v.string()),
        var_fmt: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        via_socks4: v.optional(v.boolean()),
      }),
    )
    .output(TcpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        action: v.picklist([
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
        addr: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        alpn: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        check_comment: v.optional(v.string()),
        data: v.optional(v.string()),
        default: v.optional(v.boolean()),
        error_status: v.optional(v.picklist(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON'])),
        exclamation_mark: v.optional(v.boolean()),
        fmt: v.optional(v.string()),
        hex_fmt: v.optional(v.string()),
        hex_string: v.optional(v.string()),
        linger: v.optional(v.boolean()),
        match: v.optional(
          v.picklist(['string', 'rstring', 'string-lf', 'binary', 'rbinary', 'binary-lf']),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        min_recv: v.optional(v.pipe(v.number(), v.integer())),
        ok_status: v.optional(v.picklist(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
        on_error: v.optional(v.string()),
        on_success: v.optional(v.string()),
        pattern: v.optional(v.string()),
        port: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
        port_string: v.optional(v.string()),
        proto: v.optional(v.string()),
        send_proxy: v.optional(v.boolean()),
        sni: v.optional(v.string()),
        ssl: v.optional(v.boolean()),
        'status-code': v.optional(v.string()),
        tout_status: v.optional(v.picklist(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
        var_expr: v.optional(v.string()),
        var_fmt: v.optional(v.string()),
        var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        via_socks4: v.optional(v.boolean()),
      }),
    )
    .output(TcpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHttpErrorsSections: t.procedure
    .input(v.partial(v.object({ transaction_id: v.string() })))
    .output(HttpErrorsSectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationHttpErrorsSections: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        error_files: v.array(ErrorfileSchema),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_]+$/)),
      }),
    )
    .output(HttpErrorsSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHttpErrorsSectionsName: t.procedure
    .input(v.object({ name: v.string(), transaction_id: v.optional(v.string()) }))
    .output(HttpErrorsSectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHttpErrorsSectionsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        error_files: v.array(ErrorfileSchema),
        metadata: v.optional(v.record(v.string(), v.object({}))),
      }),
    )
    .output(HttpErrorsSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationHttpErrorsSectionsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHttpHardenings: t.procedure
    .input(v.partial(v.object({ transaction_id: v.string() })))
    .output(HttpHardeningsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationHttpHardenings: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        all: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Enables or disables every hardening check.'),
          ),
        ),
        all_delete: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Enables or disables every delete check.'),
          ),
        ),
        all_reject: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Enables or disables every reject check.'),
          ),
        ),
        delete_all_trailer_fields: v.optional(
          v.pipe(v.picklist(['on', 'off']), v.description('Deletes all trailer fields.')),
        ),
        delete_underscore_in_header_name: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Deletes header fields whose name contains an underscore.'),
          ),
        ),
        delete_underscore_in_trailer_name: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Deletes trailer fields whose name contains an underscore.'),
          ),
        ),
        delete_unregistered_header_fields: v.optional(
          v.pipe(v.picklist(['on', 'off']), v.description('Deletes unregistered header fields.')),
        ),
        delete_unregistered_trailer_fields: v.optional(
          v.pipe(v.picklist(['on', 'off']), v.description('Deletes unregistered trailer fields.')),
        ),
        from: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
            v.description('Profile whose settings are copied when this profile is declared.'),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
          v.description(
            'Name of the HTTP hardening profile. The reserved name "auto" cannot be declared.',
          ),
        ),
        reject_content_length_leading_zero: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Rejects a Content-Length value with a leading zero.'),
          ),
        ),
        reject_content_length_with_te: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Rejects a message carrying both Content-Length and Transfer-Encoding.'),
          ),
        ),
        reject_ctl_in_header_trailer: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Rejects control characters in header or trailer values.'),
          ),
        ),
        reject_duplicate_host_header: v.optional(
          v.pipe(v.picklist(['on', 'off']), v.description('Rejects duplicate Host headers.')),
        ),
        reject_header_trailer_folding: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Rejects folded header or trailer lines.'),
          ),
        ),
        reject_lowercase_method: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Rejects methods containing lowercase characters.'),
          ),
        ),
        reject_underscore_in_header_name: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Rejects header names containing an underscore.'),
          ),
        ),
        reject_underscore_in_trailer_name: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Rejects trailer names containing an underscore.'),
          ),
        ),
      }),
    )
    .output(HttpHardeningSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHttpHardeningsName: t.procedure
    .input(v.object({ name: v.string(), transaction_id: v.optional(v.string()) }))
    .output(HttpHardeningSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHttpHardeningsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        all: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Enables or disables every hardening check.'),
          ),
        ),
        all_delete: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Enables or disables every delete check.'),
          ),
        ),
        all_reject: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Enables or disables every reject check.'),
          ),
        ),
        delete_all_trailer_fields: v.optional(
          v.pipe(v.picklist(['on', 'off']), v.description('Deletes all trailer fields.')),
        ),
        delete_underscore_in_header_name: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Deletes header fields whose name contains an underscore.'),
          ),
        ),
        delete_underscore_in_trailer_name: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Deletes trailer fields whose name contains an underscore.'),
          ),
        ),
        delete_unregistered_header_fields: v.optional(
          v.pipe(v.picklist(['on', 'off']), v.description('Deletes unregistered header fields.')),
        ),
        delete_unregistered_trailer_fields: v.optional(
          v.pipe(v.picklist(['on', 'off']), v.description('Deletes unregistered trailer fields.')),
        ),
        from: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
            v.description('Profile whose settings are copied when this profile is declared.'),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        reject_content_length_leading_zero: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Rejects a Content-Length value with a leading zero.'),
          ),
        ),
        reject_content_length_with_te: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Rejects a message carrying both Content-Length and Transfer-Encoding.'),
          ),
        ),
        reject_ctl_in_header_trailer: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Rejects control characters in header or trailer values.'),
          ),
        ),
        reject_duplicate_host_header: v.optional(
          v.pipe(v.picklist(['on', 'off']), v.description('Rejects duplicate Host headers.')),
        ),
        reject_header_trailer_folding: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Rejects folded header or trailer lines.'),
          ),
        ),
        reject_lowercase_method: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Rejects methods containing lowercase characters.'),
          ),
        ),
        reject_underscore_in_header_name: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Rejects header names containing an underscore.'),
          ),
        ),
        reject_underscore_in_trailer_name: v.optional(
          v.pipe(
            v.picklist(['on', 'off']),
            v.description('Rejects trailer names containing an underscore.'),
          ),
        ),
      }),
    )
    .output(HttpHardeningSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationHttpHardeningsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwards: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(LogForwardsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLogForwards: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: LogForwardSchema,
      }),
    )
    .output(LogForwardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(LogForwardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogForwardsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: LogForwardSchema,
      }),
    )
    .output(LogForwardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLogForwardsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameBinds: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(BindsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLogForwardsParentNameBinds: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: BindSchema,
      }),
    )
    .output(BindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameBindsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(BindSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogForwardsParentNameBindsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: BindSchema,
      }),
    )
    .output(BindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLogForwardsParentNameBindsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameDgramBinds: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(DgramBindsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLogForwardsParentNameDgramBinds: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        address: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        interface: v.optional(v.string()),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        namespace: v.optional(v.string()),
        port: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
        'port-range-end': v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
        transparent: v.optional(v.boolean()),
      }),
    )
    .output(DgramBindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameDgramBindsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(DgramBindSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogForwardsParentNameDgramBindsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        address: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        interface: v.optional(v.string()),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        namespace: v.optional(v.string()),
        port: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
        'port-range-end': v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
        transparent: v.optional(v.boolean()),
      }),
    )
    .output(DgramBindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLogForwardsParentNameDgramBindsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameLogTargets: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(LogTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogForwardsParentNameLogTargets: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: LogTargetsSchema,
      }),
    )
    .output(LogTargetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(LogTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        address: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        facility: v.optional(
          v.picklist([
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
        format: v.optional(
          v.picklist(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw']),
        ),
        global: v.optional(v.boolean()),
        length: v.optional(v.pipe(v.number(), v.integer())),
        level: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        minlevel: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        nolog: v.optional(v.boolean()),
        profile: v.optional(v.string()),
        sample_range: v.optional(v.string()),
        sample_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        address: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        facility: v.optional(
          v.picklist([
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
        format: v.optional(
          v.picklist(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw']),
        ),
        global: v.optional(v.boolean()),
        length: v.optional(v.pipe(v.number(), v.integer())),
        level: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        minlevel: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        nolog: v.optional(v.boolean()),
        profile: v.optional(v.string()),
        sample_range: v.optional(v.string()),
        sample_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogProfiles: t.procedure
    .input(v.partial(v.object({ transaction_id: v.string() })))
    .output(LogProfilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLogProfiles: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        log_tag: v.optional(
          v.pipe(
            v.string(),
            v.description('Override syslog log tag set by other "log-tag" directives.'),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Name of the logging profile.'),
        ),
        steps: v.optional(LogProfileStepsSchema),
      }),
    )
    .output(LogProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogProfilesName: t.procedure
    .input(v.object({ name: v.string(), transaction_id: v.optional(v.string()) }))
    .output(LogProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogProfilesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        log_tag: v.optional(
          v.pipe(
            v.string(),
            v.description('Override syslog log tag set by other "log-tag" directives.'),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        steps: v.optional(LogProfileStepsSchema),
      }),
    )
    .output(LogProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLogProfilesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLoggersSections: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(LoggersSectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLoggersSections: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: LoggersSectionSchema,
      }),
    )
    .output(LoggersSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLoggersSectionsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(LoggersSectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLoggersSectionsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: LoggersSectionSchema,
      }),
    )
    .output(LoggersSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLoggersSectionsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLoggersSectionsParentNameLogTargets: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(LogTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLoggersSectionsParentNameLogTargets: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: LogTargetsSchema,
      }),
    )
    .output(LogTargetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(LogTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        address: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        facility: v.optional(
          v.picklist([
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
        format: v.optional(
          v.picklist(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw']),
        ),
        global: v.optional(v.boolean()),
        length: v.optional(v.pipe(v.number(), v.integer())),
        level: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        minlevel: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        nolog: v.optional(v.boolean()),
        profile: v.optional(v.string()),
        sample_range: v.optional(v.string()),
        sample_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        address: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        facility: v.optional(
          v.picklist([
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
        format: v.optional(
          v.picklist(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw']),
        ),
        global: v.optional(v.boolean()),
        length: v.optional(v.pipe(v.number(), v.integer())),
        level: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        minlevel: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        nolog: v.optional(v.boolean()),
        profile: v.optional(v.string()),
        sample_range: v.optional(v.string()),
        sample_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationMailerEntries: t.procedure
    .input(v.object({ mailers_section: v.string(), transaction_id: v.optional(v.string()) }))
    .output(MailerEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationMailerEntries: t.procedure
    .input(
      v.object({
        mailers_section: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        address: v.pipe(v.string(), v.regex(/^\S+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_${}"]+$/)),
        port: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
      }),
    )
    .output(MailerEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationMailerEntriesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        mailers_section: v.string(),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(MailerEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationMailerEntriesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        mailers_section: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        address: v.pipe(v.string(), v.regex(/^\S+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        port: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
      }),
    )
    .output(MailerEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationMailerEntriesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        mailers_section: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationMailersSection: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(MailersSectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationMailersSection: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: MailersSectionSchema,
      }),
    )
    .output(MailersSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationMailersSectionName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(MailersSectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationMailersSectionName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: MailersSectionSchema,
      }),
    )
    .output(MailersSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationMailersSectionName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationNameservers: t.procedure
    .input(v.object({ resolver: v.string(), transaction_id: v.optional(v.string()) }))
    .output(NameserversSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationNameservers: t.procedure
    .input(
      v.object({
        resolver: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        address: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:${}"]+$/)),
        port: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
      }),
    )
    .output(NameserverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationNameserversName: t.procedure
    .input(
      v.object({ name: v.string(), resolver: v.string(), transaction_id: v.optional(v.string()) }),
    )
    .output(NameserverSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationNameserversName: t.procedure
    .input(
      v.object({
        name: v.string(),
        resolver: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        address: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        port: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
      }),
    )
    .output(NameserverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationNameserversName: t.procedure
    .input(
      v.object({
        name: v.string(),
        resolver: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeerEntries: t.procedure
    .input(v.object({ peer_section: v.string(), transaction_id: v.optional(v.string()) }))
    .output(PeerEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeerEntries: t.procedure
    .input(
      v.object({
        peer_section: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        address: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:${}"]+$/)),
        port: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        shard: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PeerEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeerEntriesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        peer_section: v.string(),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(PeerEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeerEntriesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        peer_section: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        address: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        port: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        shard: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PeerEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeerEntriesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        peer_section: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeerSection: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(PeerSectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeerSection: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: PeerSectionSchema,
      }),
    )
    .output(PeerSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeerSectionName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(PeerSectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeerSectionName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameBinds: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(BindsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeersParentNameBinds: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: BindSchema,
      }),
    )
    .output(BindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameBindsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(BindSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeersParentNameBindsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: BindSchema,
      }),
    )
    .output(BindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeersParentNameBindsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameLogTargets: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(LogTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeersParentNameLogTargets: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: LogTargetsSchema,
      }),
    )
    .output(LogTargetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(LogTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeersParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        address: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        facility: v.optional(
          v.picklist([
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
        format: v.optional(
          v.picklist(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw']),
        ),
        global: v.optional(v.boolean()),
        length: v.optional(v.pipe(v.number(), v.integer())),
        level: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        minlevel: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        nolog: v.optional(v.boolean()),
        profile: v.optional(v.string()),
        sample_range: v.optional(v.string()),
        sample_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeersParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        address: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        facility: v.optional(
          v.picklist([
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
        format: v.optional(
          v.picklist(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw']),
        ),
        global: v.optional(v.boolean()),
        length: v.optional(v.pipe(v.number(), v.integer())),
        level: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        loggers: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
            v.description(
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        minlevel: v.optional(
          v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
        ),
        nolog: v.optional(v.boolean()),
        profile: v.optional(v.string()),
        sample_range: v.optional(v.string()),
        sample_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeersParentNameLogTargetsIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameServers: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(ServersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeersParentNameServers: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: ServerSchema,
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameServersName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(ServerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeersParentNameServersName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: ServerSchema,
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeersParentNameServersName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameTables: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(TablesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeersParentNameTables: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        expire: v.optional(v.nullable(v.pipe(v.string(), v.regex(/^\d+(ms|s|m|h|d)?$/)))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        name: v.string(),
        no_purge: v.optional(v.boolean()),
        recv_only: v.optional(v.boolean()),
        size: v.optional(v.pipe(v.string(), v.regex(/^\d+(k|K|m|M|g|G)?$/))),
        store: v.optional(v.string()),
        type: v.optional(v.picklist(['ip', 'integer', 'string', 'binary'])),
        type_len: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        write_to: v.optional(v.nullable(v.string())),
      }),
    )
    .output(TableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameTablesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(TableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeersParentNameTablesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        expire: v.optional(v.nullable(v.pipe(v.string(), v.regex(/^\d+(ms|s|m|h|d)?$/)))),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        no_purge: v.optional(v.boolean()),
        recv_only: v.optional(v.boolean()),
        size: v.optional(v.pipe(v.string(), v.regex(/^\d+(k|K|m|M|g|G)?$/))),
        store: v.optional(v.string()),
        type: v.optional(v.picklist(['ip', 'integer', 'string', 'binary'])),
        type_len: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        write_to: v.optional(v.nullable(v.string())),
      }),
    )
    .output(TableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeersParentNameTablesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationRaw: t.procedure
    .input(
      v.partial(v.object({ transaction_id: v.string(), version: v.pipe(v.number(), v.integer()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationRaw: t.procedure
    .input(
      v.object({
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        skip_version: v.optional(v.boolean(), false),
        skip_reload: v.optional(v.boolean(), false),
        only_validate: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationResolvers: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(ResolversSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationResolvers: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: ResolverSchema,
      }),
    )
    .output(ResolverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationResolversName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(ResolverSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationResolversName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: ResolverSchema,
      }),
    )
    .output(ResolverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationResolversName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationRings: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(RingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationRings: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: RingSchema,
      }),
    )
    .output(RingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationRingsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(RingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationRingsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: RingSchema,
      }),
    )
    .output(RingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationRingsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationRingsParentNameServers: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(ServersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationRingsParentNameServers: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: ServerSchema,
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationRingsParentNameServersName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(ServerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationRingsParentNameServersName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        body: ServerSchema,
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationRingsParentNameServersName: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationTraces: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(TracesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationTraces: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        entries: v.optional(TraceEntriesSchema),
        metadata: v.optional(v.record(v.string(), v.object({}))),
      }),
    )
    .output(TracesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationTraces: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        entries: v.optional(TraceEntriesSchema),
        metadata: v.optional(v.record(v.string(), v.object({}))),
      }),
    )
    .output(TracesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationTraces: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationTracesEntries: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        trace: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Trace parameters')),
      }),
    )
    .output(TraceEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationTracesEntries: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        trace: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Trace parameters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationUserlists: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(UserlistsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationUserlists: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        full_section: v.optional(v.boolean(), false),
        body: UserlistSchema,
      }),
    )
    .output(UserlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationUserlistsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(v.boolean(), false),
      }),
    )
    .output(UserlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationUserlistsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationUsers: t.procedure
    .input(v.object({ userlist: v.string(), transaction_id: v.optional(v.string()) }))
    .output(UsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationUsers: t.procedure
    .input(
      v.object({
        userlist: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        groups: v.optional(v.string()),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        password: v.string(),
        secure_password: v.boolean(),
        username: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:${}"]+$/)),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationUsersUsername: t.procedure
    .input(
      v.object({
        username: v.string(),
        userlist: v.string(),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationUsersUsername: t.procedure
    .input(
      v.object({
        username: v.string(),
        userlist: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        groups: v.optional(v.string()),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        password: v.string(),
        secure_password: v.boolean(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationUsersUsername: t.procedure
    .input(
      v.object({
        username: v.string(),
        userlist: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationVersion: t.procedure
    .input(v.partial(v.object({ transaction_id: v.string() })))
    .output(v.pipe(v.number(), v.integer()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyReloads: t.procedure.output(ReloadsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyReloadsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}-\d+$/)) }))
    .output(ReloadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntime: t.procedure.output(EndpointsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyRuntimeAcls: t.procedure.output(AclFilesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyRuntimeAclsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
    .output(AclFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeAclsParentNameEntries: t.procedure
    .input(v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
    .output(AclFilesEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeAclsParentNameEntries: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        body: AclFilesEntriesSchema,
      }),
    )
    .output(AclFilesEntriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeAclsParentNameEntries: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        value: v.optional(v.string()),
      }),
    )
    .output(AclFileEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeAclsParentNameEntriesId: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    )
    .output(AclFileEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeAclsParentNameEntriesId: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeAcme: t.procedure.output(AcmeStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putServicesHaproxyRuntimeAcme: t.procedure
    .input(v.object({ certificate: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeBackendsParentNameServers: t.procedure
    .input(v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
    .output(RuntimeServersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeBackendsParentNameServers: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        address: v.optional(
          v.pipe(v.pipe(v.string(), v.regex(/^[^\s]+$/)), v.metadata({ readOnly: true })),
        ),
        'agent-addr': v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        'agent-check': v.optional(v.picklist(['enabled', 'disabled'])),
        'agent-inter': v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
        'agent-port': v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
        'agent-send': v.optional(v.string()),
        allow_0rtt: v.optional(v.boolean()),
        alpn: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        backup: v.optional(v.picklist(['enabled', 'disabled'])),
        check: v.optional(v.picklist(['enabled', 'disabled'])),
        'check-send-proxy': v.optional(v.picklist(['enabled', 'disabled'])),
        'check-sni': v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        'check-ssl': v.optional(v.picklist(['enabled', 'disabled'])),
        check_alpn: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        check_proto: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        check_via_socks4: v.optional(v.picklist(['enabled', 'disabled'])),
        ciphers: v.optional(v.string()),
        ciphersuites: v.optional(v.string()),
        crl_file: v.optional(v.string()),
        downinter: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
        error_limit: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        fall: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        fastinter: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
        force_sslv3: v.optional(v.picklist(['enabled', 'disabled'])),
        force_tlsv10: v.optional(v.picklist(['enabled', 'disabled'])),
        force_tlsv11: v.optional(v.picklist(['enabled', 'disabled'])),
        force_tlsv12: v.optional(v.picklist(['enabled', 'disabled'])),
        force_tlsv13: v.optional(v.picklist(['enabled', 'disabled'])),
        health_check_address: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        health_check_port: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
        id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        inter: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
        maintenance: v.optional(v.picklist(['enabled', 'disabled'])),
        maxconn: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        maxqueue: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        minconn: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        no_sslv3: v.optional(v.picklist(['enabled', 'disabled'])),
        no_tlsv10: v.optional(v.picklist(['enabled', 'disabled'])),
        no_tlsv11: v.optional(v.picklist(['enabled', 'disabled'])),
        no_tlsv12: v.optional(v.picklist(['enabled', 'disabled'])),
        no_tlsv13: v.optional(v.picklist(['enabled', 'disabled'])),
        npn: v.optional(v.string()),
        observe: v.optional(v.picklist(['layer4', 'layer7'])),
        'on-error': v.optional(
          v.picklist(['fastinter', 'fail-check', 'sudden-death', 'mark-down']),
        ),
        'on-marked-down': v.optional(v.literal('shutdown-sessions')),
        'on-marked-up': v.optional(v.literal('shutdown-backup-sessions')),
        pool_low_conn: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        pool_max_conn: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        pool_purge_delay: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
        port: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
            v.metadata({ readOnly: true }),
          ),
        ),
        proto: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        'proxy-v2-options': v.optional(
          v.array(
            v.picklist([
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
        rise: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        'send-proxy': v.optional(v.picklist(['enabled', 'disabled'])),
        'send-proxy-v2': v.optional(v.picklist(['enabled', 'disabled'])),
        send_proxy_v2_ssl: v.optional(v.picklist(['enabled', 'disabled'])),
        send_proxy_v2_ssl_cn: v.optional(v.picklist(['enabled', 'disabled'])),
        slowstart: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
        sni: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        source: v.optional(v.string()),
        ssl: v.optional(v.picklist(['enabled', 'disabled'])),
        ssl_cafile: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        ssl_certificate: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        ssl_max_ver: v.optional(v.picklist(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3'])),
        ssl_min_ver: v.optional(v.picklist(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3'])),
        ssl_reuse: v.optional(v.picklist(['enabled', 'disabled'])),
        tfo: v.optional(v.picklist(['enabled', 'disabled'])),
        tls_tickets: v.optional(v.picklist(['enabled', 'disabled'])),
        track: v.optional(v.string()),
        verify: v.optional(v.picklist(['none', 'required'])),
        verifyhost: v.optional(v.string()),
        weight: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        ws: v.optional(v.picklist(['auto', 'h1', 'h2'])),
      }),
    )
    .output(RuntimeAddServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeBackendsParentNameServersName: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    )
    .output(RuntimeServerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeBackendsParentNameServersName: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        address: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        admin_state: v.optional(v.picklist(['ready', 'maint', 'drain'])),
        agent_addr: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        agent_port: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535))),
            v.metadata({ readOnly: true }),
          ),
        ),
        agent_state: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
        ),
        backend_forced_id: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
        ),
        backend_id: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
        ),
        backend_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        check_addr: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        check_health: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
        ),
        check_port: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535))),
            v.metadata({ readOnly: true }),
          ),
        ),
        check_result: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
        ),
        check_state: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
        ),
        check_status: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
        ),
        forced_id: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
        ),
        fqdn: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        iweight: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
        ),
        last_time_change: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
        ),
        operational_state: v.optional(v.picklist(['up', 'down', 'stopping'])),
        port: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
        srvrecord: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        use_ssl: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        uweight: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
        ),
        weight: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(RuntimeServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeBackendsParentNameServersName: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeInfo: t.procedure.output(ProcessInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyRuntimeMaps: t.procedure
    .input(v.object({ include_unmanaged: v.optional(v.boolean(), false) }))
    .output(MapsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeMapsName: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
    .output(MapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeMapsName: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        force_sync: v.optional(v.boolean(), false),
        body: MapEntriesSchema,
      }),
    )
    .output(MapEntriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeMapsName: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        forceDelete: v.optional(v.boolean()),
        force_sync: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeMapsParentNameEntries: t.procedure
    .input(v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
    .output(MapEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeMapsParentNameEntries: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        force_sync: v.optional(v.boolean(), false),
        body: MapEntriesSchema,
      }),
    )
    .output(MapEntriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeMapsParentNameEntries: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        force_sync: v.optional(v.boolean(), false),
        id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        key: v.optional(v.string()),
        value: v.optional(v.string()),
      }),
    )
    .output(MapEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeMapsParentNameEntriesId: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    )
    .output(MapEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeMapsParentNameEntriesId: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        force_sync: v.optional(v.boolean(), false),
        value: v.pipe(v.string(), v.description('Map value')),
      }),
    )
    .output(MapEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeMapsParentNameEntriesId: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        force_sync: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeSslCaFiles: t.procedure.output(SslCaFilesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServicesHaproxyRuntimeSslCaFiles: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyRuntimeSslCaFilesName: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
    .output(SslCaFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeSslCaFilesName: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeSslCaFilesName: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeSslCaFilesNameEntries: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
    .output(SslCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeSslCaFilesNameEntriesIndex: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        index: v.pipe(v.number(), v.integer(), v.minValue(0)),
      }),
    )
    .output(SslCertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeSslCerts: t.procedure.output(SslCertificatesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServicesHaproxyRuntimeSslCerts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyRuntimeSslCertsName: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
    .output(SslCertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeSslCertsName: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeSslCertsName: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeSslCrlFiles: t.procedure.output(SslCrlsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServicesHaproxyRuntimeSslCrlFiles: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyRuntimeSslCrlFilesName: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        index: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1)))),
      }),
    )
    .output(SslCrlEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeSslCrlFilesName: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeSslCrlFilesName: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeSslCrtLists: t.procedure.output(SslCrtListsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyRuntimeSslCrtListsEntries: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
    .output(SslCrtListEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeSslCrtListsEntries: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        file: v.optional(v.string()),
        line_number: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        sni_filter: v.optional(v.array(v.string())),
        ssl_bind_config: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeSslCrtListsEntries: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        cert_file: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        line_number: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1)))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeStickTables: t.procedure.output(StickTablesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyRuntimeStickTablesName: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
    .output(StickTableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeStickTablesParentNameEntries: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        filter: v.optional(v.pipe(v.string(), v.regex(/^[^\r\n;#]+$/))),
        key: v.optional(v.pipe(v.string(), v.regex(/^[^\r\n;#]+$/))),
        count: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(StickTableEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeStickTablesParentNameEntries: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        data_type: StickTableEntrySchema,
        key: v.pipe(v.string(), v.regex(/^[^\r\n;#]+$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySites: t.procedure
    .input(v.partial(v.object({ transaction_id: v.string() })))
    .output(SitesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySites: t.procedure
    .input(
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        farms: v.optional(
          v.array(
            v.object({
              balance: v.optional(BalanceSchema),
              cond: v.optional(v.picklist(['if', 'unless'])),
              cond_test: v.optional(v.string()),
              forwardfor: v.optional(ForwardforSchema),
              mode: v.optional(v.picklist(['http', 'tcp'])),
              name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
              servers: v.optional(v.array(ServerSchema)),
              use_as: v.picklist(['default', 'conditional']),
            }),
          ),
        ),
        name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
        service: v.optional(
          v.partial(
            v.object({
              http_connection_mode: v.picklist([
                'http-tunnel',
                'httpclose',
                'forced-close',
                'http-server-close',
                'http-keep-alive',
              ]),
              listeners: v.array(BindSchema),
              maxconn: v.nullable(v.pipe(v.number(), v.integer())),
              mode: v.picklist(['http', 'tcp']),
            }),
          ),
        ),
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySitesName: t.procedure
    .input(v.object({ name: v.string(), transaction_id: v.optional(v.string()) }))
    .output(SiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxySitesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
        farms: v.optional(
          v.array(
            v.object({
              balance: v.optional(BalanceSchema),
              cond: v.optional(v.picklist(['if', 'unless'])),
              cond_test: v.optional(v.string()),
              forwardfor: v.optional(ForwardforSchema),
              mode: v.optional(v.picklist(['http', 'tcp'])),
              name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
              servers: v.optional(v.array(ServerSchema)),
              use_as: v.picklist(['default', 'conditional']),
            }),
          ),
        ),
        service: v.optional(
          v.partial(
            v.object({
              http_connection_mode: v.picklist([
                'http-tunnel',
                'httpclose',
                'forced-close',
                'http-server-close',
                'http-keep-alive',
              ]),
              listeners: v.array(BindSchema),
              maxconn: v.nullable(v.pipe(v.number(), v.integer())),
              mode: v.picklist(['http', 'tcp']),
            }),
          ),
        ),
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySitesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoe: t.procedure.output(EndpointsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxySpoeParentNameVersion: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(v.pipe(v.number(), v.integer()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFiles: t.procedure.output(SpoeFilesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServicesHaproxySpoeSpoeFiles: t.procedure.output(v.string()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxySpoeSpoeFilesName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.partial(v.object({ data: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesName: t.procedure
    .input(v.object({ name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopes: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(SpoeScopesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySpoeSpoeFilesParentNameScopes: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        body: SpoeScopeSchema,
      }),
    )
    .output(SpoeScopeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesName: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        name: v.string(),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(SpoeScopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesParentNameScopesName: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgents: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(SpoeAgentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgents: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        async: v.optional(v.picklist(['enabled', 'disabled'])),
        'continue-on-error': v.optional(v.literal('enabled')),
        'dontlog-normal': v.optional(v.picklist(['enabled', 'disabled'])),
        'engine-name': v.optional(v.string()),
        'force-set-var': v.optional(v.literal('enabled')),
        groups: v.optional(v.string()),
        hello_timeout: v.optional(v.pipe(v.number(), v.integer())),
        idle_timeout: v.optional(v.pipe(v.number(), v.integer())),
        log: v.optional(LogTargetsSchema),
        'max-frame-size': v.optional(v.pipe(v.number(), v.integer())),
        'max-waiting-frames': v.optional(v.pipe(v.number(), v.integer())),
        maxconnrate: v.optional(v.pipe(v.number(), v.integer())),
        maxerrrate: v.optional(v.pipe(v.number(), v.integer())),
        messages: v.optional(v.string()),
        name: v.string(),
        'option_set-on-error': v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.]+$/))),
        'option_set-process-time': v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.]+$/))),
        'option_set-total-time': v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.]+$/))),
        'option_var-prefix': v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.]+$/))),
        pipelining: v.optional(v.picklist(['enabled', 'disabled'])),
        processing_timeout: v.optional(v.pipe(v.number(), v.integer())),
        'register-var-names': v.optional(v.string()),
        'send-frag-payload': v.optional(v.picklist(['enabled', 'disabled'])),
        'use-backend': v.optional(v.string()),
      }),
    )
    .output(SpoeAgentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsName: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(SpoeAgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsName: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        async: v.optional(v.picklist(['enabled', 'disabled'])),
        'continue-on-error': v.optional(v.literal('enabled')),
        'dontlog-normal': v.optional(v.picklist(['enabled', 'disabled'])),
        'engine-name': v.optional(v.string()),
        'force-set-var': v.optional(v.literal('enabled')),
        groups: v.optional(v.string()),
        hello_timeout: v.optional(v.pipe(v.number(), v.integer())),
        idle_timeout: v.optional(v.pipe(v.number(), v.integer())),
        log: v.optional(LogTargetsSchema),
        'max-frame-size': v.optional(v.pipe(v.number(), v.integer())),
        'max-waiting-frames': v.optional(v.pipe(v.number(), v.integer())),
        maxconnrate: v.optional(v.pipe(v.number(), v.integer())),
        maxerrrate: v.optional(v.pipe(v.number(), v.integer())),
        messages: v.optional(v.string()),
        'option_set-on-error': v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.]+$/))),
        'option_set-process-time': v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.]+$/))),
        'option_set-total-time': v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.]+$/))),
        'option_var-prefix': v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.]+$/))),
        pipelining: v.optional(v.picklist(['enabled', 'disabled'])),
        processing_timeout: v.optional(v.pipe(v.number(), v.integer())),
        'register-var-names': v.optional(v.string()),
        'send-frag-payload': v.optional(v.picklist(['enabled', 'disabled'])),
        'use-backend': v.optional(v.string()),
      }),
    )
    .output(SpoeAgentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsName: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroups: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(SpoeGroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroups: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        messages: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(SpoeGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsName: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(SpoeGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsName: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        messages: v.optional(v.string()),
      }),
    )
    .output(SpoeGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsName: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessages: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(SpoeMessagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessages: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        acl: v.optional(AclsSchema),
        args: v.optional(v.string()),
        event: v.optional(
          v.object({
            cond: v.optional(v.picklist(['if', 'unless'])),
            cond_test: v.optional(v.string()),
            name: v.picklist([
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
        name: v.string(),
      }),
    )
    .output(SpoeMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesName: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(SpoeMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesName: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        acl: v.optional(AclsSchema),
        args: v.optional(v.string()),
        event: v.optional(
          v.object({
            cond: v.optional(v.picklist(['if', 'unless'])),
            cond_test: v.optional(v.string()),
            name: v.picklist([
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
    )
    .output(SpoeMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesName: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameTransactions: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        status: v.optional(v.picklist(['failed', 'in_progress'])),
      }),
    )
    .output(SpoeTransactionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySpoeSpoeFilesParentNameTransactions: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        version: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(SpoeTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameTransactionsId: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.string(),
      }),
    )
    .output(SpoeTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxySpoeSpoeFilesParentNameTransactionsId: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.string(),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .output(SpoeTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesParentNameTransactionsId: t.procedure
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStats: t.procedure.output(EndpointsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyStatsNative: t.procedure
    .input(
      v.partial(
        v.object({
          type: v.picklist(['frontend', 'backend', 'server']),
          name: v.string(),
          parent: v.string(),
        }),
      ),
    )
    .output(NativeStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorage: t.procedure.output(EndpointsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyStorageGeneral: t.procedure.output(GeneralFilesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServicesHaproxyStorageGeneral: t.procedure.output(GeneralFileSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyStorageGeneralName: t.procedure
    .input(v.object({ name: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyStorageGeneralName: t.procedure
    .input(
      v.object({
        name: v.string(),
        skip_reload: v.optional(v.boolean(), false),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyStorageGeneralName: t.procedure
    .input(v.object({ name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageMaps: t.procedure.output(MapsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServicesHaproxyStorageMaps: t.procedure.output(MapSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyStorageMapsName: t.procedure.input(v.object({ name: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putServicesHaproxyStorageMapsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        skip_reload: v.optional(v.boolean(), false),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyStorageMapsName: t.procedure
    .input(v.object({ name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageSslCertificates: t.procedure.output(SslCertificatesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServicesHaproxyStorageSslCertificates: t.procedure
    .input(
      v.object({
        skip_reload: v.optional(v.boolean(), false),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .output(SslCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageSslCertificatesName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(SslCertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyStorageSslCertificatesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        skip_reload: v.optional(v.boolean(), false),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .output(SslCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyStorageSslCertificatesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        skip_reload: v.optional(v.boolean(), false),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageSslCrtLists: t.procedure.output(SslCrtListFilesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServicesHaproxyStorageSslCrtLists: t.procedure
    .input(v.object({ force_reload: v.optional(v.boolean(), false) }))
    .output(SslCrtListFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageSslCrtListsName: t.procedure
    .input(v.object({ name: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyStorageSslCrtListsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        skip_reload: v.optional(v.boolean(), false),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .output(SslCrtListFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyStorageSslCrtListsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        skip_reload: v.optional(v.boolean(), false),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageSslCrtListsNameEntries: t.procedure
    .input(v.object({ name: v.string() }))
    .output(SslCrtListEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyStorageSslCrtListsNameEntries: t.procedure
    .input(
      v.object({
        name: v.string(),
        force_reload: v.optional(v.boolean(), false),
        file: v.optional(v.string()),
        line_number: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        sni_filter: v.optional(v.array(v.string())),
        ssl_bind_config: v.optional(v.string()),
      }),
    )
    .output(SslCrtListEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyStorageSslCrtListsNameEntries: t.procedure
    .input(
      v.object({
        name: v.string(),
        certificate: v.string(),
        line_number: v.pipe(v.number(), v.integer(), v.minValue(0)),
        force_reload: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyTransactions: t.procedure
    .input(v.partial(v.object({ status: v.picklist(['failed', 'in_progress']) })))
    .output(TransactionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyTransactions: t.procedure
    .input(v.object({ version: v.pipe(v.number(), v.integer()) }))
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyTransactionsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyTransactionsId: t.procedure
    .input(v.object({ id: v.string(), force_reload: v.optional(v.boolean(), false) }))
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyTransactionsId: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
