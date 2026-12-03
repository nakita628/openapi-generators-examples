import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ transaction_id: z.string().exactOptional() }))
    .output(AcmeProvidersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationAcme: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        account_key: z
          .string()
          .meta({ description: 'Path where the the ACME account key is stored' })
          .exactOptional(),
        acme_provider: z
          .string()
          .meta({ description: 'DNS provider for the dns-01 challenge' })
          .exactOptional(),
        acme_vars: z
          .record(z.string(), z.string())
          .meta({
            description: 'List of variables passed to the dns-01 provider (typically API keys)',
          })
          .exactOptional(),
        bits: z
          .int()
          .nullable()
          .meta({
            description:
              'Number of bits used when generating an RSA certificate. Ignored when keytype is ECDSA (curves is used instead).',
          })
          .exactOptional(),
        challenge: z
          .enum(['http-01', 'dns-01', 'dns-persist-01'])
          .meta({ description: 'ACME challenge type.' })
          .exactOptional(),
        challenge_ready: z
          .array(z.enum(['cli', 'dns', 'none']))
          .min(1)
          .max(2)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'How to wait for the DNS propagation: either wait for a CLI event on\nthe runtime socket (useful with dataplaneapi), or let HAProxy query\nthe DNS TXT record by itself using the default resolvers, or both,\nor none at all.\n',
          })
          .exactOptional(),
        contact: z
          .string()
          .meta({ description: 'Contact email for the ACME account' })
          .exactOptional(),
        curves: z
          .string()
          .meta({ description: 'Curves used with the ECDSA key type' })
          .exactOptional(),
        directory: z
          .string()
          .regex(/^https:\/\/[^\s]+$/)
          .meta({
            description:
              "URL to the ACME provider's directory. For example:\nhttps://acme-staging-v02.api.letsencrypt.org/directory\n",
          }),
        dns_delay: z
          .int()
          .nullable()
          .meta({
            description: 'Delay before the first DNS resolution attempt and between retries.',
          })
          .exactOptional(),
        dns_timeout: z
          .int()
          .nullable()
          .meta({
            description:
              "Timeout before DNS propagation check fails when using 'dns' in 'challenge_ready'.",
          })
          .exactOptional(),
        eab_key_id: z
          .string()
          .meta({ description: 'Path where the EAB key id is stored' })
          .exactOptional(),
        eab_mac_alg: z
          .enum(['HS256', 'HS384', 'HS512'])
          .meta({ description: 'MAC algorithm used for EAB signing' })
          .exactOptional(),
        eab_mac_key: z
          .string()
          .meta({ description: 'Path where the EAB MAC key is stored' })
          .exactOptional(),
        keytype: z
          .enum(['RSA', 'ECDSA'])
          .meta({ description: 'Type of key to generate' })
          .exactOptional(),
        map: z
          .string()
          .meta({
            description: 'The map which will be used to store the ACME token (key) and thumbprint',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        name: z.string().meta({ description: "ACME provider's name" }),
        profile: z
          .string()
          .meta({
            description:
              "Request a specific certificate profile from the CA by including a 'profile'\nfield in the newOrder request (draft-ietf-acme-profiles). Profile names\nare CA-specific short identifiers (e.g. 'classic', 'shortlived').\n",
          })
          .exactOptional(),
        reuse_key: z
          .enum(['enabled', 'disabled'])
          .meta({ description: 'Try to reuse the private key instead of generating a new one.' })
          .exactOptional(),
      }),
    )
    .output(AcmeProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationAcmeName: t.procedure
    .input(z.object({ name: z.string(), transaction_id: z.string().exactOptional() }))
    .output(AcmeProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationAcmeName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        account_key: z
          .string()
          .meta({ description: 'Path where the the ACME account key is stored' })
          .exactOptional(),
        acme_provider: z
          .string()
          .meta({ description: 'DNS provider for the dns-01 challenge' })
          .exactOptional(),
        acme_vars: z
          .record(z.string(), z.string())
          .meta({
            description: 'List of variables passed to the dns-01 provider (typically API keys)',
          })
          .exactOptional(),
        bits: z
          .int()
          .nullable()
          .meta({
            description:
              'Number of bits used when generating an RSA certificate. Ignored when keytype is ECDSA (curves is used instead).',
          })
          .exactOptional(),
        challenge: z
          .enum(['http-01', 'dns-01', 'dns-persist-01'])
          .meta({ description: 'ACME challenge type.' })
          .exactOptional(),
        challenge_ready: z
          .array(z.enum(['cli', 'dns', 'none']))
          .min(1)
          .max(2)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'How to wait for the DNS propagation: either wait for a CLI event on\nthe runtime socket (useful with dataplaneapi), or let HAProxy query\nthe DNS TXT record by itself using the default resolvers, or both,\nor none at all.\n',
          })
          .exactOptional(),
        contact: z
          .string()
          .meta({ description: 'Contact email for the ACME account' })
          .exactOptional(),
        curves: z
          .string()
          .meta({ description: 'Curves used with the ECDSA key type' })
          .exactOptional(),
        directory: z
          .string()
          .regex(/^https:\/\/[^\s]+$/)
          .meta({
            description:
              "URL to the ACME provider's directory. For example:\nhttps://acme-staging-v02.api.letsencrypt.org/directory\n",
          }),
        dns_delay: z
          .int()
          .nullable()
          .meta({
            description: 'Delay before the first DNS resolution attempt and between retries.',
          })
          .exactOptional(),
        dns_timeout: z
          .int()
          .nullable()
          .meta({
            description:
              "Timeout before DNS propagation check fails when using 'dns' in 'challenge_ready'.",
          })
          .exactOptional(),
        eab_key_id: z
          .string()
          .meta({ description: 'Path where the EAB key id is stored' })
          .exactOptional(),
        eab_mac_alg: z
          .enum(['HS256', 'HS384', 'HS512'])
          .meta({ description: 'MAC algorithm used for EAB signing' })
          .exactOptional(),
        eab_mac_key: z
          .string()
          .meta({ description: 'Path where the EAB MAC key is stored' })
          .exactOptional(),
        keytype: z
          .enum(['RSA', 'ECDSA'])
          .meta({ description: 'Type of key to generate' })
          .exactOptional(),
        map: z
          .string()
          .meta({
            description: 'The map which will be used to store the ACME token (key) and thumbprint',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        profile: z
          .string()
          .meta({
            description:
              "Request a specific certificate profile from the CA by including a 'profile'\nfield in the newOrder request (draft-ietf-acme-profiles). Profile names\nare CA-specific short identifiers (e.g. 'classic', 'shortlived').\n",
          })
          .exactOptional(),
        reuse_key: z
          .enum(['enabled', 'disabled'])
          .meta({ description: 'Try to reuse the private key instead of generating a new one.' })
          .exactOptional(),
      }),
    )
    .output(AcmeProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationAcmeName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackends: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(BackendsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackends: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: BackendSchema,
      }),
    )
    .output(BackendSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(BackendSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: BackendSchema,
      }),
    )
    .output(BackendSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameAcls: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        acl_name: z.string().exactOptional(),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(AclsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameAcls: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: AclsSchema,
      }),
    )
    .output(AclsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameAclsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(AclSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameAclsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_name: z.string().regex(/^[^\s]+$/),
        criterion: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        value: z.string().exactOptional(),
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameAclsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_name: z.string().regex(/^[^\s]+$/),
        criterion: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        value: z.string().exactOptional(),
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameAclsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterConfigs: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(FilterConfigsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterConfigs: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: FilterConfigsSchema,
      }),
    )
    .output(FilterConfigsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(FilterConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        class: z.enum([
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
        default_limit: z
          .int()
          .meta({
            description:
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        default_period: z
          .int()
          .meta({
            description:
              'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
          })
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
        id: z
          .string()
          .regex(/^[A-Za-z0-9._-]+$/)
          .meta({
            description:
              'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
          })
          .exactOptional(),
        key: z
          .string()
          .meta({
            description:
              'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
          })
          .exactOptional(),
        limit: z
          .int()
          .meta({
            description:
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        lua_args: z
          .array(z.string())
          .meta({
            description:
              'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        min_size: z
          .int()
          .meta({
            description:
              'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        spoe_config: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        table: z
          .string()
          .meta({
            description:
              'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
          })
          .exactOptional(),
        trace_hexdump: z.boolean().exactOptional(),
        trace_max_fwd: z.int().nullable().exactOptional(),
        trace_quiet: z.boolean().exactOptional(),
        trace_rnd_forwarding: z.boolean().exactOptional(),
        trace_rnd_parsing: z.boolean().exactOptional(),
      }),
    )
    .output(FilterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        class: z.enum([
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
        default_limit: z
          .int()
          .meta({
            description:
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        default_period: z
          .int()
          .meta({
            description:
              'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
          })
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
        id: z
          .string()
          .regex(/^[A-Za-z0-9._-]+$/)
          .meta({
            description:
              'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
          })
          .exactOptional(),
        key: z
          .string()
          .meta({
            description:
              'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
          })
          .exactOptional(),
        limit: z
          .int()
          .meta({
            description:
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        lua_args: z
          .array(z.string())
          .meta({
            description:
              'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        min_size: z
          .int()
          .meta({
            description:
              'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        spoe_config: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        table: z
          .string()
          .meta({
            description:
              'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
          })
          .exactOptional(),
        trace_hexdump: z.boolean().exactOptional(),
        trace_max_fwd: z.int().nullable().exactOptional(),
        trace_quiet: z.boolean().exactOptional(),
        trace_rnd_forwarding: z.boolean().exactOptional(),
        trace_rnd_parsing: z.boolean().exactOptional(),
      }),
    )
    .output(FilterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(FilterRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: FilterRulesSchema,
      }),
    )
    .output(FilterRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(FilterRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        filters: z.array(FilterSelectorSchema).min(1),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        type: z.enum(['enable', 'disable']),
      }),
    )
    .output(FilterRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        filters: z.array(FilterSelectorSchema).min(1),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        type: z.enum(['enable', 'disable']),
      }),
    )
    .output(FilterRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterSequences: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(FilterSequencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterSequences: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: FilterSequencesSchema,
      }),
    )
    .output(FilterSequencesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(FilterSequenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        rules: z.array(FilterSequenceRuleSchema).min(1),
        side: z.enum(['global', 'request', 'response']),
      }),
    )
    .output(FilterSequenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        rules: z.array(FilterSequenceRuleSchema).min(1),
        side: z.enum(['global', 'request', 'response']),
      }),
    )
    .output(FilterSequenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilters: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(FiltersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilters: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: FiltersSchema,
      }),
    )
    .output(FiltersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFiltersIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(FilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFiltersIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        app_name: z
          .string()
          .regex(/^[^\s]+$/)
          .meta({ description: 'Name of the fcgi-app section this filter will use.' })
          .exactOptional(),
        bandwidth_limit_name: z
          .string()
          .regex(/^[^\s]+$/)
          .meta({
            description:
              "Filter name that will be used by 'set-bandwidth-limit' actions to reference a specific bandwidth limitation filter",
          })
          .exactOptional(),
        cache_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        default_limit: z
          .int()
          .meta({
            description:
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        default_period: z
          .int()
          .meta({
            description:
              'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
          })
          .exactOptional(),
        key: z
          .string()
          .meta({
            description:
              'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
          })
          .exactOptional(),
        limit: z
          .int()
          .meta({
            description:
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        lua_args: z
          .array(z.string())
          .meta({ description: 'Optional arguments passed to the Lua filter constructor.' })
          .exactOptional(),
        lua_name: z
          .string()
          .regex(/^[^\s]+$/)
          .meta({
            description:
              "Name of the Lua filter as registered by core.register_filter(), used in the 'filter lua.<name>' directive.",
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        min_size: z
          .int()
          .meta({
            description:
              'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        spoe_config: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        table: z
          .string()
          .meta({
            description:
              'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
          })
          .exactOptional(),
        trace_hexdump: z.boolean().exactOptional(),
        trace_max_fwd: z.int().nullable().exactOptional(),
        trace_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        trace_quiet: z.boolean().exactOptional(),
        trace_rnd_forwarding: z.boolean().exactOptional(),
        trace_rnd_parsing: z.boolean().exactOptional(),
        type: z.enum([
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
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        app_name: z
          .string()
          .regex(/^[^\s]+$/)
          .meta({ description: 'Name of the fcgi-app section this filter will use.' })
          .exactOptional(),
        bandwidth_limit_name: z
          .string()
          .regex(/^[^\s]+$/)
          .meta({
            description:
              "Filter name that will be used by 'set-bandwidth-limit' actions to reference a specific bandwidth limitation filter",
          })
          .exactOptional(),
        cache_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        default_limit: z
          .int()
          .meta({
            description:
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        default_period: z
          .int()
          .meta({
            description:
              'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
          })
          .exactOptional(),
        key: z
          .string()
          .meta({
            description:
              'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
          })
          .exactOptional(),
        limit: z
          .int()
          .meta({
            description:
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        lua_args: z
          .array(z.string())
          .meta({ description: 'Optional arguments passed to the Lua filter constructor.' })
          .exactOptional(),
        lua_name: z
          .string()
          .regex(/^[^\s]+$/)
          .meta({
            description:
              "Name of the Lua filter as registered by core.register_filter(), used in the 'filter lua.<name>' directive.",
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        min_size: z
          .int()
          .meta({
            description:
              'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        spoe_config: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        table: z
          .string()
          .meta({
            description:
              'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
          })
          .exactOptional(),
        trace_hexdump: z.boolean().exactOptional(),
        trace_max_fwd: z.int().nullable().exactOptional(),
        trace_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        trace_quiet: z.boolean().exactOptional(),
        trace_rnd_forwarding: z.boolean().exactOptional(),
        trace_rnd_parsing: z.boolean().exactOptional(),
        type: z.enum([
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
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpAfterResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: HttpAfterResponseRulesSchema,
      }),
    )
    .output(HttpAfterResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        acl_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        capture_id: z.int().nullable().exactOptional(),
        capture_len: z.int().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        hdr_expr: z.string().exactOptional(),
        hdr_format: z.string().exactOptional(),
        hdr_match: z.string().exactOptional(),
        hdr_method: z.string().exactOptional(),
        hdr_name: z.string().exactOptional(),
        hdr_prefix: z.string().exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        map_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_valuefmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        sc_expr: z.string().exactOptional(),
        sc_id: z.int().exactOptional(),
        sc_idx: z.int().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        status: z.int().min(100).max(999).exactOptional(),
        status_reason: z.string().exactOptional(),
        strict_mode: z.enum(['on', 'off']).exactOptional(),
        type: z.enum([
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
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        acl_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        capture_id: z.int().nullable().exactOptional(),
        capture_len: z.int().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        hdr_expr: z.string().exactOptional(),
        hdr_format: z.string().exactOptional(),
        hdr_match: z.string().exactOptional(),
        hdr_method: z.string().exactOptional(),
        hdr_name: z.string().exactOptional(),
        hdr_prefix: z.string().exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        map_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_valuefmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        sc_expr: z.string().exactOptional(),
        sc_id: z.int().exactOptional(),
        sc_idx: z.int().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        status: z.int().min(100).max(999).exactOptional(),
        status_reason: z.string().exactOptional(),
        strict_mode: z.enum(['on', 'off']).exactOptional(),
        type: z.enum([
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
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpChecks: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpChecks: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: HttpChecksSchema,
      }),
    )
    .output(HttpChecksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        addr: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        alpn: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        body: z.string().exactOptional(),
        body_log_format: z.string().exactOptional(),
        check_comment: z.string().exactOptional(),
        default: z.boolean().exactOptional(),
        error_status: z.enum(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']).exactOptional(),
        exclamation_mark: z.boolean().exactOptional(),
        headers: z.array(ReturnHeaderSchema).exactOptional(),
        linger: z.boolean().exactOptional(),
        match: z.enum(['status', 'rstatus', 'hdr', 'fhdr', 'string', 'rstring']).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        method: z
          .enum(['HEAD', 'PUT', 'POST', 'GET', 'TRACE', 'PATCH', 'DELETE', 'CONNECT', 'OPTIONS'])
          .exactOptional(),
        min_recv: z.int().nullable().exactOptional(),
        ok_status: z.enum(['L7OK', 'L7OKC', 'L6OK', 'L4OK']).exactOptional(),
        on_error: z.string().exactOptional(),
        on_success: z.string().exactOptional(),
        pattern: z.string().exactOptional(),
        port: z.int().min(1).max(65535).nullable().exactOptional(),
        port_string: z.string().exactOptional(),
        proto: z.string().exactOptional(),
        send_proxy: z.boolean().exactOptional(),
        sni: z.string().exactOptional(),
        ssl: z.boolean().exactOptional(),
        'status-code': z.string().exactOptional(),
        tout_status: z.enum(['L7TOUT', 'L6TOUT', 'L4TOUT']).exactOptional(),
        type: z.enum([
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
        uri: z.string().exactOptional(),
        uri_log_format: z.string().exactOptional(),
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        via_socks4: z.boolean().exactOptional(),
      }),
    )
    .output(HttpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        addr: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        alpn: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        body: z.string().exactOptional(),
        body_log_format: z.string().exactOptional(),
        check_comment: z.string().exactOptional(),
        default: z.boolean().exactOptional(),
        error_status: z.enum(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']).exactOptional(),
        exclamation_mark: z.boolean().exactOptional(),
        headers: z.array(ReturnHeaderSchema).exactOptional(),
        linger: z.boolean().exactOptional(),
        match: z.enum(['status', 'rstatus', 'hdr', 'fhdr', 'string', 'rstring']).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        method: z
          .enum(['HEAD', 'PUT', 'POST', 'GET', 'TRACE', 'PATCH', 'DELETE', 'CONNECT', 'OPTIONS'])
          .exactOptional(),
        min_recv: z.int().nullable().exactOptional(),
        ok_status: z.enum(['L7OK', 'L7OKC', 'L6OK', 'L4OK']).exactOptional(),
        on_error: z.string().exactOptional(),
        on_success: z.string().exactOptional(),
        pattern: z.string().exactOptional(),
        port: z.int().min(1).max(65535).nullable().exactOptional(),
        port_string: z.string().exactOptional(),
        proto: z.string().exactOptional(),
        send_proxy: z.boolean().exactOptional(),
        sni: z.string().exactOptional(),
        ssl: z.boolean().exactOptional(),
        'status-code': z.string().exactOptional(),
        tout_status: z.enum(['L7TOUT', 'L6TOUT', 'L4TOUT']).exactOptional(),
        type: z.enum([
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
        uri: z.string().exactOptional(),
        uri_log_format: z.string().exactOptional(),
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        via_socks4: z.boolean().exactOptional(),
      }),
    )
    .output(HttpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpErrorRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpErrorRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpErrorRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: HttpErrorRulesSchema,
      }),
    )
    .output(HttpErrorRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpErrorRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        return_content: z.string().exactOptional(),
        return_content_format: z
          .enum([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ])
          .exactOptional(),
        return_content_type: z.string().nullable().exactOptional(),
        return_hdrs: z.array(ReturnHeaderSchema).exactOptional(),
        status: z.union([
          z.literal(200),
          z.literal(400),
          z.literal(401),
          z.literal(403),
          z.literal(404),
          z.literal(405),
          z.literal(407),
          z.literal(408),
          z.literal(410),
          z.literal(413),
          z.literal(425),
          z.literal(429),
          z.literal(500),
          z.literal(501),
          z.literal(502),
          z.literal(503),
          z.literal(504),
        ]),
        type: z.literal('status'),
      }),
    )
    .output(HttpErrorRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        return_content: z.string().exactOptional(),
        return_content_format: z
          .enum([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ])
          .exactOptional(),
        return_content_type: z.string().nullable().exactOptional(),
        return_hdrs: z.array(ReturnHeaderSchema).exactOptional(),
        status: z.union([
          z.literal(200),
          z.literal(400),
          z.literal(401),
          z.literal(403),
          z.literal(404),
          z.literal(405),
          z.literal(407),
          z.literal(408),
          z.literal(410),
          z.literal(413),
          z.literal(425),
          z.literal(429),
          z.literal(500),
          z.literal(501),
          z.literal(502),
          z.literal(503),
          z.literal(504),
        ]),
        type: z.literal('status'),
      }),
    )
    .output(HttpErrorRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpRequestRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpRequestRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpRequestRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: HttpRequestRulesSchema,
      }),
    )
    .output(HttpRequestRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpRequestRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        acl_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        auth_realm: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        bandwidth_limit_limit: z.string().exactOptional(),
        bandwidth_limit_name: z.string().exactOptional(),
        bandwidth_limit_period: z.string().exactOptional(),
        cache_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        capture_id: z.int().nullable().exactOptional(),
        capture_len: z.int().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        deny_status: z.int().min(200).max(599).nullable().exactOptional(),
        expr: z.string().exactOptional(),
        hdr_expr: z.string().exactOptional(),
        hdr_format: z.string().exactOptional(),
        hdr_match: z.string().exactOptional(),
        hdr_method: z.string().exactOptional(),
        hdr_name: z.string().exactOptional(),
        hdr_prefix: z.string().exactOptional(),
        hint_format: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        hint_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        lua_action: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        lua_params: z.string().exactOptional(),
        map_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_valuefmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        mark_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        method_fmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        nice_value: z.int().min(-1024).max(1024).exactOptional(),
        no_early_hints: z.boolean().exactOptional(),
        normalizer: z
          .enum([
            'fragment-encode',
            'fragment-strip',
            'path-merge-slashes',
            'path-strip-dot',
            'path-strip-dotdot',
            'percent-decode-unreserved',
            'percent-to-uppercase',
            'query-sort-by-name',
          ])
          .exactOptional(),
        normalizer_full: z.boolean().exactOptional(),
        normalizer_strict: z.boolean().exactOptional(),
        path_fmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        path_match: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        protocol: z.enum(['ipv4', 'ipv6']).exactOptional(),
        'query-fmt': z.string().exactOptional(),
        redir_code: z
          .union([z.literal(301), z.literal(302), z.literal(303), z.literal(307), z.literal(308)])
          .nullable()
          .exactOptional(),
        redir_option: z.string().exactOptional(),
        redir_type: z.enum(['location', 'prefix', 'scheme']).exactOptional(),
        redir_value: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        resolvers: z.string().exactOptional(),
        return_content: z.string().exactOptional(),
        return_content_format: z
          .enum([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ])
          .exactOptional(),
        return_content_type: z.string().nullable().exactOptional(),
        return_hdrs: z.array(ReturnHeaderSchema).exactOptional(),
        return_status_code: z.int().min(200).max(599).nullable().exactOptional(),
        rst_ttl: z.int().exactOptional(),
        sc_expr: z.string().exactOptional(),
        sc_id: z.int().exactOptional(),
        sc_idx: z.int().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        service_name: z.string().exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_group: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        strict_mode: z.enum(['on', 'off']).exactOptional(),
        timeout: z.string().exactOptional(),
        timeout_type: z
          .enum(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel'])
          .exactOptional(),
        tos_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        track_sc_key: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        track_sc_stick_counter: z.int().nullable().exactOptional(),
        track_sc_table: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        type: z.enum([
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
        'uri-fmt': z.string().exactOptional(),
        'uri-match': z.string().exactOptional(),
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        wait_at_least: z.int().nullable().exactOptional(),
        wait_time: z.int().min(0).nullable().exactOptional(),
      }),
    )
    .output(HttpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        acl_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        auth_realm: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        bandwidth_limit_limit: z.string().exactOptional(),
        bandwidth_limit_name: z.string().exactOptional(),
        bandwidth_limit_period: z.string().exactOptional(),
        cache_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        capture_id: z.int().nullable().exactOptional(),
        capture_len: z.int().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        deny_status: z.int().min(200).max(599).nullable().exactOptional(),
        expr: z.string().exactOptional(),
        hdr_expr: z.string().exactOptional(),
        hdr_format: z.string().exactOptional(),
        hdr_match: z.string().exactOptional(),
        hdr_method: z.string().exactOptional(),
        hdr_name: z.string().exactOptional(),
        hdr_prefix: z.string().exactOptional(),
        hint_format: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        hint_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        lua_action: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        lua_params: z.string().exactOptional(),
        map_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_valuefmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        mark_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        method_fmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        nice_value: z.int().min(-1024).max(1024).exactOptional(),
        no_early_hints: z.boolean().exactOptional(),
        normalizer: z
          .enum([
            'fragment-encode',
            'fragment-strip',
            'path-merge-slashes',
            'path-strip-dot',
            'path-strip-dotdot',
            'percent-decode-unreserved',
            'percent-to-uppercase',
            'query-sort-by-name',
          ])
          .exactOptional(),
        normalizer_full: z.boolean().exactOptional(),
        normalizer_strict: z.boolean().exactOptional(),
        path_fmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        path_match: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        protocol: z.enum(['ipv4', 'ipv6']).exactOptional(),
        'query-fmt': z.string().exactOptional(),
        redir_code: z
          .union([z.literal(301), z.literal(302), z.literal(303), z.literal(307), z.literal(308)])
          .nullable()
          .exactOptional(),
        redir_option: z.string().exactOptional(),
        redir_type: z.enum(['location', 'prefix', 'scheme']).exactOptional(),
        redir_value: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        resolvers: z.string().exactOptional(),
        return_content: z.string().exactOptional(),
        return_content_format: z
          .enum([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ])
          .exactOptional(),
        return_content_type: z.string().nullable().exactOptional(),
        return_hdrs: z.array(ReturnHeaderSchema).exactOptional(),
        return_status_code: z.int().min(200).max(599).nullable().exactOptional(),
        rst_ttl: z.int().exactOptional(),
        sc_expr: z.string().exactOptional(),
        sc_id: z.int().exactOptional(),
        sc_idx: z.int().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        service_name: z.string().exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_group: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        strict_mode: z.enum(['on', 'off']).exactOptional(),
        timeout: z.string().exactOptional(),
        timeout_type: z
          .enum(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel'])
          .exactOptional(),
        tos_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        track_sc_key: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        track_sc_stick_counter: z.int().nullable().exactOptional(),
        track_sc_table: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        type: z.enum([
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
        'uri-fmt': z.string().exactOptional(),
        'uri-match': z.string().exactOptional(),
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        wait_at_least: z.int().nullable().exactOptional(),
        wait_time: z.int().min(0).nullable().exactOptional(),
      }),
    )
    .output(HttpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpResponseRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpResponseRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: HttpResponseRulesSchema,
      }),
    )
    .output(HttpResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        acl_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        bandwidth_limit_limit: z.string().exactOptional(),
        bandwidth_limit_name: z.string().exactOptional(),
        bandwidth_limit_period: z.string().exactOptional(),
        cache_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        capture_id: z.int().nullable().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        deny_status: z.int().min(200).max(599).nullable().exactOptional(),
        expr: z.string().exactOptional(),
        hdr_expr: z.string().exactOptional(),
        hdr_format: z.string().exactOptional(),
        hdr_match: z.string().exactOptional(),
        hdr_method: z.string().exactOptional(),
        hdr_name: z.string().exactOptional(),
        hdr_prefix: z.string().exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        lua_action: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        lua_params: z.string().exactOptional(),
        map_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_valuefmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        mark_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        nice_value: z.int().min(-1024).max(1024).exactOptional(),
        redir_code: z
          .union([z.literal(301), z.literal(302), z.literal(303), z.literal(307), z.literal(308)])
          .nullable()
          .exactOptional(),
        redir_option: z.string().exactOptional(),
        redir_type: z.enum(['location', 'prefix', 'scheme']).exactOptional(),
        redir_value: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        return_content: z.string().exactOptional(),
        return_content_format: z
          .enum([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ])
          .exactOptional(),
        return_content_type: z.string().nullable().exactOptional(),
        return_hdrs: z.array(ReturnHeaderSchema).exactOptional(),
        return_status_code: z.int().min(200).max(599).nullable().exactOptional(),
        rst_ttl: z.int().exactOptional(),
        sc_expr: z.string().exactOptional(),
        sc_id: z.int().exactOptional(),
        sc_idx: z.int().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_group: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        status: z.int().min(100).max(999).exactOptional(),
        status_reason: z.string().exactOptional(),
        strict_mode: z.enum(['on', 'off']).exactOptional(),
        timeout: z.string().exactOptional(),
        timeout_type: z
          .enum(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel'])
          .exactOptional(),
        tos_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        track_sc_key: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        track_sc_stick_counter: z.int().nullable().exactOptional(),
        track_sc_table: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        type: z.enum([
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
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        wait_at_least: z.int().nullable().exactOptional(),
        wait_time: z.int().min(0).nullable().exactOptional(),
      }),
    )
    .output(HttpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        acl_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        bandwidth_limit_limit: z.string().exactOptional(),
        bandwidth_limit_name: z.string().exactOptional(),
        bandwidth_limit_period: z.string().exactOptional(),
        cache_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        capture_id: z.int().nullable().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        deny_status: z.int().min(200).max(599).nullable().exactOptional(),
        expr: z.string().exactOptional(),
        hdr_expr: z.string().exactOptional(),
        hdr_format: z.string().exactOptional(),
        hdr_match: z.string().exactOptional(),
        hdr_method: z.string().exactOptional(),
        hdr_name: z.string().exactOptional(),
        hdr_prefix: z.string().exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        lua_action: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        lua_params: z.string().exactOptional(),
        map_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_valuefmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        mark_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        nice_value: z.int().min(-1024).max(1024).exactOptional(),
        redir_code: z
          .union([z.literal(301), z.literal(302), z.literal(303), z.literal(307), z.literal(308)])
          .nullable()
          .exactOptional(),
        redir_option: z.string().exactOptional(),
        redir_type: z.enum(['location', 'prefix', 'scheme']).exactOptional(),
        redir_value: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        return_content: z.string().exactOptional(),
        return_content_format: z
          .enum([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ])
          .exactOptional(),
        return_content_type: z.string().nullable().exactOptional(),
        return_hdrs: z.array(ReturnHeaderSchema).exactOptional(),
        return_status_code: z.int().min(200).max(599).nullable().exactOptional(),
        rst_ttl: z.int().exactOptional(),
        sc_expr: z.string().exactOptional(),
        sc_id: z.int().exactOptional(),
        sc_idx: z.int().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_group: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        status: z.int().min(100).max(999).exactOptional(),
        status_reason: z.string().exactOptional(),
        strict_mode: z.enum(['on', 'off']).exactOptional(),
        timeout: z.string().exactOptional(),
        timeout_type: z
          .enum(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel'])
          .exactOptional(),
        tos_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        track_sc_key: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        track_sc_stick_counter: z.int().nullable().exactOptional(),
        track_sc_table: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        type: z.enum([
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
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        wait_at_least: z.int().nullable().exactOptional(),
        wait_time: z.int().min(0).nullable().exactOptional(),
      }),
    )
    .output(HttpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameLogTargets: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(LogTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameLogTargets: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: LogTargetsSchema,
      }),
    )
    .output(LogTargetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(LogTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        address: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        facility: z
          .enum([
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
          ])
          .exactOptional(),
        format: z
          .enum(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw'])
          .exactOptional(),
        global: z.boolean().exactOptional(),
        length: z.int().exactOptional(),
        level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        minlevel: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        nolog: z.boolean().exactOptional(),
        profile: z.string().exactOptional(),
        sample_range: z.string().exactOptional(),
        sample_size: z.int().exactOptional(),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        address: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        facility: z
          .enum([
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
          ])
          .exactOptional(),
        format: z
          .enum(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw'])
          .exactOptional(),
        global: z.boolean().exactOptional(),
        length: z.int().exactOptional(),
        level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        minlevel: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        nolog: z.boolean().exactOptional(),
        profile: z.string().exactOptional(),
        sample_range: z.string().exactOptional(),
        sample_size: z.int().exactOptional(),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServerSwitchingRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(ServerSwitchingRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameServerSwitchingRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: ServerSwitchingRulesSchema,
      }),
    )
    .output(ServerSwitchingRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(ServerSwitchingRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        target_server: z.string().regex(/^[^\s]+$/),
      }),
    )
    .output(ServerSwitchingRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        target_server: z.string().regex(/^[^\s]+$/),
      }),
    )
    .output(ServerSwitchingRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServerTemplates: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(ServerTemplatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameServerTemplates: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: ServerTemplateSchema,
      }),
    )
    .output(ServerTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefix: t.procedure
    .input(
      z.object({
        prefix: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(ServerTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefix: t.procedure
    .input(
      z.object({
        prefix: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: ServerTemplateSchema,
      }),
    )
    .output(ServerTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefix: t.procedure
    .input(
      z.object({
        prefix: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServers: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(ServersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameServers: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: ServerSchema,
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServersName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(ServerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameServersName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: ServerSchema,
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameServersName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameStickRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(StickRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameStickRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: StickRulesSchema,
      }),
    )
    .output(StickRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameStickRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(StickRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameStickRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        pattern: z.string().regex(/^[^\s]+$/),
        table: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        type: z.enum(['match', 'on', 'store-request', 'store-response']),
      }),
    )
    .output(StickRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameStickRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        pattern: z.string().regex(/^[^\s]+$/),
        table: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        type: z.enum(['match', 'on', 'store-request', 'store-response']),
      }),
    )
    .output(StickRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameStickRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpChecks: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(TcpChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpChecks: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: TcpChecksSchema,
      }),
    )
    .output(TcpChecksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(TcpCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        action: z.enum([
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
        addr: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        alpn: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        check_comment: z.string().exactOptional(),
        data: z.string().exactOptional(),
        default: z.boolean().exactOptional(),
        error_status: z.enum(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']).exactOptional(),
        exclamation_mark: z.boolean().exactOptional(),
        fmt: z.string().exactOptional(),
        hex_fmt: z.string().exactOptional(),
        hex_string: z.string().exactOptional(),
        linger: z.boolean().exactOptional(),
        match: z
          .enum(['string', 'rstring', 'string-lf', 'binary', 'rbinary', 'binary-lf'])
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        min_recv: z.int().exactOptional(),
        ok_status: z.enum(['L7OK', 'L7OKC', 'L6OK', 'L4OK']).exactOptional(),
        on_error: z.string().exactOptional(),
        on_success: z.string().exactOptional(),
        pattern: z.string().exactOptional(),
        port: z.int().min(1).max(65535).nullable().exactOptional(),
        port_string: z.string().exactOptional(),
        proto: z.string().exactOptional(),
        send_proxy: z.boolean().exactOptional(),
        sni: z.string().exactOptional(),
        ssl: z.boolean().exactOptional(),
        'status-code': z.string().exactOptional(),
        tout_status: z.enum(['L7TOUT', 'L6TOUT', 'L4TOUT']).exactOptional(),
        var_expr: z.string().exactOptional(),
        var_fmt: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        via_socks4: z.boolean().exactOptional(),
      }),
    )
    .output(TcpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        action: z.enum([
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
        addr: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        alpn: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        check_comment: z.string().exactOptional(),
        data: z.string().exactOptional(),
        default: z.boolean().exactOptional(),
        error_status: z.enum(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']).exactOptional(),
        exclamation_mark: z.boolean().exactOptional(),
        fmt: z.string().exactOptional(),
        hex_fmt: z.string().exactOptional(),
        hex_string: z.string().exactOptional(),
        linger: z.boolean().exactOptional(),
        match: z
          .enum(['string', 'rstring', 'string-lf', 'binary', 'rbinary', 'binary-lf'])
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        min_recv: z.int().exactOptional(),
        ok_status: z.enum(['L7OK', 'L7OKC', 'L6OK', 'L4OK']).exactOptional(),
        on_error: z.string().exactOptional(),
        on_success: z.string().exactOptional(),
        pattern: z.string().exactOptional(),
        port: z.int().min(1).max(65535).nullable().exactOptional(),
        port_string: z.string().exactOptional(),
        proto: z.string().exactOptional(),
        send_proxy: z.boolean().exactOptional(),
        sni: z.string().exactOptional(),
        ssl: z.boolean().exactOptional(),
        'status-code': z.string().exactOptional(),
        tout_status: z.enum(['L7TOUT', 'L6TOUT', 'L4TOUT']).exactOptional(),
        var_expr: z.string().exactOptional(),
        var_fmt: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        via_socks4: z.boolean().exactOptional(),
      }),
    )
    .output(TcpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpRequestRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(TcpRequestRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpRequestRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: TcpRequestRulesSchema,
      }),
    )
    .output(TcpRequestRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(TcpRequestRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        action: z
          .enum([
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
          ])
          .exactOptional(),
        bandwidth_limit_limit: z.string().exactOptional(),
        bandwidth_limit_name: z.string().exactOptional(),
        bandwidth_limit_period: z.string().exactOptional(),
        capture_len: z.int().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        expr: z.string().exactOptional(),
        gpt_value: z.string().exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        lua_action: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        lua_params: z.string().exactOptional(),
        mark_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        nice_value: z.int().min(-1024).max(1024).exactOptional(),
        resolve_protocol: z.enum(['ipv4', 'ipv6']).exactOptional(),
        resolve_resolvers: z.string().exactOptional(),
        resolve_var: z.string().exactOptional(),
        rst_ttl: z.int().exactOptional(),
        sc_idx: z.string().exactOptional(),
        sc_inc_id: z.string().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        server_name: z.string().exactOptional(),
        service_name: z.string().exactOptional(),
        spoe_engine_name: z.string().exactOptional(),
        spoe_group_name: z.string().exactOptional(),
        switch_mode_proto: z.string().exactOptional(),
        timeout: z.int().nullable().exactOptional(),
        tos_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        track_key: z.string().exactOptional(),
        track_stick_counter: z.int().nullable().exactOptional(),
        track_table: z.string().exactOptional(),
        type: z.enum(['connection', 'content', 'inspect-delay', 'session']),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
      }),
    )
    .output(TcpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        action: z
          .enum([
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
          ])
          .exactOptional(),
        bandwidth_limit_limit: z.string().exactOptional(),
        bandwidth_limit_name: z.string().exactOptional(),
        bandwidth_limit_period: z.string().exactOptional(),
        capture_len: z.int().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        expr: z.string().exactOptional(),
        gpt_value: z.string().exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        lua_action: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        lua_params: z.string().exactOptional(),
        mark_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        nice_value: z.int().min(-1024).max(1024).exactOptional(),
        resolve_protocol: z.enum(['ipv4', 'ipv6']).exactOptional(),
        resolve_resolvers: z.string().exactOptional(),
        resolve_var: z.string().exactOptional(),
        rst_ttl: z.int().exactOptional(),
        sc_idx: z.string().exactOptional(),
        sc_inc_id: z.string().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        server_name: z.string().exactOptional(),
        service_name: z.string().exactOptional(),
        spoe_engine_name: z.string().exactOptional(),
        spoe_group_name: z.string().exactOptional(),
        switch_mode_proto: z.string().exactOptional(),
        timeout: z.int().nullable().exactOptional(),
        tos_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        track_key: z.string().exactOptional(),
        track_stick_counter: z.int().nullable().exactOptional(),
        track_table: z.string().exactOptional(),
        type: z.enum(['connection', 'content', 'inspect-delay', 'session']),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
      }),
    )
    .output(TcpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpResponseRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(TcpResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpResponseRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: TcpResponseRulesSchema,
      }),
    )
    .output(TcpResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(TcpResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        action: z
          .enum([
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
          ])
          .exactOptional(),
        bandwidth_limit_limit: z.string().exactOptional(),
        bandwidth_limit_name: z.string().exactOptional(),
        bandwidth_limit_period: z.string().exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        expr: z.string().exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        lua_action: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        lua_params: z.string().exactOptional(),
        mark_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        nice_value: z.int().min(-1024).max(1024).exactOptional(),
        rst_ttl: z.int().exactOptional(),
        sc_expr: z.string().exactOptional(),
        sc_id: z.int().exactOptional(),
        sc_idx: z.int().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_group: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        timeout: z.int().nullable().exactOptional(),
        tos_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        type: z.enum(['content', 'inspect-delay']),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
      }),
    )
    .output(TcpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        action: z
          .enum([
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
          ])
          .exactOptional(),
        bandwidth_limit_limit: z.string().exactOptional(),
        bandwidth_limit_name: z.string().exactOptional(),
        bandwidth_limit_period: z.string().exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        expr: z.string().exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        lua_action: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        lua_params: z.string().exactOptional(),
        mark_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        nice_value: z.int().min(-1024).max(1024).exactOptional(),
        rst_ttl: z.int().exactOptional(),
        sc_expr: z.string().exactOptional(),
        sc_id: z.int().exactOptional(),
        sc_idx: z.int().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_group: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        timeout: z.int().nullable().exactOptional(),
        tos_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        type: z.enum(['content', 'inspect-delay']),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
      }),
    )
    .output(TcpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCaches: t.procedure
    .input(z.object({ transaction_id: z.string().exactOptional() }))
    .output(CachesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationCaches: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        early_hints: z
          .object({
            mode: z.enum(['on', 'off', 'only']),
            ratio: z.int().min(1).max(99).nullable().exactOptional(),
          })
          .nullable()
          .exactOptional(),
        max_age: z.int().exactOptional(),
        max_object_size: z.int().exactOptional(),
        max_secondary_entries: z.int().exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        name: z.string().regex(/^[A-Za-z0-9-_.:]+$/),
        process_vary: z.boolean().nullable().exactOptional(),
        total_max_size: z.int().min(1).max(4095).exactOptional(),
      }),
    )
    .output(CacheSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCachesName: t.procedure
    .input(z.object({ name: z.string(), transaction_id: z.string().exactOptional() }))
    .output(CacheSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationCachesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        early_hints: z
          .object({
            mode: z.enum(['on', 'off', 'only']),
            ratio: z.int().min(1).max(99).nullable().exactOptional(),
          })
          .nullable()
          .exactOptional(),
        max_age: z.int().exactOptional(),
        max_object_size: z.int().exactOptional(),
        max_secondary_entries: z.int().exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        process_vary: z.boolean().nullable().exactOptional(),
        total_max_size: z.int().min(1).max(4095).exactOptional(),
      }),
    )
    .output(CacheSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationCachesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCrtStores: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(CrtStoresSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationCrtStores: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: CrtStoreSchema,
      }),
    )
    .output(CrtStoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoads: t.procedure
    .input(z.object({ crt_store: z.string(), transaction_id: z.string().exactOptional() }))
    .output(CrtLoadsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoads: t.procedure
    .input(
      z.object({
        crt_store: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acme: z.string().meta({ description: 'ACME section name to use' }).exactOptional(),
        alias: z.string().meta({ description: 'Certificate alias' }).exactOptional(),
        bits: z
          .int()
          .nullable()
          .meta({
            description:
              'Number of bits used with generate-dummy and the RSA key type (default 2048)',
          })
          .exactOptional(),
        certificate: z.string().meta({ description: 'Certificate filename' }),
        curves: z
          .string()
          .meta({
            description: 'Curves used with generate-dummy and the ECDSA key type (default P-384)',
          })
          .exactOptional(),
        domains: z
          .array(z.string())
          .meta({ description: 'List of domains used to generate the certificate with ACME' })
          .exactOptional(),
        generate_dummy: z
          .enum(['enabled', 'disabled'])
          .meta({
            description:
              'Generate a private key and self-signed certificate at configuration parsing time (default disabled)',
          })
          .exactOptional(),
        ips: z
          .array(z.string())
          .meta({ description: 'List of IP addresses included as IP SANs in the ACME certificate' })
          .exactOptional(),
        issuer: z.string().meta({ description: 'OCSP issuer filename' }).exactOptional(),
        jwt: z
          .enum(['enabled', 'disabled'])
          .meta({
            description:
              'Allow this certificate to be used for JWT validation or decryption (default disabled)',
          })
          .exactOptional(),
        key: z.string().meta({ description: 'Private key filename' }).exactOptional(),
        keytype: z
          .enum(['RSA', 'ECDSA'])
          .meta({ description: 'Private key type used with generate-dummy (default RSA)' })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        ocsp: z.string().meta({ description: 'OCSP response filename' }).exactOptional(),
        ocsp_update: z
          .enum(['enabled', 'disabled'])
          .meta({ description: 'Automatic OCSP response update' })
          .exactOptional(),
        sctl: z
          .string()
          .meta({ description: 'Signed Certificate Timestamp List filename' })
          .exactOptional(),
      }),
    )
    .output(CrtLoadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificate: t.procedure
    .input(
      z.object({
        crt_store: z.string(),
        certificate: z.string(),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(CrtLoadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificate: t.procedure
    .input(
      z.object({
        crt_store: z.string(),
        certificate: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acme: z.string().meta({ description: 'ACME section name to use' }).exactOptional(),
        alias: z.string().meta({ description: 'Certificate alias' }).exactOptional(),
        bits: z
          .int()
          .nullable()
          .meta({
            description:
              'Number of bits used with generate-dummy and the RSA key type (default 2048)',
          })
          .exactOptional(),
        curves: z
          .string()
          .meta({
            description: 'Curves used with generate-dummy and the ECDSA key type (default P-384)',
          })
          .exactOptional(),
        domains: z
          .array(z.string())
          .meta({ description: 'List of domains used to generate the certificate with ACME' })
          .exactOptional(),
        generate_dummy: z
          .enum(['enabled', 'disabled'])
          .meta({
            description:
              'Generate a private key and self-signed certificate at configuration parsing time (default disabled)',
          })
          .exactOptional(),
        ips: z
          .array(z.string())
          .meta({ description: 'List of IP addresses included as IP SANs in the ACME certificate' })
          .exactOptional(),
        issuer: z.string().meta({ description: 'OCSP issuer filename' }).exactOptional(),
        jwt: z
          .enum(['enabled', 'disabled'])
          .meta({
            description:
              'Allow this certificate to be used for JWT validation or decryption (default disabled)',
          })
          .exactOptional(),
        key: z.string().meta({ description: 'Private key filename' }).exactOptional(),
        keytype: z
          .enum(['RSA', 'ECDSA'])
          .meta({ description: 'Private key type used with generate-dummy (default RSA)' })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        ocsp: z.string().meta({ description: 'OCSP response filename' }).exactOptional(),
        ocsp_update: z
          .enum(['enabled', 'disabled'])
          .meta({ description: 'Automatic OCSP response update' })
          .exactOptional(),
        sctl: z
          .string()
          .meta({ description: 'Signed Certificate Timestamp List filename' })
          .exactOptional(),
      }),
    )
    .output(CrtLoadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificate: t.procedure
    .input(
      z.object({
        crt_store: z.string(),
        certificate: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCrtStoresName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(CrtStoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationCrtStoresName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: CrtStoreSchema,
      }),
    )
    .output(CrtStoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationCrtStoresName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaults: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(DefaultsSectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaults: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: DefaultsSchema,
      }),
    )
    .output(DefaultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaults: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: DefaultsSchema,
      }),
    )
    .output(DefaultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(DefaultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: DefaultsSchema,
      }),
    )
    .output(DefaultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameAcls: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        acl_name: z.string().exactOptional(),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(AclsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameAcls: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: AclsSchema,
      }),
    )
    .output(AclsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameAclsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(AclSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameAclsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_name: z.string().regex(/^[^\s]+$/),
        criterion: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        value: z.string().exactOptional(),
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameAclsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_name: z.string().regex(/^[^\s]+$/),
        criterion: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        value: z.string().exactOptional(),
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameAclsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterConfigs: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(FilterConfigsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterConfigs: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: FilterConfigsSchema,
      }),
    )
    .output(FilterConfigsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(FilterConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        class: z.enum([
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
        default_limit: z
          .int()
          .meta({
            description:
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        default_period: z
          .int()
          .meta({
            description:
              'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
          })
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
        id: z
          .string()
          .regex(/^[A-Za-z0-9._-]+$/)
          .meta({
            description:
              'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
          })
          .exactOptional(),
        key: z
          .string()
          .meta({
            description:
              'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
          })
          .exactOptional(),
        limit: z
          .int()
          .meta({
            description:
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        lua_args: z
          .array(z.string())
          .meta({
            description:
              'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        min_size: z
          .int()
          .meta({
            description:
              'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        spoe_config: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        table: z
          .string()
          .meta({
            description:
              'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
          })
          .exactOptional(),
        trace_hexdump: z.boolean().exactOptional(),
        trace_max_fwd: z.int().nullable().exactOptional(),
        trace_quiet: z.boolean().exactOptional(),
        trace_rnd_forwarding: z.boolean().exactOptional(),
        trace_rnd_parsing: z.boolean().exactOptional(),
      }),
    )
    .output(FilterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        class: z.enum([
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
        default_limit: z
          .int()
          .meta({
            description:
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        default_period: z
          .int()
          .meta({
            description:
              'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
          })
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
        id: z
          .string()
          .regex(/^[A-Za-z0-9._-]+$/)
          .meta({
            description:
              'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
          })
          .exactOptional(),
        key: z
          .string()
          .meta({
            description:
              'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
          })
          .exactOptional(),
        limit: z
          .int()
          .meta({
            description:
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        lua_args: z
          .array(z.string())
          .meta({
            description:
              'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        min_size: z
          .int()
          .meta({
            description:
              'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        spoe_config: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        table: z
          .string()
          .meta({
            description:
              'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
          })
          .exactOptional(),
        trace_hexdump: z.boolean().exactOptional(),
        trace_max_fwd: z.int().nullable().exactOptional(),
        trace_quiet: z.boolean().exactOptional(),
        trace_rnd_forwarding: z.boolean().exactOptional(),
        trace_rnd_parsing: z.boolean().exactOptional(),
      }),
    )
    .output(FilterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(FilterRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: FilterRulesSchema,
      }),
    )
    .output(FilterRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(FilterRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        filters: z.array(FilterSelectorSchema).min(1),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        type: z.enum(['enable', 'disable']),
      }),
    )
    .output(FilterRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        filters: z.array(FilterSelectorSchema).min(1),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        type: z.enum(['enable', 'disable']),
      }),
    )
    .output(FilterRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterSequences: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(FilterSequencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterSequences: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: FilterSequencesSchema,
      }),
    )
    .output(FilterSequencesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(FilterSequenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        rules: z.array(FilterSequenceRuleSchema).min(1),
        side: z.enum(['global', 'request', 'response']),
      }),
    )
    .output(FilterSequenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        rules: z.array(FilterSequenceRuleSchema).min(1),
        side: z.enum(['global', 'request', 'response']),
      }),
    )
    .output(FilterSequenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpAfterResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: HttpAfterResponseRulesSchema,
      }),
    )
    .output(HttpAfterResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        acl_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        capture_id: z.int().nullable().exactOptional(),
        capture_len: z.int().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        hdr_expr: z.string().exactOptional(),
        hdr_format: z.string().exactOptional(),
        hdr_match: z.string().exactOptional(),
        hdr_method: z.string().exactOptional(),
        hdr_name: z.string().exactOptional(),
        hdr_prefix: z.string().exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        map_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_valuefmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        sc_expr: z.string().exactOptional(),
        sc_id: z.int().exactOptional(),
        sc_idx: z.int().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        status: z.int().min(100).max(999).exactOptional(),
        status_reason: z.string().exactOptional(),
        strict_mode: z.enum(['on', 'off']).exactOptional(),
        type: z.enum([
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
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        acl_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        capture_id: z.int().nullable().exactOptional(),
        capture_len: z.int().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        hdr_expr: z.string().exactOptional(),
        hdr_format: z.string().exactOptional(),
        hdr_match: z.string().exactOptional(),
        hdr_method: z.string().exactOptional(),
        hdr_name: z.string().exactOptional(),
        hdr_prefix: z.string().exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        map_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_valuefmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        sc_expr: z.string().exactOptional(),
        sc_id: z.int().exactOptional(),
        sc_idx: z.int().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        status: z.int().min(100).max(999).exactOptional(),
        status_reason: z.string().exactOptional(),
        strict_mode: z.enum(['on', 'off']).exactOptional(),
        type: z.enum([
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
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpChecks: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpChecks: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: HttpChecksSchema,
      }),
    )
    .output(HttpChecksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        addr: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        alpn: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        body: z.string().exactOptional(),
        body_log_format: z.string().exactOptional(),
        check_comment: z.string().exactOptional(),
        default: z.boolean().exactOptional(),
        error_status: z.enum(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']).exactOptional(),
        exclamation_mark: z.boolean().exactOptional(),
        headers: z.array(ReturnHeaderSchema).exactOptional(),
        linger: z.boolean().exactOptional(),
        match: z.enum(['status', 'rstatus', 'hdr', 'fhdr', 'string', 'rstring']).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        method: z
          .enum(['HEAD', 'PUT', 'POST', 'GET', 'TRACE', 'PATCH', 'DELETE', 'CONNECT', 'OPTIONS'])
          .exactOptional(),
        min_recv: z.int().nullable().exactOptional(),
        ok_status: z.enum(['L7OK', 'L7OKC', 'L6OK', 'L4OK']).exactOptional(),
        on_error: z.string().exactOptional(),
        on_success: z.string().exactOptional(),
        pattern: z.string().exactOptional(),
        port: z.int().min(1).max(65535).nullable().exactOptional(),
        port_string: z.string().exactOptional(),
        proto: z.string().exactOptional(),
        send_proxy: z.boolean().exactOptional(),
        sni: z.string().exactOptional(),
        ssl: z.boolean().exactOptional(),
        'status-code': z.string().exactOptional(),
        tout_status: z.enum(['L7TOUT', 'L6TOUT', 'L4TOUT']).exactOptional(),
        type: z.enum([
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
        uri: z.string().exactOptional(),
        uri_log_format: z.string().exactOptional(),
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        via_socks4: z.boolean().exactOptional(),
      }),
    )
    .output(HttpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        addr: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        alpn: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        body: z.string().exactOptional(),
        body_log_format: z.string().exactOptional(),
        check_comment: z.string().exactOptional(),
        default: z.boolean().exactOptional(),
        error_status: z.enum(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']).exactOptional(),
        exclamation_mark: z.boolean().exactOptional(),
        headers: z.array(ReturnHeaderSchema).exactOptional(),
        linger: z.boolean().exactOptional(),
        match: z.enum(['status', 'rstatus', 'hdr', 'fhdr', 'string', 'rstring']).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        method: z
          .enum(['HEAD', 'PUT', 'POST', 'GET', 'TRACE', 'PATCH', 'DELETE', 'CONNECT', 'OPTIONS'])
          .exactOptional(),
        min_recv: z.int().nullable().exactOptional(),
        ok_status: z.enum(['L7OK', 'L7OKC', 'L6OK', 'L4OK']).exactOptional(),
        on_error: z.string().exactOptional(),
        on_success: z.string().exactOptional(),
        pattern: z.string().exactOptional(),
        port: z.int().min(1).max(65535).nullable().exactOptional(),
        port_string: z.string().exactOptional(),
        proto: z.string().exactOptional(),
        send_proxy: z.boolean().exactOptional(),
        sni: z.string().exactOptional(),
        ssl: z.boolean().exactOptional(),
        'status-code': z.string().exactOptional(),
        tout_status: z.enum(['L7TOUT', 'L6TOUT', 'L4TOUT']).exactOptional(),
        type: z.enum([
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
        uri: z.string().exactOptional(),
        uri_log_format: z.string().exactOptional(),
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        via_socks4: z.boolean().exactOptional(),
      }),
    )
    .output(HttpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpErrorRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpErrorRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpErrorRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: HttpErrorRulesSchema,
      }),
    )
    .output(HttpErrorRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpErrorRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        return_content: z.string().exactOptional(),
        return_content_format: z
          .enum([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ])
          .exactOptional(),
        return_content_type: z.string().nullable().exactOptional(),
        return_hdrs: z.array(ReturnHeaderSchema).exactOptional(),
        status: z.union([
          z.literal(200),
          z.literal(400),
          z.literal(401),
          z.literal(403),
          z.literal(404),
          z.literal(405),
          z.literal(407),
          z.literal(408),
          z.literal(410),
          z.literal(413),
          z.literal(425),
          z.literal(429),
          z.literal(500),
          z.literal(501),
          z.literal(502),
          z.literal(503),
          z.literal(504),
        ]),
        type: z.literal('status'),
      }),
    )
    .output(HttpErrorRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        return_content: z.string().exactOptional(),
        return_content_format: z
          .enum([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ])
          .exactOptional(),
        return_content_type: z.string().nullable().exactOptional(),
        return_hdrs: z.array(ReturnHeaderSchema).exactOptional(),
        status: z.union([
          z.literal(200),
          z.literal(400),
          z.literal(401),
          z.literal(403),
          z.literal(404),
          z.literal(405),
          z.literal(407),
          z.literal(408),
          z.literal(410),
          z.literal(413),
          z.literal(425),
          z.literal(429),
          z.literal(500),
          z.literal(501),
          z.literal(502),
          z.literal(503),
          z.literal(504),
        ]),
        type: z.literal('status'),
      }),
    )
    .output(HttpErrorRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpRequestRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpRequestRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpRequestRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: HttpRequestRulesSchema,
      }),
    )
    .output(HttpRequestRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpRequestRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        acl_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        auth_realm: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        bandwidth_limit_limit: z.string().exactOptional(),
        bandwidth_limit_name: z.string().exactOptional(),
        bandwidth_limit_period: z.string().exactOptional(),
        cache_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        capture_id: z.int().nullable().exactOptional(),
        capture_len: z.int().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        deny_status: z.int().min(200).max(599).nullable().exactOptional(),
        expr: z.string().exactOptional(),
        hdr_expr: z.string().exactOptional(),
        hdr_format: z.string().exactOptional(),
        hdr_match: z.string().exactOptional(),
        hdr_method: z.string().exactOptional(),
        hdr_name: z.string().exactOptional(),
        hdr_prefix: z.string().exactOptional(),
        hint_format: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        hint_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        lua_action: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        lua_params: z.string().exactOptional(),
        map_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_valuefmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        mark_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        method_fmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        nice_value: z.int().min(-1024).max(1024).exactOptional(),
        no_early_hints: z.boolean().exactOptional(),
        normalizer: z
          .enum([
            'fragment-encode',
            'fragment-strip',
            'path-merge-slashes',
            'path-strip-dot',
            'path-strip-dotdot',
            'percent-decode-unreserved',
            'percent-to-uppercase',
            'query-sort-by-name',
          ])
          .exactOptional(),
        normalizer_full: z.boolean().exactOptional(),
        normalizer_strict: z.boolean().exactOptional(),
        path_fmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        path_match: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        protocol: z.enum(['ipv4', 'ipv6']).exactOptional(),
        'query-fmt': z.string().exactOptional(),
        redir_code: z
          .union([z.literal(301), z.literal(302), z.literal(303), z.literal(307), z.literal(308)])
          .nullable()
          .exactOptional(),
        redir_option: z.string().exactOptional(),
        redir_type: z.enum(['location', 'prefix', 'scheme']).exactOptional(),
        redir_value: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        resolvers: z.string().exactOptional(),
        return_content: z.string().exactOptional(),
        return_content_format: z
          .enum([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ])
          .exactOptional(),
        return_content_type: z.string().nullable().exactOptional(),
        return_hdrs: z.array(ReturnHeaderSchema).exactOptional(),
        return_status_code: z.int().min(200).max(599).nullable().exactOptional(),
        rst_ttl: z.int().exactOptional(),
        sc_expr: z.string().exactOptional(),
        sc_id: z.int().exactOptional(),
        sc_idx: z.int().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        service_name: z.string().exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_group: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        strict_mode: z.enum(['on', 'off']).exactOptional(),
        timeout: z.string().exactOptional(),
        timeout_type: z
          .enum(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel'])
          .exactOptional(),
        tos_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        track_sc_key: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        track_sc_stick_counter: z.int().nullable().exactOptional(),
        track_sc_table: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        type: z.enum([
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
        'uri-fmt': z.string().exactOptional(),
        'uri-match': z.string().exactOptional(),
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        wait_at_least: z.int().nullable().exactOptional(),
        wait_time: z.int().min(0).nullable().exactOptional(),
      }),
    )
    .output(HttpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        acl_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        auth_realm: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        bandwidth_limit_limit: z.string().exactOptional(),
        bandwidth_limit_name: z.string().exactOptional(),
        bandwidth_limit_period: z.string().exactOptional(),
        cache_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        capture_id: z.int().nullable().exactOptional(),
        capture_len: z.int().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        deny_status: z.int().min(200).max(599).nullable().exactOptional(),
        expr: z.string().exactOptional(),
        hdr_expr: z.string().exactOptional(),
        hdr_format: z.string().exactOptional(),
        hdr_match: z.string().exactOptional(),
        hdr_method: z.string().exactOptional(),
        hdr_name: z.string().exactOptional(),
        hdr_prefix: z.string().exactOptional(),
        hint_format: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        hint_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        lua_action: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        lua_params: z.string().exactOptional(),
        map_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_valuefmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        mark_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        method_fmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        nice_value: z.int().min(-1024).max(1024).exactOptional(),
        no_early_hints: z.boolean().exactOptional(),
        normalizer: z
          .enum([
            'fragment-encode',
            'fragment-strip',
            'path-merge-slashes',
            'path-strip-dot',
            'path-strip-dotdot',
            'percent-decode-unreserved',
            'percent-to-uppercase',
            'query-sort-by-name',
          ])
          .exactOptional(),
        normalizer_full: z.boolean().exactOptional(),
        normalizer_strict: z.boolean().exactOptional(),
        path_fmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        path_match: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        protocol: z.enum(['ipv4', 'ipv6']).exactOptional(),
        'query-fmt': z.string().exactOptional(),
        redir_code: z
          .union([z.literal(301), z.literal(302), z.literal(303), z.literal(307), z.literal(308)])
          .nullable()
          .exactOptional(),
        redir_option: z.string().exactOptional(),
        redir_type: z.enum(['location', 'prefix', 'scheme']).exactOptional(),
        redir_value: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        resolvers: z.string().exactOptional(),
        return_content: z.string().exactOptional(),
        return_content_format: z
          .enum([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ])
          .exactOptional(),
        return_content_type: z.string().nullable().exactOptional(),
        return_hdrs: z.array(ReturnHeaderSchema).exactOptional(),
        return_status_code: z.int().min(200).max(599).nullable().exactOptional(),
        rst_ttl: z.int().exactOptional(),
        sc_expr: z.string().exactOptional(),
        sc_id: z.int().exactOptional(),
        sc_idx: z.int().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        service_name: z.string().exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_group: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        strict_mode: z.enum(['on', 'off']).exactOptional(),
        timeout: z.string().exactOptional(),
        timeout_type: z
          .enum(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel'])
          .exactOptional(),
        tos_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        track_sc_key: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        track_sc_stick_counter: z.int().nullable().exactOptional(),
        track_sc_table: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        type: z.enum([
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
        'uri-fmt': z.string().exactOptional(),
        'uri-match': z.string().exactOptional(),
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        wait_at_least: z.int().nullable().exactOptional(),
        wait_time: z.int().min(0).nullable().exactOptional(),
      }),
    )
    .output(HttpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpResponseRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpResponseRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: HttpResponseRulesSchema,
      }),
    )
    .output(HttpResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        acl_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        bandwidth_limit_limit: z.string().exactOptional(),
        bandwidth_limit_name: z.string().exactOptional(),
        bandwidth_limit_period: z.string().exactOptional(),
        cache_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        capture_id: z.int().nullable().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        deny_status: z.int().min(200).max(599).nullable().exactOptional(),
        expr: z.string().exactOptional(),
        hdr_expr: z.string().exactOptional(),
        hdr_format: z.string().exactOptional(),
        hdr_match: z.string().exactOptional(),
        hdr_method: z.string().exactOptional(),
        hdr_name: z.string().exactOptional(),
        hdr_prefix: z.string().exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        lua_action: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        lua_params: z.string().exactOptional(),
        map_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_valuefmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        mark_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        nice_value: z.int().min(-1024).max(1024).exactOptional(),
        redir_code: z
          .union([z.literal(301), z.literal(302), z.literal(303), z.literal(307), z.literal(308)])
          .nullable()
          .exactOptional(),
        redir_option: z.string().exactOptional(),
        redir_type: z.enum(['location', 'prefix', 'scheme']).exactOptional(),
        redir_value: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        return_content: z.string().exactOptional(),
        return_content_format: z
          .enum([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ])
          .exactOptional(),
        return_content_type: z.string().nullable().exactOptional(),
        return_hdrs: z.array(ReturnHeaderSchema).exactOptional(),
        return_status_code: z.int().min(200).max(599).nullable().exactOptional(),
        rst_ttl: z.int().exactOptional(),
        sc_expr: z.string().exactOptional(),
        sc_id: z.int().exactOptional(),
        sc_idx: z.int().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_group: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        status: z.int().min(100).max(999).exactOptional(),
        status_reason: z.string().exactOptional(),
        strict_mode: z.enum(['on', 'off']).exactOptional(),
        timeout: z.string().exactOptional(),
        timeout_type: z
          .enum(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel'])
          .exactOptional(),
        tos_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        track_sc_key: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        track_sc_stick_counter: z.int().nullable().exactOptional(),
        track_sc_table: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        type: z.enum([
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
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        wait_at_least: z.int().nullable().exactOptional(),
        wait_time: z.int().min(0).nullable().exactOptional(),
      }),
    )
    .output(HttpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        acl_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        bandwidth_limit_limit: z.string().exactOptional(),
        bandwidth_limit_name: z.string().exactOptional(),
        bandwidth_limit_period: z.string().exactOptional(),
        cache_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        capture_id: z.int().nullable().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        deny_status: z.int().min(200).max(599).nullable().exactOptional(),
        expr: z.string().exactOptional(),
        hdr_expr: z.string().exactOptional(),
        hdr_format: z.string().exactOptional(),
        hdr_match: z.string().exactOptional(),
        hdr_method: z.string().exactOptional(),
        hdr_name: z.string().exactOptional(),
        hdr_prefix: z.string().exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        lua_action: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        lua_params: z.string().exactOptional(),
        map_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_valuefmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        mark_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        nice_value: z.int().min(-1024).max(1024).exactOptional(),
        redir_code: z
          .union([z.literal(301), z.literal(302), z.literal(303), z.literal(307), z.literal(308)])
          .nullable()
          .exactOptional(),
        redir_option: z.string().exactOptional(),
        redir_type: z.enum(['location', 'prefix', 'scheme']).exactOptional(),
        redir_value: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        return_content: z.string().exactOptional(),
        return_content_format: z
          .enum([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ])
          .exactOptional(),
        return_content_type: z.string().nullable().exactOptional(),
        return_hdrs: z.array(ReturnHeaderSchema).exactOptional(),
        return_status_code: z.int().min(200).max(599).nullable().exactOptional(),
        rst_ttl: z.int().exactOptional(),
        sc_expr: z.string().exactOptional(),
        sc_id: z.int().exactOptional(),
        sc_idx: z.int().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_group: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        status: z.int().min(100).max(999).exactOptional(),
        status_reason: z.string().exactOptional(),
        strict_mode: z.enum(['on', 'off']).exactOptional(),
        timeout: z.string().exactOptional(),
        timeout_type: z
          .enum(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel'])
          .exactOptional(),
        tos_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        track_sc_key: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        track_sc_stick_counter: z.int().nullable().exactOptional(),
        track_sc_table: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        type: z.enum([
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
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        wait_at_least: z.int().nullable().exactOptional(),
        wait_time: z.int().min(0).nullable().exactOptional(),
      }),
    )
    .output(HttpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameLogTargets: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(LogTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameLogTargets: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: LogTargetsSchema,
      }),
    )
    .output(LogTargetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(LogTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        address: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        facility: z
          .enum([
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
          ])
          .exactOptional(),
        format: z
          .enum(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw'])
          .exactOptional(),
        global: z.boolean().exactOptional(),
        length: z.int().exactOptional(),
        level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        minlevel: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        nolog: z.boolean().exactOptional(),
        profile: z.string().exactOptional(),
        sample_range: z.string().exactOptional(),
        sample_size: z.int().exactOptional(),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        address: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        facility: z
          .enum([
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
          ])
          .exactOptional(),
        format: z
          .enum(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw'])
          .exactOptional(),
        global: z.boolean().exactOptional(),
        length: z.int().exactOptional(),
        level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        minlevel: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        nolog: z.boolean().exactOptional(),
        profile: z.string().exactOptional(),
        sample_range: z.string().exactOptional(),
        sample_size: z.int().exactOptional(),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameQuicInitialRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(QuicInitialRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameQuicInitialRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: QuicInitialRulesSchema,
      }),
    )
    .output(QuicInitialRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(QuicInitialRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        type: z.enum(['reject', 'accept', 'send-retry', 'dgram-drop', 'do-log']),
      }),
    )
    .output(QuicInitialRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        type: z.enum(['reject', 'accept', 'send-retry', 'dgram-drop', 'do-log']),
      }),
    )
    .output(QuicInitialRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpChecks: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(TcpChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpChecks: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: TcpChecksSchema,
      }),
    )
    .output(TcpChecksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(TcpCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        action: z.enum([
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
        addr: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        alpn: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        check_comment: z.string().exactOptional(),
        data: z.string().exactOptional(),
        default: z.boolean().exactOptional(),
        error_status: z.enum(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']).exactOptional(),
        exclamation_mark: z.boolean().exactOptional(),
        fmt: z.string().exactOptional(),
        hex_fmt: z.string().exactOptional(),
        hex_string: z.string().exactOptional(),
        linger: z.boolean().exactOptional(),
        match: z
          .enum(['string', 'rstring', 'string-lf', 'binary', 'rbinary', 'binary-lf'])
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        min_recv: z.int().exactOptional(),
        ok_status: z.enum(['L7OK', 'L7OKC', 'L6OK', 'L4OK']).exactOptional(),
        on_error: z.string().exactOptional(),
        on_success: z.string().exactOptional(),
        pattern: z.string().exactOptional(),
        port: z.int().min(1).max(65535).nullable().exactOptional(),
        port_string: z.string().exactOptional(),
        proto: z.string().exactOptional(),
        send_proxy: z.boolean().exactOptional(),
        sni: z.string().exactOptional(),
        ssl: z.boolean().exactOptional(),
        'status-code': z.string().exactOptional(),
        tout_status: z.enum(['L7TOUT', 'L6TOUT', 'L4TOUT']).exactOptional(),
        var_expr: z.string().exactOptional(),
        var_fmt: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        via_socks4: z.boolean().exactOptional(),
      }),
    )
    .output(TcpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        action: z.enum([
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
        addr: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        alpn: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        check_comment: z.string().exactOptional(),
        data: z.string().exactOptional(),
        default: z.boolean().exactOptional(),
        error_status: z.enum(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']).exactOptional(),
        exclamation_mark: z.boolean().exactOptional(),
        fmt: z.string().exactOptional(),
        hex_fmt: z.string().exactOptional(),
        hex_string: z.string().exactOptional(),
        linger: z.boolean().exactOptional(),
        match: z
          .enum(['string', 'rstring', 'string-lf', 'binary', 'rbinary', 'binary-lf'])
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        min_recv: z.int().exactOptional(),
        ok_status: z.enum(['L7OK', 'L7OKC', 'L6OK', 'L4OK']).exactOptional(),
        on_error: z.string().exactOptional(),
        on_success: z.string().exactOptional(),
        pattern: z.string().exactOptional(),
        port: z.int().min(1).max(65535).nullable().exactOptional(),
        port_string: z.string().exactOptional(),
        proto: z.string().exactOptional(),
        send_proxy: z.boolean().exactOptional(),
        sni: z.string().exactOptional(),
        ssl: z.boolean().exactOptional(),
        'status-code': z.string().exactOptional(),
        tout_status: z.enum(['L7TOUT', 'L6TOUT', 'L4TOUT']).exactOptional(),
        var_expr: z.string().exactOptional(),
        var_fmt: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        via_socks4: z.boolean().exactOptional(),
      }),
    )
    .output(TcpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpRequestRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(TcpRequestRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpRequestRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: TcpRequestRulesSchema,
      }),
    )
    .output(TcpRequestRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(TcpRequestRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        action: z
          .enum([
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
          ])
          .exactOptional(),
        bandwidth_limit_limit: z.string().exactOptional(),
        bandwidth_limit_name: z.string().exactOptional(),
        bandwidth_limit_period: z.string().exactOptional(),
        capture_len: z.int().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        expr: z.string().exactOptional(),
        gpt_value: z.string().exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        lua_action: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        lua_params: z.string().exactOptional(),
        mark_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        nice_value: z.int().min(-1024).max(1024).exactOptional(),
        resolve_protocol: z.enum(['ipv4', 'ipv6']).exactOptional(),
        resolve_resolvers: z.string().exactOptional(),
        resolve_var: z.string().exactOptional(),
        rst_ttl: z.int().exactOptional(),
        sc_idx: z.string().exactOptional(),
        sc_inc_id: z.string().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        server_name: z.string().exactOptional(),
        service_name: z.string().exactOptional(),
        spoe_engine_name: z.string().exactOptional(),
        spoe_group_name: z.string().exactOptional(),
        switch_mode_proto: z.string().exactOptional(),
        timeout: z.int().nullable().exactOptional(),
        tos_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        track_key: z.string().exactOptional(),
        track_stick_counter: z.int().nullable().exactOptional(),
        track_table: z.string().exactOptional(),
        type: z.enum(['connection', 'content', 'inspect-delay', 'session']),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
      }),
    )
    .output(TcpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        action: z
          .enum([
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
          ])
          .exactOptional(),
        bandwidth_limit_limit: z.string().exactOptional(),
        bandwidth_limit_name: z.string().exactOptional(),
        bandwidth_limit_period: z.string().exactOptional(),
        capture_len: z.int().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        expr: z.string().exactOptional(),
        gpt_value: z.string().exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        lua_action: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        lua_params: z.string().exactOptional(),
        mark_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        nice_value: z.int().min(-1024).max(1024).exactOptional(),
        resolve_protocol: z.enum(['ipv4', 'ipv6']).exactOptional(),
        resolve_resolvers: z.string().exactOptional(),
        resolve_var: z.string().exactOptional(),
        rst_ttl: z.int().exactOptional(),
        sc_idx: z.string().exactOptional(),
        sc_inc_id: z.string().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        server_name: z.string().exactOptional(),
        service_name: z.string().exactOptional(),
        spoe_engine_name: z.string().exactOptional(),
        spoe_group_name: z.string().exactOptional(),
        switch_mode_proto: z.string().exactOptional(),
        timeout: z.int().nullable().exactOptional(),
        tos_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        track_key: z.string().exactOptional(),
        track_stick_counter: z.int().nullable().exactOptional(),
        track_table: z.string().exactOptional(),
        type: z.enum(['connection', 'content', 'inspect-delay', 'session']),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
      }),
    )
    .output(TcpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpResponseRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(TcpResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpResponseRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: TcpResponseRulesSchema,
      }),
    )
    .output(TcpResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(TcpResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        action: z
          .enum([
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
          ])
          .exactOptional(),
        bandwidth_limit_limit: z.string().exactOptional(),
        bandwidth_limit_name: z.string().exactOptional(),
        bandwidth_limit_period: z.string().exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        expr: z.string().exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        lua_action: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        lua_params: z.string().exactOptional(),
        mark_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        nice_value: z.int().min(-1024).max(1024).exactOptional(),
        rst_ttl: z.int().exactOptional(),
        sc_expr: z.string().exactOptional(),
        sc_id: z.int().exactOptional(),
        sc_idx: z.int().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_group: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        timeout: z.int().nullable().exactOptional(),
        tos_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        type: z.enum(['content', 'inspect-delay']),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
      }),
    )
    .output(TcpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        action: z
          .enum([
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
          ])
          .exactOptional(),
        bandwidth_limit_limit: z.string().exactOptional(),
        bandwidth_limit_name: z.string().exactOptional(),
        bandwidth_limit_period: z.string().exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        expr: z.string().exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        lua_action: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        lua_params: z.string().exactOptional(),
        mark_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        nice_value: z.int().min(-1024).max(1024).exactOptional(),
        rst_ttl: z.int().exactOptional(),
        sc_expr: z.string().exactOptional(),
        sc_id: z.int().exactOptional(),
        sc_idx: z.int().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_group: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        timeout: z.int().nullable().exactOptional(),
        tos_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        type: z.enum(['content', 'inspect-delay']),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
      }),
    )
    .output(TcpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFcgiApps: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(FcgiAppsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFcgiApps: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: FcgiAppSchema,
      }),
    )
    .output(FcgiAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFcgiAppsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(FcgiAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFcgiAppsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: FcgiAppSchema,
      }),
    )
    .output(FcgiAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFcgiAppsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFcgiAppsParentNameAcls: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        acl_name: z.string().exactOptional(),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(AclsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFcgiAppsParentNameAcls: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: AclsSchema,
      }),
    )
    .output(AclsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(AclSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_name: z.string().regex(/^[^\s]+$/),
        criterion: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        value: z.string().exactOptional(),
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_name: z.string().regex(/^[^\s]+$/),
        criterion: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        value: z.string().exactOptional(),
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontends: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(FrontendsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontends: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: FrontendSchema,
      }),
    )
    .output(FrontendSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(FrontendSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: FrontendSchema,
      }),
    )
    .output(FrontendSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameAcls: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        acl_name: z.string().exactOptional(),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(AclsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameAcls: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: AclsSchema,
      }),
    )
    .output(AclsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameAclsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(AclSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameAclsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_name: z.string().regex(/^[^\s]+$/),
        criterion: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        value: z.string().exactOptional(),
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameAclsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_name: z.string().regex(/^[^\s]+$/),
        criterion: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        value: z.string().exactOptional(),
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameAclsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(BackendSwitchingRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: BackendSwitchingRulesSchema,
      }),
    )
    .output(BackendSwitchingRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(BackendSwitchingRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        name: z.string().regex(/^[^\s]+$/),
      }),
    )
    .output(BackendSwitchingRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        name: z.string().regex(/^[^\s]+$/),
      }),
    )
    .output(BackendSwitchingRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameBinds: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(BindsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameBinds: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: BindSchema,
      }),
    )
    .output(BindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameBindsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(BindSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameBindsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: BindSchema,
      }),
    )
    .output(BindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameBindsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameCaptures: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(CapturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameCaptures: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: CapturesSchema,
      }),
    )
    .output(CapturesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameCapturesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(CaptureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameCapturesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        length: z.int(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        type: z.enum(['request', 'response']),
      }),
    )
    .output(CaptureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameCapturesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        length: z.int(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        type: z.enum(['request', 'response']),
      }),
    )
    .output(CaptureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameCapturesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterConfigs: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(FilterConfigsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterConfigs: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: FilterConfigsSchema,
      }),
    )
    .output(FilterConfigsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(FilterConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        class: z.enum([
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
        default_limit: z
          .int()
          .meta({
            description:
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        default_period: z
          .int()
          .meta({
            description:
              'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
          })
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
        id: z
          .string()
          .regex(/^[A-Za-z0-9._-]+$/)
          .meta({
            description:
              'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
          })
          .exactOptional(),
        key: z
          .string()
          .meta({
            description:
              'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
          })
          .exactOptional(),
        limit: z
          .int()
          .meta({
            description:
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        lua_args: z
          .array(z.string())
          .meta({
            description:
              'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        min_size: z
          .int()
          .meta({
            description:
              'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        spoe_config: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        table: z
          .string()
          .meta({
            description:
              'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
          })
          .exactOptional(),
        trace_hexdump: z.boolean().exactOptional(),
        trace_max_fwd: z.int().nullable().exactOptional(),
        trace_quiet: z.boolean().exactOptional(),
        trace_rnd_forwarding: z.boolean().exactOptional(),
        trace_rnd_parsing: z.boolean().exactOptional(),
      }),
    )
    .output(FilterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        class: z.enum([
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
        default_limit: z
          .int()
          .meta({
            description:
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        default_period: z
          .int()
          .meta({
            description:
              'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
          })
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
        id: z
          .string()
          .regex(/^[A-Za-z0-9._-]+$/)
          .meta({
            description:
              'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
          })
          .exactOptional(),
        key: z
          .string()
          .meta({
            description:
              'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
          })
          .exactOptional(),
        limit: z
          .int()
          .meta({
            description:
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        lua_args: z
          .array(z.string())
          .meta({
            description:
              'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        min_size: z
          .int()
          .meta({
            description:
              'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        spoe_config: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        table: z
          .string()
          .meta({
            description:
              'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
          })
          .exactOptional(),
        trace_hexdump: z.boolean().exactOptional(),
        trace_max_fwd: z.int().nullable().exactOptional(),
        trace_quiet: z.boolean().exactOptional(),
        trace_rnd_forwarding: z.boolean().exactOptional(),
        trace_rnd_parsing: z.boolean().exactOptional(),
      }),
    )
    .output(FilterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(FilterRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: FilterRulesSchema,
      }),
    )
    .output(FilterRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(FilterRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        filters: z.array(FilterSelectorSchema).min(1),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        type: z.enum(['enable', 'disable']),
      }),
    )
    .output(FilterRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        filters: z.array(FilterSelectorSchema).min(1),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        type: z.enum(['enable', 'disable']),
      }),
    )
    .output(FilterRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterSequences: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(FilterSequencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterSequences: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: FilterSequencesSchema,
      }),
    )
    .output(FilterSequencesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(FilterSequenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        rules: z.array(FilterSequenceRuleSchema).min(1),
        side: z.enum(['global', 'request', 'response']),
      }),
    )
    .output(FilterSequenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        rules: z.array(FilterSequenceRuleSchema).min(1),
        side: z.enum(['global', 'request', 'response']),
      }),
    )
    .output(FilterSequenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilters: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(FiltersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilters: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: FiltersSchema,
      }),
    )
    .output(FiltersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFiltersIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(FilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFiltersIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        app_name: z
          .string()
          .regex(/^[^\s]+$/)
          .meta({ description: 'Name of the fcgi-app section this filter will use.' })
          .exactOptional(),
        bandwidth_limit_name: z
          .string()
          .regex(/^[^\s]+$/)
          .meta({
            description:
              "Filter name that will be used by 'set-bandwidth-limit' actions to reference a specific bandwidth limitation filter",
          })
          .exactOptional(),
        cache_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        default_limit: z
          .int()
          .meta({
            description:
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        default_period: z
          .int()
          .meta({
            description:
              'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
          })
          .exactOptional(),
        key: z
          .string()
          .meta({
            description:
              'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
          })
          .exactOptional(),
        limit: z
          .int()
          .meta({
            description:
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        lua_args: z
          .array(z.string())
          .meta({ description: 'Optional arguments passed to the Lua filter constructor.' })
          .exactOptional(),
        lua_name: z
          .string()
          .regex(/^[^\s]+$/)
          .meta({
            description:
              "Name of the Lua filter as registered by core.register_filter(), used in the 'filter lua.<name>' directive.",
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        min_size: z
          .int()
          .meta({
            description:
              'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        spoe_config: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        table: z
          .string()
          .meta({
            description:
              'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
          })
          .exactOptional(),
        trace_hexdump: z.boolean().exactOptional(),
        trace_max_fwd: z.int().nullable().exactOptional(),
        trace_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        trace_quiet: z.boolean().exactOptional(),
        trace_rnd_forwarding: z.boolean().exactOptional(),
        trace_rnd_parsing: z.boolean().exactOptional(),
        type: z.enum([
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
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        app_name: z
          .string()
          .regex(/^[^\s]+$/)
          .meta({ description: 'Name of the fcgi-app section this filter will use.' })
          .exactOptional(),
        bandwidth_limit_name: z
          .string()
          .regex(/^[^\s]+$/)
          .meta({
            description:
              "Filter name that will be used by 'set-bandwidth-limit' actions to reference a specific bandwidth limitation filter",
          })
          .exactOptional(),
        cache_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        default_limit: z
          .int()
          .meta({
            description:
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        default_period: z
          .int()
          .meta({
            description:
              'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
          })
          .exactOptional(),
        key: z
          .string()
          .meta({
            description:
              'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
          })
          .exactOptional(),
        limit: z
          .int()
          .meta({
            description:
              'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        lua_args: z
          .array(z.string())
          .meta({ description: 'Optional arguments passed to the Lua filter constructor.' })
          .exactOptional(),
        lua_name: z
          .string()
          .regex(/^[^\s]+$/)
          .meta({
            description:
              "Name of the Lua filter as registered by core.register_filter(), used in the 'filter lua.<name>' directive.",
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        min_size: z
          .int()
          .meta({
            description:
              'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
          })
          .exactOptional(),
        spoe_config: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        table: z
          .string()
          .meta({
            description:
              'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
          })
          .exactOptional(),
        trace_hexdump: z.boolean().exactOptional(),
        trace_max_fwd: z.int().nullable().exactOptional(),
        trace_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        trace_quiet: z.boolean().exactOptional(),
        trace_rnd_forwarding: z.boolean().exactOptional(),
        trace_rnd_parsing: z.boolean().exactOptional(),
        type: z.enum([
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
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameForceBeSwitches: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(ForceBeSwitchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameForceBeSwitches: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        cond: z.enum(['if', 'unless']),
        cond_test: z.string(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
      }),
    )
    .output(ForceBeSwitchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(ForceBeSwitchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        cond: z.enum(['if', 'unless']),
        cond_test: z.string(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
      }),
    )
    .output(ForceBeSwitchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpAfterResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: HttpAfterResponseRulesSchema,
      }),
    )
    .output(HttpAfterResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        acl_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        capture_id: z.int().nullable().exactOptional(),
        capture_len: z.int().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        hdr_expr: z.string().exactOptional(),
        hdr_format: z.string().exactOptional(),
        hdr_match: z.string().exactOptional(),
        hdr_method: z.string().exactOptional(),
        hdr_name: z.string().exactOptional(),
        hdr_prefix: z.string().exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        map_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_valuefmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        sc_expr: z.string().exactOptional(),
        sc_id: z.int().exactOptional(),
        sc_idx: z.int().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        status: z.int().min(100).max(999).exactOptional(),
        status_reason: z.string().exactOptional(),
        strict_mode: z.enum(['on', 'off']).exactOptional(),
        type: z.enum([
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
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        acl_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        capture_id: z.int().nullable().exactOptional(),
        capture_len: z.int().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        hdr_expr: z.string().exactOptional(),
        hdr_format: z.string().exactOptional(),
        hdr_match: z.string().exactOptional(),
        hdr_method: z.string().exactOptional(),
        hdr_name: z.string().exactOptional(),
        hdr_prefix: z.string().exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        map_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_valuefmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        sc_expr: z.string().exactOptional(),
        sc_id: z.int().exactOptional(),
        sc_idx: z.int().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        status: z.int().min(100).max(999).exactOptional(),
        status_reason: z.string().exactOptional(),
        strict_mode: z.enum(['on', 'off']).exactOptional(),
        type: z.enum([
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
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpErrorRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpErrorRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpErrorRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: HttpErrorRulesSchema,
      }),
    )
    .output(HttpErrorRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpErrorRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        return_content: z.string().exactOptional(),
        return_content_format: z
          .enum([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ])
          .exactOptional(),
        return_content_type: z.string().nullable().exactOptional(),
        return_hdrs: z.array(ReturnHeaderSchema).exactOptional(),
        status: z.union([
          z.literal(200),
          z.literal(400),
          z.literal(401),
          z.literal(403),
          z.literal(404),
          z.literal(405),
          z.literal(407),
          z.literal(408),
          z.literal(410),
          z.literal(413),
          z.literal(425),
          z.literal(429),
          z.literal(500),
          z.literal(501),
          z.literal(502),
          z.literal(503),
          z.literal(504),
        ]),
        type: z.literal('status'),
      }),
    )
    .output(HttpErrorRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        return_content: z.string().exactOptional(),
        return_content_format: z
          .enum([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ])
          .exactOptional(),
        return_content_type: z.string().nullable().exactOptional(),
        return_hdrs: z.array(ReturnHeaderSchema).exactOptional(),
        status: z.union([
          z.literal(200),
          z.literal(400),
          z.literal(401),
          z.literal(403),
          z.literal(404),
          z.literal(405),
          z.literal(407),
          z.literal(408),
          z.literal(410),
          z.literal(413),
          z.literal(425),
          z.literal(429),
          z.literal(500),
          z.literal(501),
          z.literal(502),
          z.literal(503),
          z.literal(504),
        ]),
        type: z.literal('status'),
      }),
    )
    .output(HttpErrorRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpRequestRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpRequestRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpRequestRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: HttpRequestRulesSchema,
      }),
    )
    .output(HttpRequestRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpRequestRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        acl_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        auth_realm: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        bandwidth_limit_limit: z.string().exactOptional(),
        bandwidth_limit_name: z.string().exactOptional(),
        bandwidth_limit_period: z.string().exactOptional(),
        cache_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        capture_id: z.int().nullable().exactOptional(),
        capture_len: z.int().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        deny_status: z.int().min(200).max(599).nullable().exactOptional(),
        expr: z.string().exactOptional(),
        hdr_expr: z.string().exactOptional(),
        hdr_format: z.string().exactOptional(),
        hdr_match: z.string().exactOptional(),
        hdr_method: z.string().exactOptional(),
        hdr_name: z.string().exactOptional(),
        hdr_prefix: z.string().exactOptional(),
        hint_format: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        hint_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        lua_action: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        lua_params: z.string().exactOptional(),
        map_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_valuefmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        mark_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        method_fmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        nice_value: z.int().min(-1024).max(1024).exactOptional(),
        no_early_hints: z.boolean().exactOptional(),
        normalizer: z
          .enum([
            'fragment-encode',
            'fragment-strip',
            'path-merge-slashes',
            'path-strip-dot',
            'path-strip-dotdot',
            'percent-decode-unreserved',
            'percent-to-uppercase',
            'query-sort-by-name',
          ])
          .exactOptional(),
        normalizer_full: z.boolean().exactOptional(),
        normalizer_strict: z.boolean().exactOptional(),
        path_fmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        path_match: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        protocol: z.enum(['ipv4', 'ipv6']).exactOptional(),
        'query-fmt': z.string().exactOptional(),
        redir_code: z
          .union([z.literal(301), z.literal(302), z.literal(303), z.literal(307), z.literal(308)])
          .nullable()
          .exactOptional(),
        redir_option: z.string().exactOptional(),
        redir_type: z.enum(['location', 'prefix', 'scheme']).exactOptional(),
        redir_value: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        resolvers: z.string().exactOptional(),
        return_content: z.string().exactOptional(),
        return_content_format: z
          .enum([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ])
          .exactOptional(),
        return_content_type: z.string().nullable().exactOptional(),
        return_hdrs: z.array(ReturnHeaderSchema).exactOptional(),
        return_status_code: z.int().min(200).max(599).nullable().exactOptional(),
        rst_ttl: z.int().exactOptional(),
        sc_expr: z.string().exactOptional(),
        sc_id: z.int().exactOptional(),
        sc_idx: z.int().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        service_name: z.string().exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_group: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        strict_mode: z.enum(['on', 'off']).exactOptional(),
        timeout: z.string().exactOptional(),
        timeout_type: z
          .enum(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel'])
          .exactOptional(),
        tos_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        track_sc_key: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        track_sc_stick_counter: z.int().nullable().exactOptional(),
        track_sc_table: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        type: z.enum([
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
        'uri-fmt': z.string().exactOptional(),
        'uri-match': z.string().exactOptional(),
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        wait_at_least: z.int().nullable().exactOptional(),
        wait_time: z.int().min(0).nullable().exactOptional(),
      }),
    )
    .output(HttpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        acl_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        auth_realm: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        bandwidth_limit_limit: z.string().exactOptional(),
        bandwidth_limit_name: z.string().exactOptional(),
        bandwidth_limit_period: z.string().exactOptional(),
        cache_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        capture_id: z.int().nullable().exactOptional(),
        capture_len: z.int().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        deny_status: z.int().min(200).max(599).nullable().exactOptional(),
        expr: z.string().exactOptional(),
        hdr_expr: z.string().exactOptional(),
        hdr_format: z.string().exactOptional(),
        hdr_match: z.string().exactOptional(),
        hdr_method: z.string().exactOptional(),
        hdr_name: z.string().exactOptional(),
        hdr_prefix: z.string().exactOptional(),
        hint_format: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        hint_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        lua_action: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        lua_params: z.string().exactOptional(),
        map_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_valuefmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        mark_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        method_fmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        nice_value: z.int().min(-1024).max(1024).exactOptional(),
        no_early_hints: z.boolean().exactOptional(),
        normalizer: z
          .enum([
            'fragment-encode',
            'fragment-strip',
            'path-merge-slashes',
            'path-strip-dot',
            'path-strip-dotdot',
            'percent-decode-unreserved',
            'percent-to-uppercase',
            'query-sort-by-name',
          ])
          .exactOptional(),
        normalizer_full: z.boolean().exactOptional(),
        normalizer_strict: z.boolean().exactOptional(),
        path_fmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        path_match: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        protocol: z.enum(['ipv4', 'ipv6']).exactOptional(),
        'query-fmt': z.string().exactOptional(),
        redir_code: z
          .union([z.literal(301), z.literal(302), z.literal(303), z.literal(307), z.literal(308)])
          .nullable()
          .exactOptional(),
        redir_option: z.string().exactOptional(),
        redir_type: z.enum(['location', 'prefix', 'scheme']).exactOptional(),
        redir_value: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        resolvers: z.string().exactOptional(),
        return_content: z.string().exactOptional(),
        return_content_format: z
          .enum([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ])
          .exactOptional(),
        return_content_type: z.string().nullable().exactOptional(),
        return_hdrs: z.array(ReturnHeaderSchema).exactOptional(),
        return_status_code: z.int().min(200).max(599).nullable().exactOptional(),
        rst_ttl: z.int().exactOptional(),
        sc_expr: z.string().exactOptional(),
        sc_id: z.int().exactOptional(),
        sc_idx: z.int().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        service_name: z.string().exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_group: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        strict_mode: z.enum(['on', 'off']).exactOptional(),
        timeout: z.string().exactOptional(),
        timeout_type: z
          .enum(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel'])
          .exactOptional(),
        tos_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        track_sc_key: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        track_sc_stick_counter: z.int().nullable().exactOptional(),
        track_sc_table: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        type: z.enum([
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
        'uri-fmt': z.string().exactOptional(),
        'uri-match': z.string().exactOptional(),
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        wait_at_least: z.int().nullable().exactOptional(),
        wait_time: z.int().min(0).nullable().exactOptional(),
      }),
    )
    .output(HttpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpResponseRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpResponseRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: HttpResponseRulesSchema,
      }),
    )
    .output(HttpResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        acl_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        bandwidth_limit_limit: z.string().exactOptional(),
        bandwidth_limit_name: z.string().exactOptional(),
        bandwidth_limit_period: z.string().exactOptional(),
        cache_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        capture_id: z.int().nullable().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        deny_status: z.int().min(200).max(599).nullable().exactOptional(),
        expr: z.string().exactOptional(),
        hdr_expr: z.string().exactOptional(),
        hdr_format: z.string().exactOptional(),
        hdr_match: z.string().exactOptional(),
        hdr_method: z.string().exactOptional(),
        hdr_name: z.string().exactOptional(),
        hdr_prefix: z.string().exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        lua_action: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        lua_params: z.string().exactOptional(),
        map_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_valuefmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        mark_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        nice_value: z.int().min(-1024).max(1024).exactOptional(),
        redir_code: z
          .union([z.literal(301), z.literal(302), z.literal(303), z.literal(307), z.literal(308)])
          .nullable()
          .exactOptional(),
        redir_option: z.string().exactOptional(),
        redir_type: z.enum(['location', 'prefix', 'scheme']).exactOptional(),
        redir_value: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        return_content: z.string().exactOptional(),
        return_content_format: z
          .enum([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ])
          .exactOptional(),
        return_content_type: z.string().nullable().exactOptional(),
        return_hdrs: z.array(ReturnHeaderSchema).exactOptional(),
        return_status_code: z.int().min(200).max(599).nullable().exactOptional(),
        rst_ttl: z.int().exactOptional(),
        sc_expr: z.string().exactOptional(),
        sc_id: z.int().exactOptional(),
        sc_idx: z.int().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_group: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        status: z.int().min(100).max(999).exactOptional(),
        status_reason: z.string().exactOptional(),
        strict_mode: z.enum(['on', 'off']).exactOptional(),
        timeout: z.string().exactOptional(),
        timeout_type: z
          .enum(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel'])
          .exactOptional(),
        tos_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        track_sc_key: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        track_sc_stick_counter: z.int().nullable().exactOptional(),
        track_sc_table: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        type: z.enum([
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
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        wait_at_least: z.int().nullable().exactOptional(),
        wait_time: z.int().min(0).nullable().exactOptional(),
      }),
    )
    .output(HttpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        acl_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        acl_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        bandwidth_limit_limit: z.string().exactOptional(),
        bandwidth_limit_name: z.string().exactOptional(),
        bandwidth_limit_period: z.string().exactOptional(),
        cache_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        capture_id: z.int().nullable().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        deny_status: z.int().min(200).max(599).nullable().exactOptional(),
        expr: z.string().exactOptional(),
        hdr_expr: z.string().exactOptional(),
        hdr_format: z.string().exactOptional(),
        hdr_match: z.string().exactOptional(),
        hdr_method: z.string().exactOptional(),
        hdr_name: z.string().exactOptional(),
        hdr_prefix: z.string().exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        lua_action: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        lua_params: z.string().exactOptional(),
        map_file: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_keyfmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        map_valuefmt: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        mark_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        nice_value: z.int().min(-1024).max(1024).exactOptional(),
        redir_code: z
          .union([z.literal(301), z.literal(302), z.literal(303), z.literal(307), z.literal(308)])
          .nullable()
          .exactOptional(),
        redir_option: z.string().exactOptional(),
        redir_type: z.enum(['location', 'prefix', 'scheme']).exactOptional(),
        redir_value: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        return_content: z.string().exactOptional(),
        return_content_format: z
          .enum([
            'default-errorfiles',
            'errorfile',
            'errorfiles',
            'file',
            'lf-file',
            'string',
            'lf-string',
          ])
          .exactOptional(),
        return_content_type: z.string().nullable().exactOptional(),
        return_hdrs: z.array(ReturnHeaderSchema).exactOptional(),
        return_status_code: z.int().min(200).max(599).nullable().exactOptional(),
        rst_ttl: z.int().exactOptional(),
        sc_expr: z.string().exactOptional(),
        sc_id: z.int().exactOptional(),
        sc_idx: z.int().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        spoe_engine: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        spoe_group: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        status: z.int().min(100).max(999).exactOptional(),
        status_reason: z.string().exactOptional(),
        strict_mode: z.enum(['on', 'off']).exactOptional(),
        timeout: z.string().exactOptional(),
        timeout_type: z
          .enum(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel'])
          .exactOptional(),
        tos_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        track_sc_key: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        track_sc_stick_counter: z.int().nullable().exactOptional(),
        track_sc_table: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        type: z.enum([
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
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        wait_at_least: z.int().nullable().exactOptional(),
        wait_time: z.int().min(0).nullable().exactOptional(),
      }),
    )
    .output(HttpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameLogTargets: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(LogTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameLogTargets: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: LogTargetsSchema,
      }),
    )
    .output(LogTargetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(LogTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        address: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        facility: z
          .enum([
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
          ])
          .exactOptional(),
        format: z
          .enum(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw'])
          .exactOptional(),
        global: z.boolean().exactOptional(),
        length: z.int().exactOptional(),
        level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        minlevel: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        nolog: z.boolean().exactOptional(),
        profile: z.string().exactOptional(),
        sample_range: z.string().exactOptional(),
        sample_size: z.int().exactOptional(),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        address: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        facility: z
          .enum([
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
          ])
          .exactOptional(),
        format: z
          .enum(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw'])
          .exactOptional(),
        global: z.boolean().exactOptional(),
        length: z.int().exactOptional(),
        level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        minlevel: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        nolog: z.boolean().exactOptional(),
        profile: z.string().exactOptional(),
        sample_range: z.string().exactOptional(),
        sample_size: z.int().exactOptional(),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameQuicInitialRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(QuicInitialRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameQuicInitialRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: QuicInitialRulesSchema,
      }),
    )
    .output(QuicInitialRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(QuicInitialRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        type: z.enum(['reject', 'accept', 'send-retry', 'dgram-drop', 'do-log']),
      }),
    )
    .output(QuicInitialRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        type: z.enum(['reject', 'accept', 'send-retry', 'dgram-drop', 'do-log']),
      }),
    )
    .output(QuicInitialRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameSslFrontUses: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(SslFrontUsesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameSslFrontUses: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        allow_0rtt: z.boolean().exactOptional(),
        alpn: z.string().exactOptional(),
        ca_file: z.string().exactOptional(),
        certificate: z
          .string()
          .regex(/^[^\s]+$/)
          .meta({ description: 'Certificate filename' }),
        ciphers: z.string().exactOptional(),
        ciphersuites: z.string().exactOptional(),
        client_sigalgs: z.string().exactOptional(),
        crl_file: z.string().exactOptional(),
        curves: z.string().exactOptional(),
        ecdhe: z.string().exactOptional(),
        issuer: z.string().meta({ description: 'OCSP issuer filename' }).exactOptional(),
        key: z.string().meta({ description: 'Private key filename' }).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        no_alpn: z.boolean().exactOptional(),
        no_ca_names: z.boolean().exactOptional(),
        npn: z.string().exactOptional(),
        ocsp: z.string().meta({ description: 'OCSP response filename' }).exactOptional(),
        ocsp_update: z
          .enum(['enabled', 'disabled'])
          .meta({ description: 'Automatic OCSP response update' })
          .exactOptional(),
        sctl: z
          .string()
          .meta({ description: 'Signed Certificate Timestamp List filename' })
          .exactOptional(),
        sigalgs: z.string().exactOptional(),
        ssl_max_ver: z.enum(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']).exactOptional(),
        ssl_min_ver: z.enum(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']).exactOptional(),
        verify: z.enum(['none', 'optional', 'required']).exactOptional(),
      }),
    )
    .output(SslFrontUseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(SslFrontUseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        allow_0rtt: z.boolean().exactOptional(),
        alpn: z.string().exactOptional(),
        ca_file: z.string().exactOptional(),
        certificate: z
          .string()
          .regex(/^[^\s]+$/)
          .meta({ description: 'Certificate filename' }),
        ciphers: z.string().exactOptional(),
        ciphersuites: z.string().exactOptional(),
        client_sigalgs: z.string().exactOptional(),
        crl_file: z.string().exactOptional(),
        curves: z.string().exactOptional(),
        ecdhe: z.string().exactOptional(),
        issuer: z.string().meta({ description: 'OCSP issuer filename' }).exactOptional(),
        key: z.string().meta({ description: 'Private key filename' }).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        no_alpn: z.boolean().exactOptional(),
        no_ca_names: z.boolean().exactOptional(),
        npn: z.string().exactOptional(),
        ocsp: z.string().meta({ description: 'OCSP response filename' }).exactOptional(),
        ocsp_update: z
          .enum(['enabled', 'disabled'])
          .meta({ description: 'Automatic OCSP response update' })
          .exactOptional(),
        sctl: z
          .string()
          .meta({ description: 'Signed Certificate Timestamp List filename' })
          .exactOptional(),
        sigalgs: z.string().exactOptional(),
        ssl_max_ver: z.enum(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']).exactOptional(),
        ssl_min_ver: z.enum(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']).exactOptional(),
        verify: z.enum(['none', 'optional', 'required']).exactOptional(),
      }),
    )
    .output(SslFrontUseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameTcpRequestRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(TcpRequestRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameTcpRequestRules: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: TcpRequestRulesSchema,
      }),
    )
    .output(TcpRequestRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(TcpRequestRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        action: z
          .enum([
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
          ])
          .exactOptional(),
        bandwidth_limit_limit: z.string().exactOptional(),
        bandwidth_limit_name: z.string().exactOptional(),
        bandwidth_limit_period: z.string().exactOptional(),
        capture_len: z.int().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        expr: z.string().exactOptional(),
        gpt_value: z.string().exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        lua_action: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        lua_params: z.string().exactOptional(),
        mark_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        nice_value: z.int().min(-1024).max(1024).exactOptional(),
        resolve_protocol: z.enum(['ipv4', 'ipv6']).exactOptional(),
        resolve_resolvers: z.string().exactOptional(),
        resolve_var: z.string().exactOptional(),
        rst_ttl: z.int().exactOptional(),
        sc_idx: z.string().exactOptional(),
        sc_inc_id: z.string().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        server_name: z.string().exactOptional(),
        service_name: z.string().exactOptional(),
        spoe_engine_name: z.string().exactOptional(),
        spoe_group_name: z.string().exactOptional(),
        switch_mode_proto: z.string().exactOptional(),
        timeout: z.int().nullable().exactOptional(),
        tos_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        track_key: z.string().exactOptional(),
        track_stick_counter: z.int().nullable().exactOptional(),
        track_table: z.string().exactOptional(),
        type: z.enum(['connection', 'content', 'inspect-delay', 'session']),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
      }),
    )
    .output(TcpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        action: z
          .enum([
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
          ])
          .exactOptional(),
        bandwidth_limit_limit: z.string().exactOptional(),
        bandwidth_limit_name: z.string().exactOptional(),
        bandwidth_limit_period: z.string().exactOptional(),
        capture_len: z.int().exactOptional(),
        capture_sample: z
          .string()
          .regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)
          .exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        expr: z.string().exactOptional(),
        gpt_value: z.string().exactOptional(),
        log_level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
          .exactOptional(),
        log_profile: z.string().exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to log to instead of the loggers of the proxy.',
          })
          .exactOptional(),
        lua_action: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        lua_params: z.string().exactOptional(),
        mark_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        nice_value: z.int().min(-1024).max(1024).exactOptional(),
        resolve_protocol: z.enum(['ipv4', 'ipv6']).exactOptional(),
        resolve_resolvers: z.string().exactOptional(),
        resolve_var: z.string().exactOptional(),
        rst_ttl: z.int().exactOptional(),
        sc_idx: z.string().exactOptional(),
        sc_inc_id: z.string().exactOptional(),
        sc_int: z.int().nullable().exactOptional(),
        server_name: z.string().exactOptional(),
        service_name: z.string().exactOptional(),
        spoe_engine_name: z.string().exactOptional(),
        spoe_group_name: z.string().exactOptional(),
        switch_mode_proto: z.string().exactOptional(),
        timeout: z.int().nullable().exactOptional(),
        tos_value: z
          .string()
          .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
          .exactOptional(),
        track_key: z.string().exactOptional(),
        track_stick_counter: z.int().nullable().exactOptional(),
        track_table: z.string().exactOptional(),
        type: z.enum(['connection', 'content', 'inspect-delay', 'session']),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
      }),
    )
    .output(TcpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationGlobal: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(GlobalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationGlobal: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: GlobalSchema,
      }),
    )
    .output(GlobalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationGlobalLogTargets: t.procedure
    .input(z.object({ transaction_id: z.string().exactOptional() }))
    .output(LogTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationGlobalLogTargets: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: LogTargetsSchema,
      }),
    )
    .output(LogTargetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationGlobalLogTargetsIndex: t.procedure
    .input(z.object({ index: z.int(), transaction_id: z.string().exactOptional() }))
    .output(LogTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationGlobalLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        address: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        facility: z
          .enum([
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
          ])
          .exactOptional(),
        format: z
          .enum(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw'])
          .exactOptional(),
        global: z.boolean().exactOptional(),
        length: z.int().exactOptional(),
        level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        minlevel: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        nolog: z.boolean().exactOptional(),
        profile: z.string().exactOptional(),
        sample_range: z.string().exactOptional(),
        sample_size: z.int().exactOptional(),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationGlobalLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        address: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        facility: z
          .enum([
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
          ])
          .exactOptional(),
        format: z
          .enum(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw'])
          .exactOptional(),
        global: z.boolean().exactOptional(),
        length: z.int().exactOptional(),
        level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        minlevel: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        nolog: z.boolean().exactOptional(),
        profile: z.string().exactOptional(),
        sample_range: z.string().exactOptional(),
        sample_size: z.int().exactOptional(),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationGlobalLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationGroups: t.procedure
    .input(z.object({ userlist: z.string(), transaction_id: z.string().exactOptional() }))
    .output(GroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationGroups: t.procedure
    .input(
      z.object({
        userlist: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        name: z.string().regex(/^[A-Za-z0-9-_.:${}"]+$/),
        users: z.string().exactOptional(),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationGroupsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        userlist: z.string(),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationGroupsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        userlist: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        users: z.string().exactOptional(),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationGroupsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        userlist: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecks: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(HealthChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationHealthchecks: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: HealthCheckSchema,
      }),
    )
    .output(HealthCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecksName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(HealthCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHealthchecksName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: HealthCheckSchema,
      }),
    )
    .output(HealthCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationHealthchecksName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecksParentNameHttpChecks: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHealthchecksParentNameHttpChecks: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: HttpChecksSchema,
      }),
    )
    .output(HttpChecksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(HttpCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        addr: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        alpn: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        body: z.string().exactOptional(),
        body_log_format: z.string().exactOptional(),
        check_comment: z.string().exactOptional(),
        default: z.boolean().exactOptional(),
        error_status: z.enum(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']).exactOptional(),
        exclamation_mark: z.boolean().exactOptional(),
        headers: z.array(ReturnHeaderSchema).exactOptional(),
        linger: z.boolean().exactOptional(),
        match: z.enum(['status', 'rstatus', 'hdr', 'fhdr', 'string', 'rstring']).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        method: z
          .enum(['HEAD', 'PUT', 'POST', 'GET', 'TRACE', 'PATCH', 'DELETE', 'CONNECT', 'OPTIONS'])
          .exactOptional(),
        min_recv: z.int().nullable().exactOptional(),
        ok_status: z.enum(['L7OK', 'L7OKC', 'L6OK', 'L4OK']).exactOptional(),
        on_error: z.string().exactOptional(),
        on_success: z.string().exactOptional(),
        pattern: z.string().exactOptional(),
        port: z.int().min(1).max(65535).nullable().exactOptional(),
        port_string: z.string().exactOptional(),
        proto: z.string().exactOptional(),
        send_proxy: z.boolean().exactOptional(),
        sni: z.string().exactOptional(),
        ssl: z.boolean().exactOptional(),
        'status-code': z.string().exactOptional(),
        tout_status: z.enum(['L7TOUT', 'L6TOUT', 'L4TOUT']).exactOptional(),
        type: z.enum([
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
        uri: z.string().exactOptional(),
        uri_log_format: z.string().exactOptional(),
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        via_socks4: z.boolean().exactOptional(),
      }),
    )
    .output(HttpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        addr: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        alpn: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        body: z.string().exactOptional(),
        body_log_format: z.string().exactOptional(),
        check_comment: z.string().exactOptional(),
        default: z.boolean().exactOptional(),
        error_status: z.enum(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']).exactOptional(),
        exclamation_mark: z.boolean().exactOptional(),
        headers: z.array(ReturnHeaderSchema).exactOptional(),
        linger: z.boolean().exactOptional(),
        match: z.enum(['status', 'rstatus', 'hdr', 'fhdr', 'string', 'rstring']).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        method: z
          .enum(['HEAD', 'PUT', 'POST', 'GET', 'TRACE', 'PATCH', 'DELETE', 'CONNECT', 'OPTIONS'])
          .exactOptional(),
        min_recv: z.int().nullable().exactOptional(),
        ok_status: z.enum(['L7OK', 'L7OKC', 'L6OK', 'L4OK']).exactOptional(),
        on_error: z.string().exactOptional(),
        on_success: z.string().exactOptional(),
        pattern: z.string().exactOptional(),
        port: z.int().min(1).max(65535).nullable().exactOptional(),
        port_string: z.string().exactOptional(),
        proto: z.string().exactOptional(),
        send_proxy: z.boolean().exactOptional(),
        sni: z.string().exactOptional(),
        ssl: z.boolean().exactOptional(),
        'status-code': z.string().exactOptional(),
        tout_status: z.enum(['L7TOUT', 'L6TOUT', 'L4TOUT']).exactOptional(),
        type: z.enum([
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
        uri: z.string().exactOptional(),
        uri_log_format: z.string().exactOptional(),
        var_expr: z.string().exactOptional(),
        var_format: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        via_socks4: z.boolean().exactOptional(),
      }),
    )
    .output(HttpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecksParentNameTcpChecks: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(TcpChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHealthchecksParentNameTcpChecks: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: TcpChecksSchema,
      }),
    )
    .output(TcpChecksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(TcpCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        action: z.enum([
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
        addr: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        alpn: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        check_comment: z.string().exactOptional(),
        data: z.string().exactOptional(),
        default: z.boolean().exactOptional(),
        error_status: z.enum(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']).exactOptional(),
        exclamation_mark: z.boolean().exactOptional(),
        fmt: z.string().exactOptional(),
        hex_fmt: z.string().exactOptional(),
        hex_string: z.string().exactOptional(),
        linger: z.boolean().exactOptional(),
        match: z
          .enum(['string', 'rstring', 'string-lf', 'binary', 'rbinary', 'binary-lf'])
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        min_recv: z.int().exactOptional(),
        ok_status: z.enum(['L7OK', 'L7OKC', 'L6OK', 'L4OK']).exactOptional(),
        on_error: z.string().exactOptional(),
        on_success: z.string().exactOptional(),
        pattern: z.string().exactOptional(),
        port: z.int().min(1).max(65535).nullable().exactOptional(),
        port_string: z.string().exactOptional(),
        proto: z.string().exactOptional(),
        send_proxy: z.boolean().exactOptional(),
        sni: z.string().exactOptional(),
        ssl: z.boolean().exactOptional(),
        'status-code': z.string().exactOptional(),
        tout_status: z.enum(['L7TOUT', 'L6TOUT', 'L4TOUT']).exactOptional(),
        var_expr: z.string().exactOptional(),
        var_fmt: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        via_socks4: z.boolean().exactOptional(),
      }),
    )
    .output(TcpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        action: z.enum([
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
        addr: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        alpn: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        check_comment: z.string().exactOptional(),
        data: z.string().exactOptional(),
        default: z.boolean().exactOptional(),
        error_status: z.enum(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']).exactOptional(),
        exclamation_mark: z.boolean().exactOptional(),
        fmt: z.string().exactOptional(),
        hex_fmt: z.string().exactOptional(),
        hex_string: z.string().exactOptional(),
        linger: z.boolean().exactOptional(),
        match: z
          .enum(['string', 'rstring', 'string-lf', 'binary', 'rbinary', 'binary-lf'])
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        min_recv: z.int().exactOptional(),
        ok_status: z.enum(['L7OK', 'L7OKC', 'L6OK', 'L4OK']).exactOptional(),
        on_error: z.string().exactOptional(),
        on_success: z.string().exactOptional(),
        pattern: z.string().exactOptional(),
        port: z.int().min(1).max(65535).nullable().exactOptional(),
        port_string: z.string().exactOptional(),
        proto: z.string().exactOptional(),
        send_proxy: z.boolean().exactOptional(),
        sni: z.string().exactOptional(),
        ssl: z.boolean().exactOptional(),
        'status-code': z.string().exactOptional(),
        tout_status: z.enum(['L7TOUT', 'L6TOUT', 'L4TOUT']).exactOptional(),
        var_expr: z.string().exactOptional(),
        var_fmt: z.string().exactOptional(),
        var_name: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        var_scope: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        via_socks4: z.boolean().exactOptional(),
      }),
    )
    .output(TcpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHttpErrorsSections: t.procedure
    .input(z.object({ transaction_id: z.string().exactOptional() }))
    .output(HttpErrorsSectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationHttpErrorsSections: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        error_files: z.array(ErrorfileSchema),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        name: z.string().regex(/^[A-Za-z0-9-_]+$/),
      }),
    )
    .output(HttpErrorsSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHttpErrorsSectionsName: t.procedure
    .input(z.object({ name: z.string(), transaction_id: z.string().exactOptional() }))
    .output(HttpErrorsSectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHttpErrorsSectionsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        error_files: z.array(ErrorfileSchema),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
      }),
    )
    .output(HttpErrorsSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationHttpErrorsSectionsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHttpHardenings: t.procedure
    .input(z.object({ transaction_id: z.string().exactOptional() }))
    .output(HttpHardeningsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationHttpHardenings: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        all: z
          .enum(['on', 'off'])
          .meta({ description: 'Enables or disables every hardening check.' })
          .exactOptional(),
        all_delete: z
          .enum(['on', 'off'])
          .meta({ description: 'Enables or disables every delete check.' })
          .exactOptional(),
        all_reject: z
          .enum(['on', 'off'])
          .meta({ description: 'Enables or disables every reject check.' })
          .exactOptional(),
        delete_all_trailer_fields: z
          .enum(['on', 'off'])
          .meta({ description: 'Deletes all trailer fields.' })
          .exactOptional(),
        delete_underscore_in_header_name: z
          .enum(['on', 'off'])
          .meta({ description: 'Deletes header fields whose name contains an underscore.' })
          .exactOptional(),
        delete_underscore_in_trailer_name: z
          .enum(['on', 'off'])
          .meta({ description: 'Deletes trailer fields whose name contains an underscore.' })
          .exactOptional(),
        delete_unregistered_header_fields: z
          .enum(['on', 'off'])
          .meta({ description: 'Deletes unregistered header fields.' })
          .exactOptional(),
        delete_unregistered_trailer_fields: z
          .enum(['on', 'off'])
          .meta({ description: 'Deletes unregistered trailer fields.' })
          .exactOptional(),
        from: z
          .string()
          .regex(/^[A-Za-z0-9-_.:]+$/)
          .meta({ description: 'Profile whose settings are copied when this profile is declared.' })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        name: z
          .string()
          .regex(/^[A-Za-z0-9-_.:]+$/)
          .meta({
            description:
              'Name of the HTTP hardening profile. The reserved name "auto" cannot be declared.',
          }),
        reject_content_length_leading_zero: z
          .enum(['on', 'off'])
          .meta({ description: 'Rejects a Content-Length value with a leading zero.' })
          .exactOptional(),
        reject_content_length_with_te: z
          .enum(['on', 'off'])
          .meta({
            description: 'Rejects a message carrying both Content-Length and Transfer-Encoding.',
          })
          .exactOptional(),
        reject_ctl_in_header_trailer: z
          .enum(['on', 'off'])
          .meta({ description: 'Rejects control characters in header or trailer values.' })
          .exactOptional(),
        reject_duplicate_host_header: z
          .enum(['on', 'off'])
          .meta({ description: 'Rejects duplicate Host headers.' })
          .exactOptional(),
        reject_header_trailer_folding: z
          .enum(['on', 'off'])
          .meta({ description: 'Rejects folded header or trailer lines.' })
          .exactOptional(),
        reject_lowercase_method: z
          .enum(['on', 'off'])
          .meta({ description: 'Rejects methods containing lowercase characters.' })
          .exactOptional(),
        reject_underscore_in_header_name: z
          .enum(['on', 'off'])
          .meta({ description: 'Rejects header names containing an underscore.' })
          .exactOptional(),
        reject_underscore_in_trailer_name: z
          .enum(['on', 'off'])
          .meta({ description: 'Rejects trailer names containing an underscore.' })
          .exactOptional(),
      }),
    )
    .output(HttpHardeningSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHttpHardeningsName: t.procedure
    .input(z.object({ name: z.string(), transaction_id: z.string().exactOptional() }))
    .output(HttpHardeningSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHttpHardeningsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        all: z
          .enum(['on', 'off'])
          .meta({ description: 'Enables or disables every hardening check.' })
          .exactOptional(),
        all_delete: z
          .enum(['on', 'off'])
          .meta({ description: 'Enables or disables every delete check.' })
          .exactOptional(),
        all_reject: z
          .enum(['on', 'off'])
          .meta({ description: 'Enables or disables every reject check.' })
          .exactOptional(),
        delete_all_trailer_fields: z
          .enum(['on', 'off'])
          .meta({ description: 'Deletes all trailer fields.' })
          .exactOptional(),
        delete_underscore_in_header_name: z
          .enum(['on', 'off'])
          .meta({ description: 'Deletes header fields whose name contains an underscore.' })
          .exactOptional(),
        delete_underscore_in_trailer_name: z
          .enum(['on', 'off'])
          .meta({ description: 'Deletes trailer fields whose name contains an underscore.' })
          .exactOptional(),
        delete_unregistered_header_fields: z
          .enum(['on', 'off'])
          .meta({ description: 'Deletes unregistered header fields.' })
          .exactOptional(),
        delete_unregistered_trailer_fields: z
          .enum(['on', 'off'])
          .meta({ description: 'Deletes unregistered trailer fields.' })
          .exactOptional(),
        from: z
          .string()
          .regex(/^[A-Za-z0-9-_.:]+$/)
          .meta({ description: 'Profile whose settings are copied when this profile is declared.' })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        reject_content_length_leading_zero: z
          .enum(['on', 'off'])
          .meta({ description: 'Rejects a Content-Length value with a leading zero.' })
          .exactOptional(),
        reject_content_length_with_te: z
          .enum(['on', 'off'])
          .meta({
            description: 'Rejects a message carrying both Content-Length and Transfer-Encoding.',
          })
          .exactOptional(),
        reject_ctl_in_header_trailer: z
          .enum(['on', 'off'])
          .meta({ description: 'Rejects control characters in header or trailer values.' })
          .exactOptional(),
        reject_duplicate_host_header: z
          .enum(['on', 'off'])
          .meta({ description: 'Rejects duplicate Host headers.' })
          .exactOptional(),
        reject_header_trailer_folding: z
          .enum(['on', 'off'])
          .meta({ description: 'Rejects folded header or trailer lines.' })
          .exactOptional(),
        reject_lowercase_method: z
          .enum(['on', 'off'])
          .meta({ description: 'Rejects methods containing lowercase characters.' })
          .exactOptional(),
        reject_underscore_in_header_name: z
          .enum(['on', 'off'])
          .meta({ description: 'Rejects header names containing an underscore.' })
          .exactOptional(),
        reject_underscore_in_trailer_name: z
          .enum(['on', 'off'])
          .meta({ description: 'Rejects trailer names containing an underscore.' })
          .exactOptional(),
      }),
    )
    .output(HttpHardeningSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationHttpHardeningsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwards: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(LogForwardsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLogForwards: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: LogForwardSchema,
      }),
    )
    .output(LogForwardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(LogForwardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogForwardsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: LogForwardSchema,
      }),
    )
    .output(LogForwardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLogForwardsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameBinds: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(BindsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLogForwardsParentNameBinds: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: BindSchema,
      }),
    )
    .output(BindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameBindsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(BindSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogForwardsParentNameBindsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: BindSchema,
      }),
    )
    .output(BindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLogForwardsParentNameBindsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameDgramBinds: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(DgramBindsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLogForwardsParentNameDgramBinds: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        address: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        interface: z.string().exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        name: z.string().regex(/^[^\s]+$/),
        namespace: z.string().exactOptional(),
        port: z.int().min(1).max(65535).nullable().exactOptional(),
        'port-range-end': z.int().min(1).max(65535).nullable().exactOptional(),
        transparent: z.boolean().exactOptional(),
      }),
    )
    .output(DgramBindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameDgramBindsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(DgramBindSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogForwardsParentNameDgramBindsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        address: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        interface: z.string().exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        namespace: z.string().exactOptional(),
        port: z.int().min(1).max(65535).nullable().exactOptional(),
        'port-range-end': z.int().min(1).max(65535).nullable().exactOptional(),
        transparent: z.boolean().exactOptional(),
      }),
    )
    .output(DgramBindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLogForwardsParentNameDgramBindsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameLogTargets: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(LogTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogForwardsParentNameLogTargets: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: LogTargetsSchema,
      }),
    )
    .output(LogTargetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(LogTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        address: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        facility: z
          .enum([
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
          ])
          .exactOptional(),
        format: z
          .enum(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw'])
          .exactOptional(),
        global: z.boolean().exactOptional(),
        length: z.int().exactOptional(),
        level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        minlevel: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        nolog: z.boolean().exactOptional(),
        profile: z.string().exactOptional(),
        sample_range: z.string().exactOptional(),
        sample_size: z.int().exactOptional(),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        address: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        facility: z
          .enum([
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
          ])
          .exactOptional(),
        format: z
          .enum(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw'])
          .exactOptional(),
        global: z.boolean().exactOptional(),
        length: z.int().exactOptional(),
        level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        minlevel: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        nolog: z.boolean().exactOptional(),
        profile: z.string().exactOptional(),
        sample_range: z.string().exactOptional(),
        sample_size: z.int().exactOptional(),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogProfiles: t.procedure
    .input(z.object({ transaction_id: z.string().exactOptional() }))
    .output(LogProfilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLogProfiles: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        log_tag: z
          .string()
          .meta({ description: 'Override syslog log tag set by other "log-tag" directives.' })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        name: z.string().min(1).meta({ description: 'Name of the logging profile.' }),
        steps: LogProfileStepsSchema.exactOptional(),
      }),
    )
    .output(LogProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogProfilesName: t.procedure
    .input(z.object({ name: z.string(), transaction_id: z.string().exactOptional() }))
    .output(LogProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogProfilesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        log_tag: z
          .string()
          .meta({ description: 'Override syslog log tag set by other "log-tag" directives.' })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        steps: LogProfileStepsSchema.exactOptional(),
      }),
    )
    .output(LogProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLogProfilesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLoggersSections: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(LoggersSectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLoggersSections: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: LoggersSectionSchema,
      }),
    )
    .output(LoggersSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLoggersSectionsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(LoggersSectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLoggersSectionsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: LoggersSectionSchema,
      }),
    )
    .output(LoggersSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLoggersSectionsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLoggersSectionsParentNameLogTargets: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(LogTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLoggersSectionsParentNameLogTargets: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: LogTargetsSchema,
      }),
    )
    .output(LogTargetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(LogTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        address: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        facility: z
          .enum([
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
          ])
          .exactOptional(),
        format: z
          .enum(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw'])
          .exactOptional(),
        global: z.boolean().exactOptional(),
        length: z.int().exactOptional(),
        level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        minlevel: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        nolog: z.boolean().exactOptional(),
        profile: z.string().exactOptional(),
        sample_range: z.string().exactOptional(),
        sample_size: z.int().exactOptional(),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        address: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        facility: z
          .enum([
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
          ])
          .exactOptional(),
        format: z
          .enum(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw'])
          .exactOptional(),
        global: z.boolean().exactOptional(),
        length: z.int().exactOptional(),
        level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        minlevel: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        nolog: z.boolean().exactOptional(),
        profile: z.string().exactOptional(),
        sample_range: z.string().exactOptional(),
        sample_size: z.int().exactOptional(),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationMailerEntries: t.procedure
    .input(z.object({ mailers_section: z.string(), transaction_id: z.string().exactOptional() }))
    .output(MailerEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationMailerEntries: t.procedure
    .input(
      z.object({
        mailers_section: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        address: z.string().regex(/^\S+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        name: z.string().regex(/^[A-Za-z0-9-_${}"]+$/),
        port: z.int().min(1).max(65535),
      }),
    )
    .output(MailerEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationMailerEntriesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        mailers_section: z.string(),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(MailerEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationMailerEntriesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        mailers_section: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        address: z.string().regex(/^\S+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        port: z.int().min(1).max(65535),
      }),
    )
    .output(MailerEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationMailerEntriesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        mailers_section: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationMailersSection: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(MailersSectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationMailersSection: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: MailersSectionSchema,
      }),
    )
    .output(MailersSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationMailersSectionName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(MailersSectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationMailersSectionName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: MailersSectionSchema,
      }),
    )
    .output(MailersSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationMailersSectionName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationNameservers: t.procedure
    .input(z.object({ resolver: z.string(), transaction_id: z.string().exactOptional() }))
    .output(NameserversSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationNameservers: t.procedure
    .input(
      z.object({
        resolver: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        address: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        name: z.string().regex(/^[A-Za-z0-9-_.:${}"]+$/),
        port: z.int().min(1).max(65535).nullable().exactOptional(),
      }),
    )
    .output(NameserverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationNameserversName: t.procedure
    .input(
      z.object({
        name: z.string(),
        resolver: z.string(),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(NameserverSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationNameserversName: t.procedure
    .input(
      z.object({
        name: z.string(),
        resolver: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        address: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        port: z.int().min(1).max(65535).nullable().exactOptional(),
      }),
    )
    .output(NameserverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationNameserversName: t.procedure
    .input(
      z.object({
        name: z.string(),
        resolver: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeerEntries: t.procedure
    .input(z.object({ peer_section: z.string(), transaction_id: z.string().exactOptional() }))
    .output(PeerEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeerEntries: t.procedure
    .input(
      z.object({
        peer_section: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        address: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        name: z.string().regex(/^[A-Za-z0-9-_.:${}"]+$/),
        port: z.int().min(1).max(65535).nullable(),
        shard: z.int().exactOptional(),
      }),
    )
    .output(PeerEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeerEntriesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        peer_section: z.string(),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(PeerEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeerEntriesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        peer_section: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        address: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        port: z.int().min(1).max(65535).nullable(),
        shard: z.int().exactOptional(),
      }),
    )
    .output(PeerEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeerEntriesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        peer_section: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeerSection: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(PeerSectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeerSection: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: PeerSectionSchema,
      }),
    )
    .output(PeerSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeerSectionName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(PeerSectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeerSectionName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameBinds: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(BindsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeersParentNameBinds: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: BindSchema,
      }),
    )
    .output(BindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameBindsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(BindSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeersParentNameBindsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: BindSchema,
      }),
    )
    .output(BindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeersParentNameBindsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameLogTargets: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(LogTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeersParentNameLogTargets: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: LogTargetsSchema,
      }),
    )
    .output(LogTargetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(LogTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeersParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        address: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        facility: z
          .enum([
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
          ])
          .exactOptional(),
        format: z
          .enum(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw'])
          .exactOptional(),
        global: z.boolean().exactOptional(),
        length: z.int().exactOptional(),
        level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        minlevel: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        nolog: z.boolean().exactOptional(),
        profile: z.string().exactOptional(),
        sample_range: z.string().exactOptional(),
        sample_size: z.int().exactOptional(),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeersParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        address: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        facility: z
          .enum([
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
          ])
          .exactOptional(),
        format: z
          .enum(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw'])
          .exactOptional(),
        global: z.boolean().exactOptional(),
        length: z.int().exactOptional(),
        level: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        loggers: z
          .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
          .meta({
            description:
              'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        minlevel: z
          .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
          .exactOptional(),
        nolog: z.boolean().exactOptional(),
        profile: z.string().exactOptional(),
        sample_range: z.string().exactOptional(),
        sample_size: z.int().exactOptional(),
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeersParentNameLogTargetsIndex: t.procedure
    .input(
      z.object({
        index: z.int(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameServers: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(ServersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeersParentNameServers: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: ServerSchema,
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameServersName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(ServerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeersParentNameServersName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: ServerSchema,
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeersParentNameServersName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameTables: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(TablesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeersParentNameTables: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        expire: z
          .string()
          .regex(/^\d+(ms|s|m|h|d)?$/)
          .nullable()
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        name: z.string(),
        no_purge: z.boolean().exactOptional(),
        recv_only: z.boolean().exactOptional(),
        size: z
          .string()
          .regex(/^\d+(k|K|m|M|g|G)?$/)
          .exactOptional(),
        store: z.string().exactOptional(),
        type: z.enum(['ip', 'integer', 'string', 'binary']).exactOptional(),
        type_len: z.int().nullable().exactOptional(),
        write_to: z.string().nullable().exactOptional(),
      }),
    )
    .output(TableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameTablesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(TableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeersParentNameTablesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        expire: z
          .string()
          .regex(/^\d+(ms|s|m|h|d)?$/)
          .nullable()
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        no_purge: z.boolean().exactOptional(),
        recv_only: z.boolean().exactOptional(),
        size: z
          .string()
          .regex(/^\d+(k|K|m|M|g|G)?$/)
          .exactOptional(),
        store: z.string().exactOptional(),
        type: z.enum(['ip', 'integer', 'string', 'binary']).exactOptional(),
        type_len: z.int().nullable().exactOptional(),
        write_to: z.string().nullable().exactOptional(),
      }),
    )
    .output(TableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeersParentNameTablesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationRaw: t.procedure
    .input(
      z.object({ transaction_id: z.string().exactOptional(), version: z.int().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationRaw: t.procedure
    .input(
      z.object({
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        skip_version: z.boolean().default(false).exactOptional(),
        skip_reload: z.boolean().default(false).exactOptional(),
        only_validate: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationResolvers: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ResolversSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationResolvers: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: ResolverSchema,
      }),
    )
    .output(ResolverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationResolversName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ResolverSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationResolversName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: ResolverSchema,
      }),
    )
    .output(ResolverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationResolversName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationRings: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(RingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationRings: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: RingSchema,
      }),
    )
    .output(RingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationRingsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(RingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationRingsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: RingSchema,
      }),
    )
    .output(RingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationRingsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationRingsParentNameServers: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(ServersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationRingsParentNameServers: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: ServerSchema,
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationRingsParentNameServersName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(ServerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationRingsParentNameServersName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        body: ServerSchema,
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationRingsParentNameServersName: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationTraces: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TracesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationTraces: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        entries: TraceEntriesSchema.exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
      }),
    )
    .output(TracesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationTraces: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        entries: TraceEntriesSchema.exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
      }),
    )
    .output(TracesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationTraces: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationTracesEntries: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        trace: z.string().min(1).meta({ description: 'Trace parameters' }),
      }),
    )
    .output(TraceEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationTracesEntries: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        trace: z.string().min(1).meta({ description: 'Trace parameters' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationUserlists: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(UserlistsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationUserlists: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
        body: UserlistSchema,
      }),
    )
    .output(UserlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationUserlistsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(UserlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationUserlistsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationUsers: t.procedure
    .input(z.object({ userlist: z.string(), transaction_id: z.string().exactOptional() }))
    .output(UsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationUsers: t.procedure
    .input(
      z.object({
        userlist: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        groups: z.string().exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        password: z.string(),
        secure_password: z.boolean(),
        username: z.string().regex(/^[A-Za-z0-9-_.:${}"]+$/),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationUsersUsername: t.procedure
    .input(
      z.object({
        username: z.string(),
        userlist: z.string(),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationUsersUsername: t.procedure
    .input(
      z.object({
        username: z.string(),
        userlist: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        groups: z.string().exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        password: z.string(),
        secure_password: z.boolean(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationUsersUsername: t.procedure
    .input(
      z.object({
        username: z.string(),
        userlist: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationVersion: t.procedure
    .input(z.object({ transaction_id: z.string().exactOptional() }))
    .output(z.int())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyReloads: t.procedure.output(ReloadsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyReloadsId: t.procedure
    .input(z.object({ id: z.string().regex(/^\d{4}-\d{2}-\d{2}-\d+$/) }))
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
    .input(z.object({ id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(AclFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeAclsParentNameEntries: t.procedure
    .input(z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(AclFilesEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeAclsParentNameEntries: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        body: AclFilesEntriesSchema,
      }),
    )
    .output(AclFilesEntriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeAclsParentNameEntries: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        value: z.string().exactOptional(),
      }),
    )
    .output(AclFileEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeAclsParentNameEntriesId: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    )
    .output(AclFileEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeAclsParentNameEntriesId: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeAcme: t.procedure.output(AcmeStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putServicesHaproxyRuntimeAcme: t.procedure
    .input(z.object({ certificate: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeBackendsParentNameServers: t.procedure
    .input(z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(RuntimeServersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeBackendsParentNameServers: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        address: z
          .string()
          .regex(/^[^\s]+$/)
          .meta({ readOnly: true })
          .exactOptional(),
        'agent-addr': z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        'agent-check': z.enum(['enabled', 'disabled']).exactOptional(),
        'agent-inter': z.int().min(0).nullable().exactOptional(),
        'agent-port': z.int().min(1).max(65535).nullable().exactOptional(),
        'agent-send': z.string().exactOptional(),
        allow_0rtt: z.boolean().exactOptional(),
        alpn: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        backup: z.enum(['enabled', 'disabled']).exactOptional(),
        check: z.enum(['enabled', 'disabled']).exactOptional(),
        'check-send-proxy': z.enum(['enabled', 'disabled']).exactOptional(),
        'check-sni': z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        'check-ssl': z.enum(['enabled', 'disabled']).exactOptional(),
        check_alpn: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        check_proto: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        check_via_socks4: z.enum(['enabled', 'disabled']).exactOptional(),
        ciphers: z.string().exactOptional(),
        ciphersuites: z.string().exactOptional(),
        crl_file: z.string().exactOptional(),
        downinter: z.int().min(0).nullable().exactOptional(),
        error_limit: z.int().nullable().exactOptional(),
        fall: z.int().nullable().exactOptional(),
        fastinter: z.int().min(0).nullable().exactOptional(),
        force_sslv3: z.enum(['enabled', 'disabled']).exactOptional(),
        force_tlsv10: z.enum(['enabled', 'disabled']).exactOptional(),
        force_tlsv11: z.enum(['enabled', 'disabled']).exactOptional(),
        force_tlsv12: z.enum(['enabled', 'disabled']).exactOptional(),
        force_tlsv13: z.enum(['enabled', 'disabled']).exactOptional(),
        health_check_address: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        health_check_port: z.int().min(1).max(65535).nullable().exactOptional(),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        inter: z.int().min(0).nullable().exactOptional(),
        maintenance: z.enum(['enabled', 'disabled']).exactOptional(),
        maxconn: z.int().nullable().exactOptional(),
        maxqueue: z.int().nullable().exactOptional(),
        minconn: z.int().nullable().exactOptional(),
        name: z.string().meta({ readOnly: true }).exactOptional(),
        no_sslv3: z.enum(['enabled', 'disabled']).exactOptional(),
        no_tlsv10: z.enum(['enabled', 'disabled']).exactOptional(),
        no_tlsv11: z.enum(['enabled', 'disabled']).exactOptional(),
        no_tlsv12: z.enum(['enabled', 'disabled']).exactOptional(),
        no_tlsv13: z.enum(['enabled', 'disabled']).exactOptional(),
        npn: z.string().exactOptional(),
        observe: z.enum(['layer4', 'layer7']).exactOptional(),
        'on-error': z
          .enum(['fastinter', 'fail-check', 'sudden-death', 'mark-down'])
          .exactOptional(),
        'on-marked-down': z.literal('shutdown-sessions').exactOptional(),
        'on-marked-up': z.literal('shutdown-backup-sessions').exactOptional(),
        pool_low_conn: z.int().nullable().exactOptional(),
        pool_max_conn: z.int().nullable().exactOptional(),
        pool_purge_delay: z.int().min(0).nullable().exactOptional(),
        port: z.int().min(1).max(65535).nullable().meta({ readOnly: true }).exactOptional(),
        proto: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        'proxy-v2-options': z
          .array(
            z.enum([
              'authority',
              'cert-cn',
              'cert-key',
              'cert-sig',
              'crc32c',
              'ssl',
              'ssl-cipher',
              'unique-id',
            ]),
          )
          .exactOptional(),
        rise: z.int().nullable().exactOptional(),
        'send-proxy': z.enum(['enabled', 'disabled']).exactOptional(),
        'send-proxy-v2': z.enum(['enabled', 'disabled']).exactOptional(),
        send_proxy_v2_ssl: z.enum(['enabled', 'disabled']).exactOptional(),
        send_proxy_v2_ssl_cn: z.enum(['enabled', 'disabled']).exactOptional(),
        slowstart: z.int().min(0).nullable().exactOptional(),
        sni: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        source: z.string().exactOptional(),
        ssl: z.enum(['enabled', 'disabled']).exactOptional(),
        ssl_cafile: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        ssl_certificate: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        ssl_max_ver: z.enum(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']).exactOptional(),
        ssl_min_ver: z.enum(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']).exactOptional(),
        ssl_reuse: z.enum(['enabled', 'disabled']).exactOptional(),
        tfo: z.enum(['enabled', 'disabled']).exactOptional(),
        tls_tickets: z.enum(['enabled', 'disabled']).exactOptional(),
        track: z.string().exactOptional(),
        verify: z.enum(['none', 'required']).exactOptional(),
        verifyhost: z.string().exactOptional(),
        weight: z.int().nullable().exactOptional(),
        ws: z.enum(['auto', 'h1', 'h2']).exactOptional(),
      }),
    )
    .output(RuntimeAddServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeBackendsParentNameServersName: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    )
    .output(RuntimeServerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeBackendsParentNameServersName: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        address: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        admin_state: z.enum(['ready', 'maint', 'drain']).exactOptional(),
        agent_addr: z.string().meta({ readOnly: true }).exactOptional(),
        agent_port: z.int().min(0).max(65535).nullable().meta({ readOnly: true }).exactOptional(),
        agent_state: z.int().nullable().meta({ readOnly: true }).exactOptional(),
        backend_forced_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
        backend_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
        backend_name: z.string().meta({ readOnly: true }).exactOptional(),
        check_addr: z.string().meta({ readOnly: true }).exactOptional(),
        check_health: z.int().nullable().meta({ readOnly: true }).exactOptional(),
        check_port: z.int().min(0).max(65535).nullable().meta({ readOnly: true }).exactOptional(),
        check_result: z.int().nullable().meta({ readOnly: true }).exactOptional(),
        check_state: z.int().nullable().meta({ readOnly: true }).exactOptional(),
        check_status: z.int().nullable().meta({ readOnly: true }).exactOptional(),
        forced_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
        fqdn: z.string().meta({ readOnly: true }).exactOptional(),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        iweight: z.int().nullable().meta({ readOnly: true }).exactOptional(),
        last_time_change: z.int().nullable().meta({ readOnly: true }).exactOptional(),
        operational_state: z.enum(['up', 'down', 'stopping']).exactOptional(),
        port: z.int().min(1).max(65535).nullable().exactOptional(),
        srvrecord: z.string().meta({ readOnly: true }).exactOptional(),
        use_ssl: z.boolean().meta({ readOnly: true }).exactOptional(),
        uweight: z.int().nullable().meta({ readOnly: true }).exactOptional(),
        weight: z.int().nullable().exactOptional(),
      }),
    )
    .output(RuntimeServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeBackendsParentNameServersName: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeInfo: t.procedure.output(ProcessInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyRuntimeMaps: t.procedure
    .input(z.object({ include_unmanaged: z.boolean().default(false).exactOptional() }))
    .output(MapsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeMapsName: t.procedure
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(MapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeMapsName: t.procedure
    .input(
      z.object({
        name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        force_sync: z.boolean().default(false).exactOptional(),
        body: MapEntriesSchema,
      }),
    )
    .output(MapEntriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeMapsName: t.procedure
    .input(
      z.object({
        name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        forceDelete: z.boolean().exactOptional(),
        force_sync: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeMapsParentNameEntries: t.procedure
    .input(z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(MapEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeMapsParentNameEntries: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        force_sync: z.boolean().default(false).exactOptional(),
        body: MapEntriesSchema,
      }),
    )
    .output(MapEntriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeMapsParentNameEntries: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        force_sync: z.boolean().default(false).exactOptional(),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        key: z.string().exactOptional(),
        value: z.string().exactOptional(),
      }),
    )
    .output(MapEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeMapsParentNameEntriesId: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    )
    .output(MapEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeMapsParentNameEntriesId: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        force_sync: z.boolean().default(false).exactOptional(),
        value: z.string().meta({ description: 'Map value' }),
      }),
    )
    .output(MapEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeMapsParentNameEntriesId: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        force_sync: z.boolean().default(false).exactOptional(),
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
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(SslCaFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeSslCaFilesName: t.procedure
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeSslCaFilesName: t.procedure
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeSslCaFilesNameEntries: t.procedure
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(SslCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeSslCaFilesNameEntriesIndex: t.procedure
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), index: z.int().min(0) }))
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
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(SslCertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeSslCertsName: t.procedure
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeSslCertsName: t.procedure
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
      z.object({
        name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        index: z.int().min(1).nullable().exactOptional(),
      }),
    )
    .output(SslCrlEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeSslCrlFilesName: t.procedure
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeSslCrlFilesName: t.procedure
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeSslCrtLists: t.procedure.output(SslCrtListsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyRuntimeSslCrtListsEntries: t.procedure
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(SslCrtListEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeSslCrtListsEntries: t.procedure
    .input(
      z.object({
        name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        file: z.string().exactOptional(),
        line_number: z.int().min(0).exactOptional(),
        sni_filter: z.array(z.string()).exactOptional(),
        ssl_bind_config: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeSslCrtListsEntries: t.procedure
    .input(
      z.object({
        name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        cert_file: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        line_number: z.int().min(1).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeStickTables: t.procedure.output(StickTablesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyRuntimeStickTablesName: t.procedure
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(StickTableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeStickTablesParentNameEntries: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        filter: z
          .string()
          .regex(/^[^\r\n;#]+$/)
          .exactOptional(),
        key: z
          .string()
          .regex(/^[^\r\n;#]+$/)
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(StickTableEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeStickTablesParentNameEntries: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        data_type: StickTableEntrySchema,
        key: z.string().regex(/^[^\r\n;#]+$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySites: t.procedure
    .input(z.object({ transaction_id: z.string().exactOptional() }))
    .output(SitesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySites: t.procedure
    .input(
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        farms: z
          .array(
            z.object({
              balance: BalanceSchema.exactOptional(),
              cond: z.enum(['if', 'unless']).exactOptional(),
              cond_test: z.string().exactOptional(),
              forwardfor: ForwardforSchema.exactOptional(),
              mode: z.enum(['http', 'tcp']).exactOptional(),
              name: z.string().regex(/^[A-Za-z0-9-_.:]+$/),
              servers: z.array(ServerSchema).exactOptional(),
              use_as: z.enum(['default', 'conditional']),
            }),
          )
          .exactOptional(),
        name: z.string().regex(/^[A-Za-z0-9-_.:]+$/),
        service: z
          .object({
            http_connection_mode: z
              .enum([
                'http-tunnel',
                'httpclose',
                'forced-close',
                'http-server-close',
                'http-keep-alive',
              ])
              .exactOptional(),
            listeners: z.array(BindSchema).exactOptional(),
            maxconn: z.int().nullable().exactOptional(),
            mode: z.enum(['http', 'tcp']).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySitesName: t.procedure
    .input(z.object({ name: z.string(), transaction_id: z.string().exactOptional() }))
    .output(SiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxySitesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
        farms: z
          .array(
            z.object({
              balance: BalanceSchema.exactOptional(),
              cond: z.enum(['if', 'unless']).exactOptional(),
              cond_test: z.string().exactOptional(),
              forwardfor: ForwardforSchema.exactOptional(),
              mode: z.enum(['http', 'tcp']).exactOptional(),
              name: z.string().regex(/^[A-Za-z0-9-_.:]+$/),
              servers: z.array(ServerSchema).exactOptional(),
              use_as: z.enum(['default', 'conditional']),
            }),
          )
          .exactOptional(),
        service: z
          .object({
            http_connection_mode: z
              .enum([
                'http-tunnel',
                'httpclose',
                'forced-close',
                'http-server-close',
                'http-keep-alive',
              ])
              .exactOptional(),
            listeners: z.array(BindSchema).exactOptional(),
            maxconn: z.int().nullable().exactOptional(),
            mode: z.enum(['http', 'tcp']).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySitesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(z.int())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFiles: t.procedure.output(SpoeFilesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServicesHaproxySpoeSpoeFiles: t.procedure.output(z.string()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxySpoeSpoeFilesName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.object({ data: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesName: t.procedure
    .input(z.object({ name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopes: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(SpoeScopesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySpoeSpoeFilesParentNameScopes: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        body: SpoeScopeSchema,
      }),
    )
    .output(SpoeScopeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesName: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        name: z.string(),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(SpoeScopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesParentNameScopesName: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgents: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(SpoeAgentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgents: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        async: z.enum(['enabled', 'disabled']).exactOptional(),
        'continue-on-error': z.literal('enabled').exactOptional(),
        'dontlog-normal': z.enum(['enabled', 'disabled']).exactOptional(),
        'engine-name': z.string().exactOptional(),
        'force-set-var': z.literal('enabled').exactOptional(),
        groups: z.string().exactOptional(),
        hello_timeout: z.int().exactOptional(),
        idle_timeout: z.int().exactOptional(),
        log: LogTargetsSchema.exactOptional(),
        'max-frame-size': z.int().exactOptional(),
        'max-waiting-frames': z.int().exactOptional(),
        maxconnrate: z.int().exactOptional(),
        maxerrrate: z.int().exactOptional(),
        messages: z.string().exactOptional(),
        name: z.string(),
        'option_set-on-error': z
          .string()
          .regex(/^[A-Za-z0-9-_.]+$/)
          .exactOptional(),
        'option_set-process-time': z
          .string()
          .regex(/^[A-Za-z0-9-_.]+$/)
          .exactOptional(),
        'option_set-total-time': z
          .string()
          .regex(/^[A-Za-z0-9-_.]+$/)
          .exactOptional(),
        'option_var-prefix': z
          .string()
          .regex(/^[A-Za-z0-9-_.]+$/)
          .exactOptional(),
        pipelining: z.enum(['enabled', 'disabled']).exactOptional(),
        processing_timeout: z.int().exactOptional(),
        'register-var-names': z.string().exactOptional(),
        'send-frag-payload': z.enum(['enabled', 'disabled']).exactOptional(),
        'use-backend': z.string().exactOptional(),
      }),
    )
    .output(SpoeAgentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsName: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(SpoeAgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsName: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        async: z.enum(['enabled', 'disabled']).exactOptional(),
        'continue-on-error': z.literal('enabled').exactOptional(),
        'dontlog-normal': z.enum(['enabled', 'disabled']).exactOptional(),
        'engine-name': z.string().exactOptional(),
        'force-set-var': z.literal('enabled').exactOptional(),
        groups: z.string().exactOptional(),
        hello_timeout: z.int().exactOptional(),
        idle_timeout: z.int().exactOptional(),
        log: LogTargetsSchema.exactOptional(),
        'max-frame-size': z.int().exactOptional(),
        'max-waiting-frames': z.int().exactOptional(),
        maxconnrate: z.int().exactOptional(),
        maxerrrate: z.int().exactOptional(),
        messages: z.string().exactOptional(),
        'option_set-on-error': z
          .string()
          .regex(/^[A-Za-z0-9-_.]+$/)
          .exactOptional(),
        'option_set-process-time': z
          .string()
          .regex(/^[A-Za-z0-9-_.]+$/)
          .exactOptional(),
        'option_set-total-time': z
          .string()
          .regex(/^[A-Za-z0-9-_.]+$/)
          .exactOptional(),
        'option_var-prefix': z
          .string()
          .regex(/^[A-Za-z0-9-_.]+$/)
          .exactOptional(),
        pipelining: z.enum(['enabled', 'disabled']).exactOptional(),
        processing_timeout: z.int().exactOptional(),
        'register-var-names': z.string().exactOptional(),
        'send-frag-payload': z.enum(['enabled', 'disabled']).exactOptional(),
        'use-backend': z.string().exactOptional(),
      }),
    )
    .output(SpoeAgentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsName: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroups: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(SpoeGroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroups: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        messages: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(SpoeGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsName: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(SpoeGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsName: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        messages: z.string().exactOptional(),
      }),
    )
    .output(SpoeGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsName: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessages: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(SpoeMessagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessages: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        acl: AclsSchema.exactOptional(),
        args: z.string().exactOptional(),
        event: z
          .object({
            cond: z.enum(['if', 'unless']).exactOptional(),
            cond_test: z.string().exactOptional(),
            name: z.enum([
              'on-backend-http-request',
              'on-backend-tcp-request',
              'on-client-session',
              'on-frontend-http-request',
              'on-frontend-tcp-request',
              'on-http-response',
              'on-server-session',
              'on-tcp-response',
            ]),
          })
          .exactOptional(),
        name: z.string(),
      }),
    )
    .output(SpoeMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesName: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(SpoeMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesName: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
        acl: AclsSchema.exactOptional(),
        args: z.string().exactOptional(),
        event: z
          .object({
            cond: z.enum(['if', 'unless']).exactOptional(),
            cond_test: z.string().exactOptional(),
            name: z.enum([
              'on-backend-http-request',
              'on-backend-tcp-request',
              'on-client-session',
              'on-frontend-http-request',
              'on-frontend-tcp-request',
              'on-http-response',
              'on-server-session',
              'on-tcp-response',
            ]),
          })
          .exactOptional(),
      }),
    )
    .output(SpoeMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesName: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z.int().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameTransactions: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        status: z.enum(['failed', 'in_progress']).exactOptional(),
      }),
    )
    .output(SpoeTransactionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySpoeSpoeFilesParentNameTransactions: t.procedure
    .input(z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), version: z.int() }))
    .output(SpoeTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameTransactionsId: t.procedure
    .input(z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), id: z.string() }))
    .output(SpoeTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxySpoeSpoeFilesParentNameTransactionsId: t.procedure
    .input(
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        id: z.string(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(SpoeTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesParentNameTransactionsId: t.procedure
    .input(z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStats: t.procedure.output(EndpointsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyStatsNative: t.procedure
    .input(
      z.object({
        type: z.enum(['frontend', 'backend', 'server']).exactOptional(),
        name: z.string().exactOptional(),
        parent: z.string().exactOptional(),
      }),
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
    .input(z.object({ name: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyStorageGeneralName: t.procedure
    .input(
      z.object({
        name: z.string(),
        skip_reload: z.boolean().default(false).exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyStorageGeneralName: t.procedure
    .input(z.object({ name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageMaps: t.procedure.output(MapsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServicesHaproxyStorageMaps: t.procedure.output(MapSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyStorageMapsName: t.procedure.input(z.object({ name: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putServicesHaproxyStorageMapsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        skip_reload: z.boolean().default(false).exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyStorageMapsName: t.procedure
    .input(z.object({ name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageSslCertificates: t.procedure.output(SslCertificatesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServicesHaproxyStorageSslCertificates: t.procedure
    .input(
      z.object({
        skip_reload: z.boolean().default(false).exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(SslCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageSslCertificatesName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(SslCertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyStorageSslCertificatesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        skip_reload: z.boolean().default(false).exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(SslCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyStorageSslCertificatesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        skip_reload: z.boolean().default(false).exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageSslCrtLists: t.procedure.output(SslCrtListFilesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServicesHaproxyStorageSslCrtLists: t.procedure
    .input(z.object({ force_reload: z.boolean().default(false).exactOptional() }))
    .output(SslCrtListFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageSslCrtListsName: t.procedure
    .input(z.object({ name: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyStorageSslCrtListsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        skip_reload: z.boolean().default(false).exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(SslCrtListFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyStorageSslCrtListsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        skip_reload: z.boolean().default(false).exactOptional(),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageSslCrtListsNameEntries: t.procedure
    .input(z.object({ name: z.string() }))
    .output(SslCrtListEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyStorageSslCrtListsNameEntries: t.procedure
    .input(
      z.object({
        name: z.string(),
        force_reload: z.boolean().default(false).exactOptional(),
        file: z.string().exactOptional(),
        line_number: z.int().min(0).exactOptional(),
        sni_filter: z.array(z.string()).exactOptional(),
        ssl_bind_config: z.string().exactOptional(),
      }),
    )
    .output(SslCrtListEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyStorageSslCrtListsNameEntries: t.procedure
    .input(
      z.object({
        name: z.string(),
        certificate: z.string(),
        line_number: z.int().min(0),
        force_reload: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyTransactions: t.procedure
    .input(z.object({ status: z.enum(['failed', 'in_progress']).exactOptional() }))
    .output(TransactionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyTransactions: t.procedure
    .input(z.object({ version: z.int() }))
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyTransactionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyTransactionsId: t.procedure
    .input(z.object({ id: z.string(), force_reload: z.boolean().default(false).exactOptional() }))
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyTransactionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
