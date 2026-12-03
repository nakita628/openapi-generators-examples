import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
  AwsFiltersSchema,
  AwsRegionSchema,
  AwsRegionsSchema,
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
  ConsulSchema,
  ConsulsSchema,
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
  HealthSchema,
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
  InfoSchema,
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
} from './components'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      tags: ['Discovery'],
      summary: 'Return list of root endpoints',
      description: 'Returns a list of root endpoints.',
      successDescription: 'Success',
    })
    .output(EndpointsSchema),
  getHealth: oc
    .route({
      method: 'GET',
      path: '/health',
      tags: ['Health'],
      summary: 'Return managed services health',
      description: 'Return managed services health',
      successDescription: 'Success',
    })
    .output(HealthSchema),
  getInfo: oc
    .route({
      method: 'GET',
      path: '/info',
      tags: ['Information'],
      summary: 'Return API, hardware and OS information',
      description: 'Return API, hardware and OS information',
      successDescription: 'Success',
    })
    .output(InfoSchema),
  getServiceDiscoveryAws: oc
    .route({
      method: 'GET',
      path: '/service_discovery/aws',
      tags: ['ServiceDiscovery'],
      summary: 'Return an array of all configured AWS regions',
      description: 'Return all configured AWS regions.',
      successDescription: 'Successful operation',
    })
    .output(AwsRegionsSchema),
  postServiceDiscoveryAws: oc
    .route({
      method: 'POST',
      path: '/service_discovery/aws',
      tags: ['ServiceDiscovery'],
      summary: 'Add a new AWS region',
      description:
        'Add a new AWS region.\nCredentials are not required in case Dataplane API is running in an EC2 instance with proper IAM role attached.',
      successStatus: 201,
      successDescription: 'Resource created',
    })
    .input(AwsRegionSchema)
    .output(AwsRegionSchema),
  getServiceDiscoveryAwsId: oc
    .route({
      method: 'GET',
      path: '/service_discovery/aws/{id}',
      tags: ['ServiceDiscovery'],
      summary: 'Return an AWS region',
      description: "Return one AWS Region configuration by it's id.",
      successDescription: 'Successful operation',
    })
    .input(type({ id: type('string') }))
    .output(AwsRegionSchema),
  putServiceDiscoveryAwsId: oc
    .route({
      method: 'PUT',
      path: '/service_discovery/aws/{id}',
      tags: ['ServiceDiscovery'],
      summary: 'Replace an AWS region',
      description: 'Replace an AWS region configuration by its id.',
      successDescription: 'Resource updated',
    })
    .input(
      type({
        id: type('string'),
        'access_key_id?': type('string').describe('AWS Access Key ID.'),
        'allowlist?': type(AwsFiltersSchema)
          .array()
          .describe('Specify the AWS filters used to filter the EC2 instances to add'),
        'denylist?': type(AwsFiltersSchema)
          .array()
          .describe('Specify the AWS filters used to filter the EC2 instances to ignore'),
        'description?': type('string'),
        enabled: type('boolean'),
        ipv4_address: type("'private' | 'public'").describe(
          'Select which IPv4 address the Service Discovery has to use for the backend server entry',
        ),
        name: type('string'),
        region: type('string'),
        retry_timeout: type('number.integer >= 1').describe(
          'Duration in seconds in-between data pulling requests to the AWS region',
        ),
        'secret_access_key?': type('string').describe('AWS Secret Access Key.'),
        'server_slots_base?': type('number.integer'),
        'server_slots_growth_increment?': type('number.integer'),
        'server_slots_growth_type?': type("'linear' | 'exponential'"),
      }),
    )
    .output(AwsRegionSchema),
  deleteServiceDiscoveryAwsId: oc
    .route({
      method: 'DELETE',
      path: '/service_discovery/aws/{id}',
      tags: ['ServiceDiscovery'],
      summary: 'Delete an AWS region',
      description: "Delete an AWS region configuration by it's id.",
      successStatus: 204,
      successDescription: 'Resource deleted',
    })
    .input(type({ id: type('string') })),
  getServiceDiscoveryConsul: oc
    .route({
      method: 'GET',
      path: '/service_discovery/consul',
      tags: ['ServiceDiscovery'],
      summary: 'Return an array of all configured Consul servers',
      description: 'Returns all configured Consul servers.',
      successDescription: 'Successful operation',
    })
    .output(ConsulsSchema),
  postServiceDiscoveryConsul: oc
    .route({
      method: 'POST',
      path: '/service_discovery/consul',
      tags: ['ServiceDiscovery'],
      summary: 'Add a new Consul server',
      description: 'Adds a new Consul server.',
      successStatus: 201,
      successDescription: 'Consul created',
    })
    .input(ConsulSchema)
    .output(ConsulSchema),
  getServiceDiscoveryConsulId: oc
    .route({
      method: 'GET',
      path: '/service_discovery/consul/{id}',
      tags: ['ServiceDiscovery'],
      summary: 'Return one Consul server',
      description: "Returns one Consul server configuration by it's id.",
      successDescription: 'Successful operation',
    })
    .input(type({ id: type('string') }))
    .output(ConsulSchema),
  putServiceDiscoveryConsulId: oc
    .route({
      method: 'PUT',
      path: '/service_discovery/consul/{id}',
      tags: ['ServiceDiscovery'],
      summary: 'Replace a Consul server',
      description: "Replaces a Consul server configuration by it's id.",
      successDescription: 'Consul server replaced',
    })
    .input(
      type({
        id: type('string'),
        address: type('string').and(/^[^\s]+$/),
        'defaults?': type('string').describe(
          'Name of the defaults section to be used in backends created by this service',
        ),
        'description?': type('string'),
        enabled: type('boolean'),
        'health_check_policy?': type("'none' | 'any' | 'all' | 'min'").describe(
          "Defines the health check conditions required for each node to be considered valid for the service.\n  none: all nodes are considered valid\n  any: a node is considered valid if any one health check is 'passing'\n  all: a node is considered valid if all health checks are 'passing'\n  min: a node is considered valid if the number of 'passing' checks is greater or equal to the 'health_check_policy_min' value.\n    If the node has less health checks configured then 'health_check_policy_min' it is considered invalid.",
        ),
        'health_check_policy_min?': type('number.integer'),
        'mode?': type("'http' | 'https'"),
        'name?': type('string'),
        'namespace?': type('string'),
        port: type('number.integer >= 1 & number.integer <= 65535'),
        retry_timeout: type('number.integer >= 1').describe(
          'Duration in seconds in-between data pulling requests to the consul server',
        ),
        'server_slots_base?': type('number.integer'),
        'server_slots_growth_increment?': type('number.integer'),
        'server_slots_growth_type?': type("'linear' | 'exponential'"),
        'service_allowlist?': type(type('string').and(/^[^\s]+$/)).array(),
        'service_denylist?': type(type('string').and(/^[^\s]+$/)).array(),
        'service_name_regexp?': type('string').describe(
          'Regular expression used to filter services by name.',
        ),
        'token?': type('string').and(/^[^\s]+$/),
      }),
    )
    .output(ConsulSchema),
  deleteServiceDiscoveryConsulId: oc
    .route({
      method: 'DELETE',
      path: '/service_discovery/consul/{id}',
      tags: ['ServiceDiscovery'],
      summary: 'Delete a Consul server',
      description: "Deletes a Consul server configuration by it's id.",
      successStatus: 204,
      successDescription: 'Consul server deleted',
    })
    .input(type({ id: type('string') })),
  getServices: oc
    .route({
      method: 'GET',
      path: '/services',
      tags: ['Discovery'],
      summary: 'Return list of service endpoints',
      description: 'Returns a list of API managed services endpoints.',
      successDescription: 'Success',
    })
    .output(EndpointsSchema),
  getServicesHaproxy: oc
    .route({
      method: 'GET',
      path: '/services/haproxy',
      tags: ['Discovery'],
      summary: 'Return list of HAProxy related endpoints',
      description: 'Returns a list of HAProxy related endpoints.',
      successDescription: 'Success',
    })
    .output(EndpointsSchema),
  getServicesHaproxyConfiguration: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration',
      tags: ['Discovery'],
      summary: 'Return list of HAProxy advanced configuration endpoints',
      description:
        'Returns a list of endpoints to be used for advanced configuration of HAProxy objects.',
      successDescription: 'Success',
    })
    .output(EndpointsSchema),
  getServicesHaproxyConfigurationAcme: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/acme',
      tags: ['Acme'],
      summary: 'Return an array of ACME providers',
      description: 'Returns an array of all configured ACME providers.',
      successDescription: 'Successful operation',
    })
    .input(type({ 'transaction_id?': type('string') }))
    .output(AcmeProvidersSchema),
  postServicesHaproxyConfigurationAcme: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/acme',
      tags: ['Acme'],
      summary: 'Add an ACME provider',
      description: 'Adds a new ACME provider to the configuration file.',
      successStatus: 201,
      successDescription: 'ACME provider created',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'account_key?': type('string').describe('Path where the the ACME account key is stored'),
        'acme_provider?': type('string').describe('DNS provider for the dns-01 challenge'),
        'acme_vars?': type({ '[string]': 'string' }).describe(
          'List of variables passed to the dns-01 provider (typically API keys)',
        ),
        'bits?': type('number.integer | null').describe(
          'Number of bits used when generating an RSA certificate. Ignored when keytype is ECDSA (curves is used instead).',
        ),
        'challenge?': type("'http-01' | 'dns-01' | 'dns-persist-01'").describe(
          'ACME challenge type.',
        ),
        'challenge_ready?': type(type("'cli' | 'dns' | 'none'").array())
          .and(type('1 <= unknown[] <= 2'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'How to wait for the DNS propagation: either wait for a CLI event on\nthe runtime socket (useful with dataplaneapi), or let HAProxy query\nthe DNS TXT record by itself using the default resolvers, or both,\nor none at all.\n',
          ),
        'contact?': type('string').describe('Contact email for the ACME account'),
        'curves?': type('string').describe('Curves used with the ECDSA key type'),
        directory: type('string')
          .and(/^https:\/\/[^\s]+$/)
          .describe(
            "URL to the ACME provider's directory. For example:\nhttps://acme-staging-v02.api.letsencrypt.org/directory\n",
          ),
        'dns_delay?': type('number.integer | null').describe(
          'Delay before the first DNS resolution attempt and between retries.',
        ),
        'dns_timeout?': type('number.integer | null').describe(
          "Timeout before DNS propagation check fails when using 'dns' in 'challenge_ready'.",
        ),
        'eab_key_id?': type('string').describe('Path where the EAB key id is stored'),
        'eab_mac_alg?': type("'HS256' | 'HS384' | 'HS512'").describe(
          'MAC algorithm used for EAB signing',
        ),
        'eab_mac_key?': type('string').describe('Path where the EAB MAC key is stored'),
        'keytype?': type("'RSA' | 'ECDSA'").describe('Type of key to generate'),
        'map?': type('string').describe(
          'The map which will be used to store the ACME token (key) and thumbprint',
        ),
        'metadata?': type({ '[string]': type({}) }),
        name: type('string').describe("ACME provider's name"),
        'profile?': type('string').describe(
          "Request a specific certificate profile from the CA by including a 'profile'\nfield in the newOrder request (draft-ietf-acme-profiles). Profile names\nare CA-specific short identifiers (e.g. 'classic', 'shortlived').\n",
        ),
        'reuse_key?': type("'enabled' | 'disabled'").describe(
          'Try to reuse the private key instead of generating a new one.',
        ),
      }),
    )
    .output(AcmeProviderSchema),
  getServicesHaproxyConfigurationAcmeName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/acme/{name}',
      tags: ['Acme'],
      summary: 'Return an ACME provider',
      description: 'Returns one ACME provider configuration by its name.',
      successDescription: 'Successful operation',
    })
    .input(type({ name: type('string'), 'transaction_id?': type('string') }))
    .output(AcmeProviderSchema),
  putServicesHaproxyConfigurationAcmeName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/acme/{name}',
      tags: ['Acme'],
      summary: 'Replace an ACME provider',
      description: 'Replaces an ACME provider configuration by its name.',
      successDescription: 'ACME provider replaced',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'account_key?': type('string').describe('Path where the the ACME account key is stored'),
        'acme_provider?': type('string').describe('DNS provider for the dns-01 challenge'),
        'acme_vars?': type({ '[string]': 'string' }).describe(
          'List of variables passed to the dns-01 provider (typically API keys)',
        ),
        'bits?': type('number.integer | null').describe(
          'Number of bits used when generating an RSA certificate. Ignored when keytype is ECDSA (curves is used instead).',
        ),
        'challenge?': type("'http-01' | 'dns-01' | 'dns-persist-01'").describe(
          'ACME challenge type.',
        ),
        'challenge_ready?': type(type("'cli' | 'dns' | 'none'").array())
          .and(type('1 <= unknown[] <= 2'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'How to wait for the DNS propagation: either wait for a CLI event on\nthe runtime socket (useful with dataplaneapi), or let HAProxy query\nthe DNS TXT record by itself using the default resolvers, or both,\nor none at all.\n',
          ),
        'contact?': type('string').describe('Contact email for the ACME account'),
        'curves?': type('string').describe('Curves used with the ECDSA key type'),
        directory: type('string')
          .and(/^https:\/\/[^\s]+$/)
          .describe(
            "URL to the ACME provider's directory. For example:\nhttps://acme-staging-v02.api.letsencrypt.org/directory\n",
          ),
        'dns_delay?': type('number.integer | null').describe(
          'Delay before the first DNS resolution attempt and between retries.',
        ),
        'dns_timeout?': type('number.integer | null').describe(
          "Timeout before DNS propagation check fails when using 'dns' in 'challenge_ready'.",
        ),
        'eab_key_id?': type('string').describe('Path where the EAB key id is stored'),
        'eab_mac_alg?': type("'HS256' | 'HS384' | 'HS512'").describe(
          'MAC algorithm used for EAB signing',
        ),
        'eab_mac_key?': type('string').describe('Path where the EAB MAC key is stored'),
        'keytype?': type("'RSA' | 'ECDSA'").describe('Type of key to generate'),
        'map?': type('string').describe(
          'The map which will be used to store the ACME token (key) and thumbprint',
        ),
        'metadata?': type({ '[string]': type({}) }),
        'profile?': type('string').describe(
          "Request a specific certificate profile from the CA by including a 'profile'\nfield in the newOrder request (draft-ietf-acme-profiles). Profile names\nare CA-specific short identifiers (e.g. 'classic', 'shortlived').\n",
        ),
        'reuse_key?': type("'enabled' | 'disabled'").describe(
          'Try to reuse the private key instead of generating a new one.',
        ),
      }),
    )
    .output(AcmeProviderSchema),
  deleteServicesHaproxyConfigurationAcmeName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/acme/{name}',
      tags: ['Acme'],
      summary: 'Delete an ACME provider',
      description: 'Deletes an ACME provider from the configuration by its name.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationBackends: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends',
      tags: ['Backend'],
      summary: 'Return an array of backends',
      description: 'Returns an array of all configured backends.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(BackendsSchema),
  postServicesHaproxyConfigurationBackends: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/backends',
      tags: ['Backend'],
      summary: 'Add a backend',
      description: 'Adds a new backend to the configuration file.',
      successStatus: 201,
      successDescription: 'Backend created',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(BackendSchema),
  getServicesHaproxyConfigurationBackendsName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{name}',
      tags: ['Backend'],
      summary: 'Return a backend',
      description: 'Returns one backend configuration by its name.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(BackendSchema),
  putServicesHaproxyConfigurationBackendsName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{name}',
      tags: ['Backend'],
      summary: 'Replace a backend',
      description: 'Replaces a backend configuration by its name.',
      successDescription: 'Backend replaced',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(BackendSchema),
  deleteServicesHaproxyConfigurationBackendsName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/backends/{name}',
      tags: ['Backend'],
      summary: 'Delete a backend',
      description: 'Deletes a backend from the configuration by its name.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationBackendsParentNameAcls: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/acls',
      tags: ['ACL'],
      summary: 'Return an array of all ACL lines',
      description: 'Returns all ACL lines that are configured in specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'acl_name?': type('string'),
        'transaction_id?': type('string'),
      }),
    )
    .output(AclsSchema),
  putServicesHaproxyConfigurationBackendsParentNameAcls: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/acls',
      tags: ['ACL'],
      summary: 'Replace an ACL list',
      description:
        'Replaces a whole list of ACLs with the list given in parameter for the specified Backend.',
      successDescription: 'All ACL lines replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(AclsSchema),
  getServicesHaproxyConfigurationBackendsParentNameAclsIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/acls/{index}',
      tags: ['ACL'],
      summary: 'Return one ACL line',
      description: 'Returns one ACL line configuration by its index in the specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(AclSchema),
  postServicesHaproxyConfigurationBackendsParentNameAclsIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/backends/{parent_name}/acls/{index}',
      tags: ['ACL'],
      summary: 'Add a new ACL line',
      description: 'Adds a new ACL line of the specified type in the specified Backend.',
      successStatus: 201,
      successDescription: 'ACL line created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        acl_name: type('string').and(/^[^\s]+$/),
        criterion: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'value?': type('string'),
      }),
    )
    .output(AclSchema),
  putServicesHaproxyConfigurationBackendsParentNameAclsIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/acls/{index}',
      tags: ['ACL'],
      summary: 'Replace a ACL line',
      description: 'Replaces a ACL line configuration by its index in the specified Backend.',
      successDescription: 'ACL line replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        acl_name: type('string').and(/^[^\s]+$/),
        criterion: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'value?': type('string'),
      }),
    )
    .output(AclSchema),
  deleteServicesHaproxyConfigurationBackendsParentNameAclsIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/backends/{parent_name}/acls/{index}',
      tags: ['ACL'],
      summary: 'Delete a ACL line',
      description: 'Deletes a ACL line configuration by its index from the specified Backend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationBackendsParentNameFilterConfigs: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/filter_configs',
      tags: ['FilterConfig'],
      summary: 'Return an array of all Filter Configs',
      description: 'Returns all Filter Configs that are configured in specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(FilterConfigsSchema),
  putServicesHaproxyConfigurationBackendsParentNameFilterConfigs: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/filter_configs',
      tags: ['FilterConfig'],
      summary: 'Replace a Filter Config list',
      description: 'Replaces a whole list of Filter Configs with the list given in parameter',
      successDescription: 'All Filter Config lines replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(FilterConfigsSchema),
  getServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/filter_configs/{index}',
      tags: ['FilterConfig'],
      summary: 'Return one Filter Config',
      description:
        "Returns one Filter Config configuration by it's index in the specified Backend.",
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(FilterConfigSchema),
  postServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/backends/{parent_name}/filter_configs/{index}',
      tags: ['FilterConfig'],
      summary: 'Add a new Filter Config',
      description: 'Adds a new Filter Config of the specified class in the specified Backend.',
      successStatus: 201,
      successDescription: 'Filter Config created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        class: type(
          "'trace' | 'http-comp-req' | 'http-comp-res' | 'decomp-req' | 'decomp-res' | 'spoe' | 'cache-store' | 'fcgi' | 'bwlim-in' | 'bwlim-out' | 'lua'",
        ),
        'default_limit?': type('number.integer').describe(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'default_period?': type('number.integer').describe(
          'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
        ),
        'enabled?': type('boolean'),
        'id?': type('string')
          .and(/^[A-Za-z0-9._-]+$/)
          .describe(
            'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
          ),
        'key?': type('string').describe(
          'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
        ),
        'limit?': type('number.integer').describe(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'lua_args?': type('string[]').describe(
          'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
        ),
        'metadata?': type({ '[string]': type({}) }),
        'min_size?': type('number.integer').describe(
          'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'spoe_config?': type('string').and(/^[^\s]+$/),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'table?': type('string').describe(
          'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
        ),
        'trace_hexdump?': type('boolean'),
        'trace_max_fwd?': type('number.integer | null'),
        'trace_quiet?': type('boolean'),
        'trace_rnd_forwarding?': type('boolean'),
        'trace_rnd_parsing?': type('boolean'),
      }),
    )
    .output(FilterConfigSchema),
  putServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/filter_configs/{index}',
      tags: ['FilterConfig'],
      summary: 'Replace a Filter Config',
      description: "Replaces a Filter Config configuration by it's index in the specified Backend.",
      successDescription: 'Filter Config replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        class: type(
          "'trace' | 'http-comp-req' | 'http-comp-res' | 'decomp-req' | 'decomp-res' | 'spoe' | 'cache-store' | 'fcgi' | 'bwlim-in' | 'bwlim-out' | 'lua'",
        ),
        'default_limit?': type('number.integer').describe(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'default_period?': type('number.integer').describe(
          'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
        ),
        'enabled?': type('boolean'),
        'id?': type('string')
          .and(/^[A-Za-z0-9._-]+$/)
          .describe(
            'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
          ),
        'key?': type('string').describe(
          'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
        ),
        'limit?': type('number.integer').describe(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'lua_args?': type('string[]').describe(
          'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
        ),
        'metadata?': type({ '[string]': type({}) }),
        'min_size?': type('number.integer').describe(
          'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'spoe_config?': type('string').and(/^[^\s]+$/),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'table?': type('string').describe(
          'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
        ),
        'trace_hexdump?': type('boolean'),
        'trace_max_fwd?': type('number.integer | null'),
        'trace_quiet?': type('boolean'),
        'trace_rnd_forwarding?': type('boolean'),
        'trace_rnd_parsing?': type('boolean'),
      }),
    )
    .output(FilterConfigSchema),
  deleteServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/backends/{parent_name}/filter_configs/{index}',
      tags: ['FilterConfig'],
      summary: 'Delete a Filter Config',
      description:
        "Deletes a Filter Config configuration by it's index from the specified Backend.",
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationBackendsParentNameFilterRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/filter_rules',
      tags: ['FilterRule'],
      summary: 'Return an array of all Filter Rules',
      description: 'Returns all Filter Rules that are configured in specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(FilterRulesSchema),
  putServicesHaproxyConfigurationBackendsParentNameFilterRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/filter_rules',
      tags: ['FilterRule'],
      summary: 'Replace a Filter Rule list',
      description: 'Replaces a whole list of Filter Rules with the list given in parameter',
      successDescription: 'All Filter Rule lines replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(FilterRulesSchema),
  getServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/filter_rules/{index}',
      tags: ['FilterRule'],
      summary: 'Return one Filter Rule',
      description: "Returns one Filter Rule configuration by it's index in the specified Backend.",
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(FilterRuleSchema),
  postServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/backends/{parent_name}/filter_rules/{index}',
      tags: ['FilterRule'],
      summary: 'Add a new Filter Rule',
      description: 'Adds a new Filter Rule in the specified Backend.',
      successStatus: 201,
      successDescription: 'Filter Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        filters: type(type(FilterSelectorSchema).array()).and(type('unknown[] >= 1')),
        'metadata?': type({ '[string]': type({}) }),
        type: type("'enable' | 'disable'"),
      }),
    )
    .output(FilterRuleSchema),
  putServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/filter_rules/{index}',
      tags: ['FilterRule'],
      summary: 'Replace a Filter Rule',
      description: "Replaces a Filter Rule configuration by it's index in the specified Backend.",
      successDescription: 'Filter Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        filters: type(type(FilterSelectorSchema).array()).and(type('unknown[] >= 1')),
        'metadata?': type({ '[string]': type({}) }),
        type: type("'enable' | 'disable'"),
      }),
    )
    .output(FilterRuleSchema),
  deleteServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/backends/{parent_name}/filter_rules/{index}',
      tags: ['FilterRule'],
      summary: 'Delete a Filter Rule',
      description: "Deletes a Filter Rule configuration by it's index from the specified Backend.",
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationBackendsParentNameFilterSequences: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/filter_sequences',
      tags: ['FilterSequence'],
      summary: 'Return an array of all Filter Sequences',
      description: 'Returns all Filter Sequences that are configured in specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(FilterSequencesSchema),
  putServicesHaproxyConfigurationBackendsParentNameFilterSequences: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/filter_sequences',
      tags: ['FilterSequence'],
      summary: 'Replace a Filter Sequence list',
      description: 'Replaces a whole list of Filter Sequences with the list given in parameter',
      successDescription: 'All Filter Sequence lines replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(FilterSequencesSchema),
  getServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/filter_sequences/{index}',
      tags: ['FilterSequence'],
      summary: 'Return one Filter Sequence',
      description:
        "Returns one Filter Sequence configuration by it's index in the specified Backend.",
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(FilterSequenceSchema),
  postServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/backends/{parent_name}/filter_sequences/{index}',
      tags: ['FilterSequence'],
      summary: 'Add a new Filter Sequence',
      description: 'Adds a new Filter Sequence in the specified Backend.',
      successStatus: 201,
      successDescription: 'Filter Sequence created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metadata?': type({ '[string]': type({}) }),
        rules: type(type(FilterSequenceRuleSchema).array()).and(type('unknown[] >= 1')),
        side: type("'global' | 'request' | 'response'"),
      }),
    )
    .output(FilterSequenceSchema),
  putServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/filter_sequences/{index}',
      tags: ['FilterSequence'],
      summary: 'Replace a Filter Sequence',
      description:
        "Replaces a Filter Sequence configuration by it's index in the specified Backend.",
      successDescription: 'Filter Sequence replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metadata?': type({ '[string]': type({}) }),
        rules: type(type(FilterSequenceRuleSchema).array()).and(type('unknown[] >= 1')),
        side: type("'global' | 'request' | 'response'"),
      }),
    )
    .output(FilterSequenceSchema),
  deleteServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/backends/{parent_name}/filter_sequences/{index}',
      tags: ['FilterSequence'],
      summary: 'Delete a Filter Sequence',
      description:
        "Deletes a Filter Sequence configuration by it's index from the specified Backend.",
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationBackendsParentNameFilters: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/filters',
      tags: ['Filter'],
      summary: 'Return an array of all Filters',
      description: 'Returns all Filters that are configured in specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(FiltersSchema),
  putServicesHaproxyConfigurationBackendsParentNameFilters: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/filters',
      tags: ['Filter'],
      summary: 'Replace a Filter list',
      description:
        'Replaces a whole list of Filters with the list given in parameter for the specified Backend.',
      successDescription: 'All Filters replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(FiltersSchema),
  getServicesHaproxyConfigurationBackendsParentNameFiltersIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/filters/{index}',
      tags: ['Filter'],
      summary: 'Return one Filter',
      description: 'Returns one Filter configuration by its index in the specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(FilterSchema),
  postServicesHaproxyConfigurationBackendsParentNameFiltersIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/backends/{parent_name}/filters/{index}',
      tags: ['Filter'],
      summary: 'Add a new Filter',
      description: 'Adds a new Filter of the specified type in the specified Backend.',
      successStatus: 201,
      successDescription: 'Filter created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'app_name?': type('string')
          .and(/^[^\s]+$/)
          .describe('Name of the fcgi-app section this filter will use.'),
        'bandwidth_limit_name?': type('string')
          .and(/^[^\s]+$/)
          .describe(
            "Filter name that will be used by 'set-bandwidth-limit' actions to reference a specific bandwidth limitation filter",
          ),
        'cache_name?': type('string').and(/^[^\s]+$/),
        'default_limit?': type('number.integer').describe(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'default_period?': type('number.integer').describe(
          'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
        ),
        'key?': type('string').describe(
          'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
        ),
        'limit?': type('number.integer').describe(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'lua_args?': type('string[]').describe(
          'Optional arguments passed to the Lua filter constructor.',
        ),
        'lua_name?': type('string')
          .and(/^[^\s]+$/)
          .describe(
            "Name of the Lua filter as registered by core.register_filter(), used in the 'filter lua.<name>' directive.",
          ),
        'metadata?': type({ '[string]': type({}) }),
        'min_size?': type('number.integer').describe(
          'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'spoe_config?': type('string').and(/^[^\s]+$/),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'table?': type('string').describe(
          'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
        ),
        'trace_hexdump?': type('boolean'),
        'trace_max_fwd?': type('number.integer | null'),
        'trace_name?': type('string').and(/^[^\s]+$/),
        'trace_quiet?': type('boolean'),
        'trace_rnd_forwarding?': type('boolean'),
        'trace_rnd_parsing?': type('boolean'),
        type: type(
          "'bwlim-in' | 'bwlim-out' | 'cache' | 'compression' | 'comp-req' | 'comp-res' | 'fcgi-app' | 'spoe' | 'trace' | 'lua'",
        ),
      }),
    )
    .output(FilterSchema),
  putServicesHaproxyConfigurationBackendsParentNameFiltersIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/filters/{index}',
      tags: ['Filter'],
      summary: 'Replace a Filter',
      description: 'Replaces a Filter configuration by its index in the specified Backend.',
      successDescription: 'Filter replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'app_name?': type('string')
          .and(/^[^\s]+$/)
          .describe('Name of the fcgi-app section this filter will use.'),
        'bandwidth_limit_name?': type('string')
          .and(/^[^\s]+$/)
          .describe(
            "Filter name that will be used by 'set-bandwidth-limit' actions to reference a specific bandwidth limitation filter",
          ),
        'cache_name?': type('string').and(/^[^\s]+$/),
        'default_limit?': type('number.integer').describe(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'default_period?': type('number.integer').describe(
          'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
        ),
        'key?': type('string').describe(
          'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
        ),
        'limit?': type('number.integer').describe(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'lua_args?': type('string[]').describe(
          'Optional arguments passed to the Lua filter constructor.',
        ),
        'lua_name?': type('string')
          .and(/^[^\s]+$/)
          .describe(
            "Name of the Lua filter as registered by core.register_filter(), used in the 'filter lua.<name>' directive.",
          ),
        'metadata?': type({ '[string]': type({}) }),
        'min_size?': type('number.integer').describe(
          'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'spoe_config?': type('string').and(/^[^\s]+$/),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'table?': type('string').describe(
          'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
        ),
        'trace_hexdump?': type('boolean'),
        'trace_max_fwd?': type('number.integer | null'),
        'trace_name?': type('string').and(/^[^\s]+$/),
        'trace_quiet?': type('boolean'),
        'trace_rnd_forwarding?': type('boolean'),
        'trace_rnd_parsing?': type('boolean'),
        type: type(
          "'bwlim-in' | 'bwlim-out' | 'cache' | 'compression' | 'comp-req' | 'comp-res' | 'fcgi-app' | 'spoe' | 'trace' | 'lua'",
        ),
      }),
    )
    .output(FilterSchema),
  deleteServicesHaproxyConfigurationBackendsParentNameFiltersIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/backends/{parent_name}/filters/{index}',
      tags: ['Filter'],
      summary: 'Delete a Filter',
      description: 'Deletes a Filter configuration by its index from the specified Backend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_after_response_rules',
      tags: ['HTTPAfterResponseRule'],
      summary: 'Return an array of all HTTP After Response Rules',
      description:
        'Returns all HTTP After Response Rules that are configured in specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpAfterResponseRulesSchema),
  putServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_after_response_rules',
      tags: ['HTTPAfterResponseRule'],
      summary: 'Replace an HTTP After Response Rule list',
      description:
        'Replaces a whole list of HTTP After Response Rules with the list given in parameter for the specified Backend.',
      successDescription: 'All HTTP After Response Rules replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(HttpAfterResponseRulesSchema),
  getServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_after_response_rules/{index}',
      tags: ['HTTPAfterResponseRule'],
      summary: 'Return one HTTP After Response Rule',
      description:
        'Returns one HTTP After Response Rule configuration by its index in the specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpAfterResponseRuleSchema),
  postServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_after_response_rules/{index}',
      tags: ['HTTPAfterResponseRule'],
      summary: 'Add a new HTTP After Response Rule',
      description:
        'Adds a new HTTP After Response Rule of the specified type in the specified Backend.',
      successStatus: 201,
      successDescription: 'HTTP After Response Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acl_file?': type('string').and(/^[^\s]+$/),
        'acl_keyfmt?': type('string').and(/^[^\s]+$/),
        'capture_id?': type('number.integer | null'),
        'capture_len?': type('number.integer'),
        'capture_sample?': type('string').and(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'hdr_expr?': type('string'),
        'hdr_format?': type('string'),
        'hdr_match?': type('string'),
        'hdr_method?': type('string'),
        'hdr_name?': type('string'),
        'hdr_prefix?': type('string'),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'map_file?': type('string').and(/^[^\s]+$/),
        'map_keyfmt?': type('string').and(/^[^\s]+$/),
        'map_valuefmt?': type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'sc_expr?': type('string'),
        'sc_id?': type('number.integer'),
        'sc_idx?': type('number.integer'),
        'sc_int?': type('number.integer | null'),
        'status?': type('number.integer >= 100 & number.integer <= 999'),
        'status_reason?': type('string'),
        'strict_mode?': type("'on' | 'off'"),
        type: type.enumerated(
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
        ),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
      }),
    )
    .output(HttpAfterResponseRuleSchema),
  putServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_after_response_rules/{index}',
      tags: ['HTTPAfterResponseRule'],
      summary: 'Replace a HTTP After Response Rule',
      description:
        'Replaces a HTTP After Response Rule configuration by its index in the specified Backend.',
      successDescription: 'HTTP After Response Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acl_file?': type('string').and(/^[^\s]+$/),
        'acl_keyfmt?': type('string').and(/^[^\s]+$/),
        'capture_id?': type('number.integer | null'),
        'capture_len?': type('number.integer'),
        'capture_sample?': type('string').and(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'hdr_expr?': type('string'),
        'hdr_format?': type('string'),
        'hdr_match?': type('string'),
        'hdr_method?': type('string'),
        'hdr_name?': type('string'),
        'hdr_prefix?': type('string'),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'map_file?': type('string').and(/^[^\s]+$/),
        'map_keyfmt?': type('string').and(/^[^\s]+$/),
        'map_valuefmt?': type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'sc_expr?': type('string'),
        'sc_id?': type('number.integer'),
        'sc_idx?': type('number.integer'),
        'sc_int?': type('number.integer | null'),
        'status?': type('number.integer >= 100 & number.integer <= 999'),
        'status_reason?': type('string'),
        'strict_mode?': type("'on' | 'off'"),
        type: type.enumerated(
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
        ),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
      }),
    )
    .output(HttpAfterResponseRuleSchema),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_after_response_rules/{index}',
      tags: ['HTTPAfterResponseRule'],
      summary: 'Delete a HTTP After Response Rule',
      description:
        'Deletes a HTTP After Response Rule configuration by its index from the specified Backend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationBackendsParentNameHttpChecks: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_checks',
      tags: ['HTTPCheck'],
      summary: 'Return an array of all HTTP Checks',
      description: 'Returns all HTTP Checks that are configured in specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpChecksSchema),
  putServicesHaproxyConfigurationBackendsParentNameHttpChecks: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_checks',
      tags: ['HTTPCheck'],
      summary: 'Replace an HTTP Check list',
      description:
        'Replaces a whole list of HTTP Checks with the list given in parameter for the specified Backend.',
      successDescription: 'All HTTP Checks replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(HttpChecksSchema),
  getServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_checks/{index}',
      tags: ['HTTPCheck'],
      summary: 'Return one HTTP Check',
      description: 'Returns one HTTP Check configuration by its index in the specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpCheckSchema),
  postServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_checks/{index}',
      tags: ['HTTPCheck'],
      summary: 'Add a new HTTP Check',
      description: 'Adds a new HTTP Check of the specified type in the specified Backend.',
      successStatus: 201,
      successDescription: 'HTTP Check created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'addr?': type('string').and(/^[^\s]+$/),
        'alpn?': type('string').and(/^[^\s]+$/),
        'body?': type('string'),
        'body_log_format?': type('string'),
        'check_comment?': type('string'),
        'default?': type('boolean'),
        'error_status?': type("'L7OKC' | 'L7RSP' | 'L7STS' | 'L6RSP' | 'L4CON'"),
        'exclamation_mark?': type('boolean'),
        'headers?': type(ReturnHeaderSchema).array(),
        'linger?': type('boolean'),
        'match?': type("'status' | 'rstatus' | 'hdr' | 'fhdr' | 'string' | 'rstring'"),
        'metadata?': type({ '[string]': type({}) }),
        'method?': type(
          "'HEAD' | 'PUT' | 'POST' | 'GET' | 'TRACE' | 'PATCH' | 'DELETE' | 'CONNECT' | 'OPTIONS'",
        ),
        'min_recv?': type('number.integer | null'),
        'ok_status?': type("'L7OK' | 'L7OKC' | 'L6OK' | 'L4OK'"),
        'on_error?': type('string'),
        'on_success?': type('string'),
        'pattern?': type('string'),
        'port?': type('number.integer >= 1 & number.integer <= 65535 | null'),
        'port_string?': type('string'),
        'proto?': type('string'),
        'send_proxy?': type('boolean'),
        'sni?': type('string'),
        'ssl?': type('boolean'),
        'status-code?': type('string'),
        'tout_status?': type("'L7TOUT' | 'L6TOUT' | 'L4TOUT'"),
        type: type(
          "'comment' | 'connect' | 'disable-on-404' | 'expect' | 'send' | 'send-state' | 'set-var' | 'set-var-fmt' | 'unset-var'",
        ),
        'uri?': type('string'),
        'uri_log_format?': type('string'),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'via_socks4?': type('boolean'),
      }),
    )
    .output(HttpCheckSchema),
  putServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_checks/{index}',
      tags: ['HTTPCheck'],
      summary: 'Replace a HTTP Check',
      description: 'Replaces a HTTP Check configuration by its index in the specified Backend.',
      successDescription: 'HTTP Check replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'addr?': type('string').and(/^[^\s]+$/),
        'alpn?': type('string').and(/^[^\s]+$/),
        'body?': type('string'),
        'body_log_format?': type('string'),
        'check_comment?': type('string'),
        'default?': type('boolean'),
        'error_status?': type("'L7OKC' | 'L7RSP' | 'L7STS' | 'L6RSP' | 'L4CON'"),
        'exclamation_mark?': type('boolean'),
        'headers?': type(ReturnHeaderSchema).array(),
        'linger?': type('boolean'),
        'match?': type("'status' | 'rstatus' | 'hdr' | 'fhdr' | 'string' | 'rstring'"),
        'metadata?': type({ '[string]': type({}) }),
        'method?': type(
          "'HEAD' | 'PUT' | 'POST' | 'GET' | 'TRACE' | 'PATCH' | 'DELETE' | 'CONNECT' | 'OPTIONS'",
        ),
        'min_recv?': type('number.integer | null'),
        'ok_status?': type("'L7OK' | 'L7OKC' | 'L6OK' | 'L4OK'"),
        'on_error?': type('string'),
        'on_success?': type('string'),
        'pattern?': type('string'),
        'port?': type('number.integer >= 1 & number.integer <= 65535 | null'),
        'port_string?': type('string'),
        'proto?': type('string'),
        'send_proxy?': type('boolean'),
        'sni?': type('string'),
        'ssl?': type('boolean'),
        'status-code?': type('string'),
        'tout_status?': type("'L7TOUT' | 'L6TOUT' | 'L4TOUT'"),
        type: type(
          "'comment' | 'connect' | 'disable-on-404' | 'expect' | 'send' | 'send-state' | 'set-var' | 'set-var-fmt' | 'unset-var'",
        ),
        'uri?': type('string'),
        'uri_log_format?': type('string'),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'via_socks4?': type('boolean'),
      }),
    )
    .output(HttpCheckSchema),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_checks/{index}',
      tags: ['HTTPCheck'],
      summary: 'Delete a HTTP Check',
      description: 'Deletes a HTTP Check configuration by its index from the specified Backend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationBackendsParentNameHttpErrorRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_error_rules',
      tags: ['HTTPErrorRule'],
      summary: 'Return an array of all HTTP Error Rules',
      description: 'Returns all HTTP Error Rules that are configured in specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpErrorRulesSchema),
  putServicesHaproxyConfigurationBackendsParentNameHttpErrorRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_error_rules',
      tags: ['HTTPErrorRule'],
      summary: 'Replace an HTTP Error Rule list',
      description:
        'Replaces a whole list of HTTP Error Rules with the list given in parameter for the specified Backend.',
      successDescription: 'All HTTP Error Rules replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(HttpErrorRulesSchema),
  getServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_error_rules/{index}',
      tags: ['HTTPErrorRule'],
      summary: 'Return one HTTP Error Rule',
      description:
        'Returns one HTTP Error Rule configuration by its index in the specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpErrorRuleSchema),
  postServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_error_rules/{index}',
      tags: ['HTTPErrorRule'],
      summary: 'Add a new HTTP Error Rule',
      description: 'Adds a new HTTP Error Rule of the specified type in the specified Backend.',
      successStatus: 201,
      successDescription: 'HTTP Error Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metadata?': type({ '[string]': type({}) }),
        'return_content?': type('string'),
        'return_content_format?': type(
          "'default-errorfiles' | 'errorfile' | 'errorfiles' | 'file' | 'lf-file' | 'string' | 'lf-string'",
        ),
        'return_content_type?': type('string | null'),
        'return_hdrs?': type(ReturnHeaderSchema).array(),
        status: type.enumerated(
          200,
          400,
          401,
          403,
          404,
          405,
          407,
          408,
          410,
          413,
          425,
          429,
          500,
          501,
          502,
          503,
          504,
        ),
        type: type("'status'"),
      }),
    )
    .output(HttpErrorRuleSchema),
  putServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_error_rules/{index}',
      tags: ['HTTPErrorRule'],
      summary: 'Replace a HTTP Error Rule',
      description:
        'Replaces a HTTP Error Rule configuration by its index in the specified Backend.',
      successDescription: 'HTTP Error Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metadata?': type({ '[string]': type({}) }),
        'return_content?': type('string'),
        'return_content_format?': type(
          "'default-errorfiles' | 'errorfile' | 'errorfiles' | 'file' | 'lf-file' | 'string' | 'lf-string'",
        ),
        'return_content_type?': type('string | null'),
        'return_hdrs?': type(ReturnHeaderSchema).array(),
        status: type.enumerated(
          200,
          400,
          401,
          403,
          404,
          405,
          407,
          408,
          410,
          413,
          425,
          429,
          500,
          501,
          502,
          503,
          504,
        ),
        type: type("'status'"),
      }),
    )
    .output(HttpErrorRuleSchema),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_error_rules/{index}',
      tags: ['HTTPErrorRule'],
      summary: 'Delete a HTTP Error Rule',
      description:
        'Deletes a HTTP Error Rule configuration by its index from the specified Backend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationBackendsParentNameHttpRequestRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_request_rules',
      tags: ['HTTPRequestRule'],
      summary: 'Return an array of all HTTP Request Rules',
      description: 'Returns all HTTP Request Rules that are configured in specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpRequestRulesSchema),
  putServicesHaproxyConfigurationBackendsParentNameHttpRequestRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_request_rules',
      tags: ['HTTPRequestRule'],
      summary: 'Replace an HTTP Request Rule list',
      description:
        'Replaces a whole list of HTTP Request Rules with the list given in parameter for the specified Backend.',
      successDescription: 'All HTTP Request Rules replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(HttpRequestRulesSchema),
  getServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_request_rules/{index}',
      tags: ['HTTPRequestRule'],
      summary: 'Return one HTTP Request Rule',
      description:
        'Returns one HTTP Request Rule configuration by its index in the specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpRequestRuleSchema),
  postServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_request_rules/{index}',
      tags: ['HTTPRequestRule'],
      summary: 'Add a new HTTP Request Rule',
      description: 'Adds a new HTTP Request Rule of the specified type in the specified Backend.',
      successStatus: 201,
      successDescription: 'HTTP Request Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acl_file?': type('string').and(/^[^\s]+$/),
        'acl_keyfmt?': type('string').and(/^[^\s]+$/),
        'auth_realm?': type('string').and(/^[^\s]+$/),
        'bandwidth_limit_limit?': type('string'),
        'bandwidth_limit_name?': type('string'),
        'bandwidth_limit_period?': type('string'),
        'cache_name?': type('string').and(/^[^\s]+$/),
        'capture_id?': type('number.integer | null'),
        'capture_len?': type('number.integer'),
        'capture_sample?': type('string').and(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'deny_status?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'expr?': type('string'),
        'hdr_expr?': type('string'),
        'hdr_format?': type('string'),
        'hdr_match?': type('string'),
        'hdr_method?': type('string'),
        'hdr_name?': type('string'),
        'hdr_prefix?': type('string'),
        'hint_format?': type('string').and(/^[^\s]+$/),
        'hint_name?': type('string').and(/^[^\s]+$/),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'lua_action?': type('string').and(/^[^\s]+$/),
        'lua_params?': type('string'),
        'map_file?': type('string').and(/^[^\s]+$/),
        'map_keyfmt?': type('string').and(/^[^\s]+$/),
        'map_valuefmt?': type('string').and(/^[^\s]+$/),
        'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'metadata?': type({ '[string]': type({}) }),
        'method_fmt?': type('string').and(/^[^\s]+$/),
        'nice_value?': type('number.integer >= -1024 & number.integer <= 1024'),
        'no_early_hints?': type('boolean'),
        'normalizer?': type(
          "'fragment-encode' | 'fragment-strip' | 'path-merge-slashes' | 'path-strip-dot' | 'path-strip-dotdot' | 'percent-decode-unreserved' | 'percent-to-uppercase' | 'query-sort-by-name'",
        ),
        'normalizer_full?': type('boolean'),
        'normalizer_strict?': type('boolean'),
        'path_fmt?': type('string').and(/^[^\s]+$/),
        'path_match?': type('string').and(/^[^\s]+$/),
        'protocol?': type("'ipv4' | 'ipv6'"),
        'query-fmt?': type('string'),
        'redir_code?': type('301 | 302 | 303 | 307 | 308 | null'),
        'redir_option?': type('string'),
        'redir_type?': type("'location' | 'prefix' | 'scheme'"),
        'redir_value?': type('string').and(/^[^\s]+$/),
        'resolvers?': type('string'),
        'return_content?': type('string'),
        'return_content_format?': type(
          "'default-errorfiles' | 'errorfile' | 'errorfiles' | 'file' | 'lf-file' | 'string' | 'lf-string'",
        ),
        'return_content_type?': type('string | null'),
        'return_hdrs?': type(ReturnHeaderSchema).array(),
        'return_status_code?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'rst_ttl?': type('number.integer'),
        'sc_expr?': type('string'),
        'sc_id?': type('number.integer'),
        'sc_idx?': type('number.integer'),
        'sc_int?': type('number.integer | null'),
        'service_name?': type('string'),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'spoe_group?': type('string').and(/^[^\s]+$/),
        'strict_mode?': type("'on' | 'off'"),
        'timeout?': type('string'),
        'timeout_type?': type("'client' | 'connect' | 'queue' | 'server' | 'tarpit' | 'tunnel'"),
        'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'track_sc_key?': type('string').and(/^[^\s]+$/),
        'track_sc_stick_counter?': type('number.integer | null'),
        'track_sc_table?': type('string').and(/^[^\s]+$/),
        type: type.enumerated(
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
        ),
        'uri-fmt?': type('string'),
        'uri-match?': type('string'),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'wait_at_least?': type('number.integer | null'),
        'wait_time?': type('number.integer >= 0 | null'),
      }),
    )
    .output(HttpRequestRuleSchema),
  putServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_request_rules/{index}',
      tags: ['HTTPRequestRule'],
      summary: 'Replace a HTTP Request Rule',
      description:
        'Replaces a HTTP Request Rule configuration by its index in the specified Backend.',
      successDescription: 'HTTP Request Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acl_file?': type('string').and(/^[^\s]+$/),
        'acl_keyfmt?': type('string').and(/^[^\s]+$/),
        'auth_realm?': type('string').and(/^[^\s]+$/),
        'bandwidth_limit_limit?': type('string'),
        'bandwidth_limit_name?': type('string'),
        'bandwidth_limit_period?': type('string'),
        'cache_name?': type('string').and(/^[^\s]+$/),
        'capture_id?': type('number.integer | null'),
        'capture_len?': type('number.integer'),
        'capture_sample?': type('string').and(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'deny_status?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'expr?': type('string'),
        'hdr_expr?': type('string'),
        'hdr_format?': type('string'),
        'hdr_match?': type('string'),
        'hdr_method?': type('string'),
        'hdr_name?': type('string'),
        'hdr_prefix?': type('string'),
        'hint_format?': type('string').and(/^[^\s]+$/),
        'hint_name?': type('string').and(/^[^\s]+$/),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'lua_action?': type('string').and(/^[^\s]+$/),
        'lua_params?': type('string'),
        'map_file?': type('string').and(/^[^\s]+$/),
        'map_keyfmt?': type('string').and(/^[^\s]+$/),
        'map_valuefmt?': type('string').and(/^[^\s]+$/),
        'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'metadata?': type({ '[string]': type({}) }),
        'method_fmt?': type('string').and(/^[^\s]+$/),
        'nice_value?': type('number.integer >= -1024 & number.integer <= 1024'),
        'no_early_hints?': type('boolean'),
        'normalizer?': type(
          "'fragment-encode' | 'fragment-strip' | 'path-merge-slashes' | 'path-strip-dot' | 'path-strip-dotdot' | 'percent-decode-unreserved' | 'percent-to-uppercase' | 'query-sort-by-name'",
        ),
        'normalizer_full?': type('boolean'),
        'normalizer_strict?': type('boolean'),
        'path_fmt?': type('string').and(/^[^\s]+$/),
        'path_match?': type('string').and(/^[^\s]+$/),
        'protocol?': type("'ipv4' | 'ipv6'"),
        'query-fmt?': type('string'),
        'redir_code?': type('301 | 302 | 303 | 307 | 308 | null'),
        'redir_option?': type('string'),
        'redir_type?': type("'location' | 'prefix' | 'scheme'"),
        'redir_value?': type('string').and(/^[^\s]+$/),
        'resolvers?': type('string'),
        'return_content?': type('string'),
        'return_content_format?': type(
          "'default-errorfiles' | 'errorfile' | 'errorfiles' | 'file' | 'lf-file' | 'string' | 'lf-string'",
        ),
        'return_content_type?': type('string | null'),
        'return_hdrs?': type(ReturnHeaderSchema).array(),
        'return_status_code?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'rst_ttl?': type('number.integer'),
        'sc_expr?': type('string'),
        'sc_id?': type('number.integer'),
        'sc_idx?': type('number.integer'),
        'sc_int?': type('number.integer | null'),
        'service_name?': type('string'),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'spoe_group?': type('string').and(/^[^\s]+$/),
        'strict_mode?': type("'on' | 'off'"),
        'timeout?': type('string'),
        'timeout_type?': type("'client' | 'connect' | 'queue' | 'server' | 'tarpit' | 'tunnel'"),
        'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'track_sc_key?': type('string').and(/^[^\s]+$/),
        'track_sc_stick_counter?': type('number.integer | null'),
        'track_sc_table?': type('string').and(/^[^\s]+$/),
        type: type.enumerated(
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
        ),
        'uri-fmt?': type('string'),
        'uri-match?': type('string'),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'wait_at_least?': type('number.integer | null'),
        'wait_time?': type('number.integer >= 0 | null'),
      }),
    )
    .output(HttpRequestRuleSchema),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_request_rules/{index}',
      tags: ['HTTPRequestRule'],
      summary: 'Delete a HTTP Request Rule',
      description:
        'Deletes a HTTP Request Rule configuration by its index from the specified Backend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationBackendsParentNameHttpResponseRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_response_rules',
      tags: ['HTTPResponseRule'],
      summary: 'Return an array of all HTTP Response Rules',
      description: 'Returns all HTTP Response Rules that are configured in specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpResponseRulesSchema),
  putServicesHaproxyConfigurationBackendsParentNameHttpResponseRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_response_rules',
      tags: ['HTTPResponseRule'],
      summary: 'Replace an HTTP Response Rule list',
      description:
        'Replaces a whole list of HTTP Response Rules with the list given in parameter for the specified Backend.',
      successDescription: 'All HTTP Response Rules replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(HttpResponseRulesSchema),
  getServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_response_rules/{index}',
      tags: ['HTTPResponseRule'],
      summary: 'Return one HTTP Response Rule',
      description:
        'Returns one HTTP Response Rule configuration by its index in the specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpResponseRuleSchema),
  postServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_response_rules/{index}',
      tags: ['HTTPResponseRule'],
      summary: 'Add a new HTTP Response Rule',
      description: 'Adds a new HTTP Response Rule of the specified type in the specified Backend.',
      successStatus: 201,
      successDescription: 'HTTP Response Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acl_file?': type('string').and(/^[^\s]+$/),
        'acl_keyfmt?': type('string').and(/^[^\s]+$/),
        'bandwidth_limit_limit?': type('string'),
        'bandwidth_limit_name?': type('string'),
        'bandwidth_limit_period?': type('string'),
        'cache_name?': type('string').and(/^[^\s]+$/),
        'capture_id?': type('number.integer | null'),
        'capture_sample?': type('string').and(/^[^\s]+$/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'deny_status?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'expr?': type('string'),
        'hdr_expr?': type('string'),
        'hdr_format?': type('string'),
        'hdr_match?': type('string'),
        'hdr_method?': type('string'),
        'hdr_name?': type('string'),
        'hdr_prefix?': type('string'),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'lua_action?': type('string').and(/^[^\s]+$/),
        'lua_params?': type('string'),
        'map_file?': type('string').and(/^[^\s]+$/),
        'map_keyfmt?': type('string').and(/^[^\s]+$/),
        'map_valuefmt?': type('string').and(/^[^\s]+$/),
        'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'metadata?': type({ '[string]': type({}) }),
        'nice_value?': type('number.integer >= -1024 & number.integer <= 1024'),
        'redir_code?': type('301 | 302 | 303 | 307 | 308 | null'),
        'redir_option?': type('string'),
        'redir_type?': type("'location' | 'prefix' | 'scheme'"),
        'redir_value?': type('string').and(/^[^\s]+$/),
        'return_content?': type('string'),
        'return_content_format?': type(
          "'default-errorfiles' | 'errorfile' | 'errorfiles' | 'file' | 'lf-file' | 'string' | 'lf-string'",
        ),
        'return_content_type?': type('string | null'),
        'return_hdrs?': type(ReturnHeaderSchema).array(),
        'return_status_code?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'rst_ttl?': type('number.integer'),
        'sc_expr?': type('string'),
        'sc_id?': type('number.integer'),
        'sc_idx?': type('number.integer'),
        'sc_int?': type('number.integer | null'),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'spoe_group?': type('string').and(/^[^\s]+$/),
        'status?': type('number.integer >= 100 & number.integer <= 999'),
        'status_reason?': type('string'),
        'strict_mode?': type("'on' | 'off'"),
        'timeout?': type('string'),
        'timeout_type?': type("'client' | 'connect' | 'queue' | 'server' | 'tarpit' | 'tunnel'"),
        'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'track_sc_key?': type('string').and(/^[^\s]+$/),
        'track_sc_stick_counter?': type('number.integer | null'),
        'track_sc_table?': type('string').and(/^[^\s]+$/),
        type: type.enumerated(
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
        ),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'wait_at_least?': type('number.integer | null'),
        'wait_time?': type('number.integer >= 0 | null'),
      }),
    )
    .output(HttpResponseRuleSchema),
  putServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_response_rules/{index}',
      tags: ['HTTPResponseRule'],
      summary: 'Replace a HTTP Response Rule',
      description:
        'Replaces a HTTP Response Rule configuration by its index in the specified Backend.',
      successDescription: 'HTTP Response Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acl_file?': type('string').and(/^[^\s]+$/),
        'acl_keyfmt?': type('string').and(/^[^\s]+$/),
        'bandwidth_limit_limit?': type('string'),
        'bandwidth_limit_name?': type('string'),
        'bandwidth_limit_period?': type('string'),
        'cache_name?': type('string').and(/^[^\s]+$/),
        'capture_id?': type('number.integer | null'),
        'capture_sample?': type('string').and(/^[^\s]+$/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'deny_status?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'expr?': type('string'),
        'hdr_expr?': type('string'),
        'hdr_format?': type('string'),
        'hdr_match?': type('string'),
        'hdr_method?': type('string'),
        'hdr_name?': type('string'),
        'hdr_prefix?': type('string'),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'lua_action?': type('string').and(/^[^\s]+$/),
        'lua_params?': type('string'),
        'map_file?': type('string').and(/^[^\s]+$/),
        'map_keyfmt?': type('string').and(/^[^\s]+$/),
        'map_valuefmt?': type('string').and(/^[^\s]+$/),
        'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'metadata?': type({ '[string]': type({}) }),
        'nice_value?': type('number.integer >= -1024 & number.integer <= 1024'),
        'redir_code?': type('301 | 302 | 303 | 307 | 308 | null'),
        'redir_option?': type('string'),
        'redir_type?': type("'location' | 'prefix' | 'scheme'"),
        'redir_value?': type('string').and(/^[^\s]+$/),
        'return_content?': type('string'),
        'return_content_format?': type(
          "'default-errorfiles' | 'errorfile' | 'errorfiles' | 'file' | 'lf-file' | 'string' | 'lf-string'",
        ),
        'return_content_type?': type('string | null'),
        'return_hdrs?': type(ReturnHeaderSchema).array(),
        'return_status_code?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'rst_ttl?': type('number.integer'),
        'sc_expr?': type('string'),
        'sc_id?': type('number.integer'),
        'sc_idx?': type('number.integer'),
        'sc_int?': type('number.integer | null'),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'spoe_group?': type('string').and(/^[^\s]+$/),
        'status?': type('number.integer >= 100 & number.integer <= 999'),
        'status_reason?': type('string'),
        'strict_mode?': type("'on' | 'off'"),
        'timeout?': type('string'),
        'timeout_type?': type("'client' | 'connect' | 'queue' | 'server' | 'tarpit' | 'tunnel'"),
        'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'track_sc_key?': type('string').and(/^[^\s]+$/),
        'track_sc_stick_counter?': type('number.integer | null'),
        'track_sc_table?': type('string').and(/^[^\s]+$/),
        type: type.enumerated(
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
        ),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'wait_at_least?': type('number.integer | null'),
        'wait_time?': type('number.integer >= 0 | null'),
      }),
    )
    .output(HttpResponseRuleSchema),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/backends/{parent_name}/http_response_rules/{index}',
      tags: ['HTTPResponseRule'],
      summary: 'Delete a HTTP Response Rule',
      description:
        'Deletes a HTTP Response Rule configuration by its index from the specified Backend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationBackendsParentNameLogTargets: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/log_targets',
      tags: ['LogTarget'],
      summary: 'Return an array of all Log Targets',
      description: 'Returns all Log Targets that are configured in specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(LogTargetsSchema),
  putServicesHaproxyConfigurationBackendsParentNameLogTargets: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/log_targets',
      tags: ['LogTarget'],
      summary: 'Replace a Log Target list',
      description:
        'Replaces a whole list of Log Targets with the list given in parameter for the specified Backend.',
      successDescription: 'All Log Targets replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(LogTargetsSchema),
  getServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Return one Log Target',
      description: 'Returns one Log Target configuration by its index in the specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(LogTargetSchema),
  postServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/backends/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Add a new Log Target',
      description: 'Adds a new Log Target of the specified type in the specified Backend.',
      successStatus: 201,
      successDescription: 'Log Target created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address?': type('string').and(/^[^\s]+$/),
        'facility?': type.enumerated(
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
        ),
        'format?': type(
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
        ),
        'global?': type('boolean'),
        'length?': type('number.integer'),
        'level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe(
            'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          ),
        'metadata?': type({ '[string]': type({}) }),
        'minlevel?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'nolog?': type('boolean'),
        'profile?': type('string'),
        'sample_range?': type('string'),
        'sample_size?': type('number.integer'),
      }),
    )
    .output(LogTargetSchema),
  putServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Replace a Log Target',
      description: 'Replaces a Log Target configuration by its index in the specified Backend.',
      successDescription: 'Log Target replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address?': type('string').and(/^[^\s]+$/),
        'facility?': type.enumerated(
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
        ),
        'format?': type(
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
        ),
        'global?': type('boolean'),
        'length?': type('number.integer'),
        'level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe(
            'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          ),
        'metadata?': type({ '[string]': type({}) }),
        'minlevel?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'nolog?': type('boolean'),
        'profile?': type('string'),
        'sample_range?': type('string'),
        'sample_size?': type('number.integer'),
      }),
    )
    .output(LogTargetSchema),
  deleteServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/backends/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Delete a Log Target',
      description: 'Deletes a Log Target configuration by its index from the specified Backend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationBackendsParentNameServerSwitchingRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/server_switching_rules',
      tags: ['ServerSwitchingRule'],
      summary: 'Return an array of all Server Switching Rules',
      description: 'Returns all Server Switching Rules that are configured in specified backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(ServerSwitchingRulesSchema),
  putServicesHaproxyConfigurationBackendsParentNameServerSwitchingRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/server_switching_rules',
      tags: ['ServerSwitchingRule'],
      summary: 'Replace a Server Switching Rule list',
      description:
        'Replaces a whole list of Server Switching Rules with the list given in parameter for the specified backend.',
      successDescription: 'All Server Switching Rules replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ServerSwitchingRulesSchema),
  getServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/server_switching_rules/{index}',
      tags: ['ServerSwitchingRule'],
      summary: 'Return one Server Switching Rule',
      description:
        'Returns one Server Switching Rule configuration by its index in the specified backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(ServerSwitchingRuleSchema),
  postServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/backends/{parent_name}/server_switching_rules/{index}',
      tags: ['ServerSwitchingRule'],
      summary: 'Add a new Server Switching Rule',
      description: 'Adds a new Server Switching Rule in the specified backend.',
      successStatus: 201,
      successDescription: 'Server Switching Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'metadata?': type({ '[string]': type({}) }),
        target_server: type('string').and(/^[^\s]+$/),
      }),
    )
    .output(ServerSwitchingRuleSchema),
  putServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/server_switching_rules/{index}',
      tags: ['ServerSwitchingRule'],
      summary: 'Replace a Server Switching Rule',
      description:
        'Replaces a Server Switching Rule configuration by its index in the specified backend.',
      successDescription: 'Server Switching Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'metadata?': type({ '[string]': type({}) }),
        target_server: type('string').and(/^[^\s]+$/),
      }),
    )
    .output(ServerSwitchingRuleSchema),
  deleteServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/backends/{parent_name}/server_switching_rules/{index}',
      tags: ['ServerSwitchingRule'],
      summary: 'Delete a Server Switching Rule',
      description:
        'Deletes a Server Switching Rule configuration by its index from the specified backend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationBackendsParentNameServerTemplates: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/server_templates',
      tags: ['ServerTemplate'],
      summary: 'Return an array of server templates',
      description: 'Returns all server templates that are configured in specified backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(ServerTemplatesSchema),
  postServicesHaproxyConfigurationBackendsParentNameServerTemplates: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/backends/{parent_name}/server_templates',
      tags: ['ServerTemplate'],
      summary: 'Add a new server template',
      description: 'Adds a new server template in the specified backend.',
      successStatus: 201,
      successDescription: 'Server Template created',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ServerTemplateSchema),
  getServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefix: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/server_templates/{prefix}',
      tags: ['ServerTemplate'],
      summary: 'Return one server template',
      description:
        'Returns one server template configuration by its prefix in the specified backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        prefix: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(ServerTemplateSchema),
  putServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefix: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/server_templates/{prefix}',
      tags: ['ServerTemplate'],
      summary: 'Replace a server template',
      description:
        'Replaces a server template configuration by its prefix in the specified backend.',
      successDescription: 'Server Template replaced',
    })
    .input(
      type({
        prefix: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ServerTemplateSchema),
  deleteServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefix: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/backends/{parent_name}/server_templates/{prefix}',
      tags: ['ServerTemplate'],
      summary: 'Delete a server template',
      description:
        'Deletes a server template configuration by its prefix from the specified backend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        prefix: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationBackendsParentNameServers: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/servers',
      tags: ['Server'],
      summary: 'Return an array of servers',
      description: 'Returns all servers that are configured in specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(ServersSchema),
  postServicesHaproxyConfigurationBackendsParentNameServers: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/backends/{parent_name}/servers',
      tags: ['Server'],
      summary: 'Add a new server',
      description: 'Adds a new server in the specified Backend.',
      successStatus: 201,
      successDescription: 'Server created',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ServerSchema),
  getServicesHaproxyConfigurationBackendsParentNameServersName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/servers/{name}',
      tags: ['Server'],
      summary: 'Return one server',
      description: 'Returns one server configuration by its name in the specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(ServerSchema),
  putServicesHaproxyConfigurationBackendsParentNameServersName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/servers/{name}',
      tags: ['Server'],
      summary: 'Replace a server',
      description: 'Replaces a server configuration by its name in the specified Backend.',
      successDescription: 'Server replaced',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ServerSchema),
  deleteServicesHaproxyConfigurationBackendsParentNameServersName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/backends/{parent_name}/servers/{name}',
      tags: ['Server'],
      summary: 'Delete a server',
      description: 'Deletes a server configuration by its name from the specified Backend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationBackendsParentNameStickRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/stick_rules',
      tags: ['StickRule'],
      summary: 'Return an array of all Stick Rules',
      description: 'Returns all Stick Rules that are configured in specified backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(StickRulesSchema),
  putServicesHaproxyConfigurationBackendsParentNameStickRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/stick_rules',
      tags: ['StickRule'],
      summary: 'Replace a Stick Rule list',
      description:
        'Replaces a whole list of Stick Rules with the list given in parameter for the specified backend.',
      successDescription: 'All Stick Rules replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(StickRulesSchema),
  getServicesHaproxyConfigurationBackendsParentNameStickRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/stick_rules/{index}',
      tags: ['StickRule'],
      summary: 'Return one Stick Rule',
      description: 'Returns one Stick Rule configuration by its index in the specified backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(StickRuleSchema),
  postServicesHaproxyConfigurationBackendsParentNameStickRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/backends/{parent_name}/stick_rules/{index}',
      tags: ['StickRule'],
      summary: 'Add a new Stick Rule',
      description: 'Adds a new Stick Rule in the specified backend.',
      successStatus: 201,
      successDescription: 'Stick Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'metadata?': type({ '[string]': type({}) }),
        pattern: type('string').and(/^[^\s]+$/),
        'table?': type('string').and(/^[^\s]+$/),
        type: type("'match' | 'on' | 'store-request' | 'store-response'"),
      }),
    )
    .output(StickRuleSchema),
  putServicesHaproxyConfigurationBackendsParentNameStickRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/stick_rules/{index}',
      tags: ['StickRule'],
      summary: 'Replace a Stick Rule',
      description: 'Replaces a Stick Rule configuration by its index in the specified backend.',
      successDescription: 'Stick Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'metadata?': type({ '[string]': type({}) }),
        pattern: type('string').and(/^[^\s]+$/),
        'table?': type('string').and(/^[^\s]+$/),
        type: type("'match' | 'on' | 'store-request' | 'store-response'"),
      }),
    )
    .output(StickRuleSchema),
  deleteServicesHaproxyConfigurationBackendsParentNameStickRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/backends/{parent_name}/stick_rules/{index}',
      tags: ['StickRule'],
      summary: 'Delete a Stick Rule',
      description: 'Deletes a Stick Rule configuration by its index from the specified backend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationBackendsParentNameTcpChecks: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/tcp_checks',
      tags: ['TCPCheck'],
      summary: 'Return an array of all TCP Checks',
      description: 'Returns all TCP Checks that are configured in specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(TcpChecksSchema),
  putServicesHaproxyConfigurationBackendsParentNameTcpChecks: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/tcp_checks',
      tags: ['TCPCheck'],
      summary: 'Replace a TCP Check list',
      description:
        'Replaces a whole list of TCP Checks with the list given in parameter for the specified Backend.',
      successDescription: 'All TCP Checks replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(TcpChecksSchema),
  getServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/tcp_checks/{index}',
      tags: ['TCPCheck'],
      summary: 'Return one TCP Check',
      description: 'Returns one TCP Check configuration by its index in the specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(TcpCheckSchema),
  postServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/backends/{parent_name}/tcp_checks/{index}',
      tags: ['TCPCheck'],
      summary: 'Add a new TCP Check',
      description: 'Adds a new TCP Check of the specified type in the specified Backend.',
      successStatus: 201,
      successDescription: 'TCP Check created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        action: type(
          "'comment' | 'connect' | 'expect' | 'send' | 'send-lf' | 'send-binary' | 'send-binary-lf' | 'set-var' | 'set-var-fmt' | 'unset-var'",
        ),
        'addr?': type('string').and(/^[^\s]+$/),
        'alpn?': type('string').and(/^[^\s]+$/),
        'check_comment?': type('string'),
        'data?': type('string'),
        'default?': type('boolean'),
        'error_status?': type("'L7OKC' | 'L7RSP' | 'L7STS' | 'L6RSP' | 'L4CON'"),
        'exclamation_mark?': type('boolean'),
        'fmt?': type('string'),
        'hex_fmt?': type('string'),
        'hex_string?': type('string'),
        'linger?': type('boolean'),
        'match?': type("'string' | 'rstring' | 'string-lf' | 'binary' | 'rbinary' | 'binary-lf'"),
        'metadata?': type({ '[string]': type({}) }),
        'min_recv?': type('number.integer'),
        'ok_status?': type("'L7OK' | 'L7OKC' | 'L6OK' | 'L4OK'"),
        'on_error?': type('string'),
        'on_success?': type('string'),
        'pattern?': type('string'),
        'port?': type('number.integer >= 1 & number.integer <= 65535 | null'),
        'port_string?': type('string'),
        'proto?': type('string'),
        'send_proxy?': type('boolean'),
        'sni?': type('string'),
        'ssl?': type('boolean'),
        'status-code?': type('string'),
        'tout_status?': type("'L7TOUT' | 'L6TOUT' | 'L4TOUT'"),
        'var_expr?': type('string'),
        'var_fmt?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'via_socks4?': type('boolean'),
      }),
    )
    .output(TcpCheckSchema),
  putServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/tcp_checks/{index}',
      tags: ['TCPCheck'],
      summary: 'Replace a TCP Check',
      description: 'Replaces a TCP Check configuration by its index in the specified Backend.',
      successDescription: 'TCP Check replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        action: type(
          "'comment' | 'connect' | 'expect' | 'send' | 'send-lf' | 'send-binary' | 'send-binary-lf' | 'set-var' | 'set-var-fmt' | 'unset-var'",
        ),
        'addr?': type('string').and(/^[^\s]+$/),
        'alpn?': type('string').and(/^[^\s]+$/),
        'check_comment?': type('string'),
        'data?': type('string'),
        'default?': type('boolean'),
        'error_status?': type("'L7OKC' | 'L7RSP' | 'L7STS' | 'L6RSP' | 'L4CON'"),
        'exclamation_mark?': type('boolean'),
        'fmt?': type('string'),
        'hex_fmt?': type('string'),
        'hex_string?': type('string'),
        'linger?': type('boolean'),
        'match?': type("'string' | 'rstring' | 'string-lf' | 'binary' | 'rbinary' | 'binary-lf'"),
        'metadata?': type({ '[string]': type({}) }),
        'min_recv?': type('number.integer'),
        'ok_status?': type("'L7OK' | 'L7OKC' | 'L6OK' | 'L4OK'"),
        'on_error?': type('string'),
        'on_success?': type('string'),
        'pattern?': type('string'),
        'port?': type('number.integer >= 1 & number.integer <= 65535 | null'),
        'port_string?': type('string'),
        'proto?': type('string'),
        'send_proxy?': type('boolean'),
        'sni?': type('string'),
        'ssl?': type('boolean'),
        'status-code?': type('string'),
        'tout_status?': type("'L7TOUT' | 'L6TOUT' | 'L4TOUT'"),
        'var_expr?': type('string'),
        'var_fmt?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'via_socks4?': type('boolean'),
      }),
    )
    .output(TcpCheckSchema),
  deleteServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/backends/{parent_name}/tcp_checks/{index}',
      tags: ['TCPCheck'],
      summary: 'Delete a TCP Check',
      description: 'Deletes a TCP Check configuration by its index from the specified Backend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationBackendsParentNameTcpRequestRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/tcp_request_rules',
      tags: ['TCPRequestRule'],
      summary: 'Return an array of all TCP Request Rules',
      description: 'Returns all TCP Request Rules that are configured in specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(TcpRequestRulesSchema),
  putServicesHaproxyConfigurationBackendsParentNameTcpRequestRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/tcp_request_rules',
      tags: ['TCPRequestRule'],
      summary: 'Replace a TCP Request Rule list',
      description:
        'Replaces a whole list of TCP Request Rules with the list given in parameter for the specified Backend.',
      successDescription: 'All TCP Request Rules replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(TcpRequestRulesSchema),
  getServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/tcp_request_rules/{index}',
      tags: ['TCPRequestRule'],
      summary: 'Return one TCP Request Rule',
      description:
        'Returns one TCP Request Rule configuration by its index in the specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(TcpRequestRuleSchema),
  postServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/backends/{parent_name}/tcp_request_rules/{index}',
      tags: ['TCPRequestRule'],
      summary: 'Add a new TCP Request Rule',
      description: 'Adds a new TCP Request Rule of the specified type in the specified Backend.',
      successStatus: 201,
      successDescription: 'TCP Request Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'action?': type.enumerated(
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
        ),
        'bandwidth_limit_limit?': type('string'),
        'bandwidth_limit_name?': type('string'),
        'bandwidth_limit_period?': type('string'),
        'capture_len?': type('number.integer'),
        'capture_sample?': type('string').and(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'expr?': type('string'),
        'gpt_value?': type('string'),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'lua_action?': type('string').and(/^[^\s]+$/),
        'lua_params?': type('string'),
        'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'metadata?': type({ '[string]': type({}) }),
        'nice_value?': type('number.integer >= -1024 & number.integer <= 1024'),
        'resolve_protocol?': type("'ipv4' | 'ipv6'"),
        'resolve_resolvers?': type('string'),
        'resolve_var?': type('string'),
        'rst_ttl?': type('number.integer'),
        'sc_idx?': type('string'),
        'sc_inc_id?': type('string'),
        'sc_int?': type('number.integer | null'),
        'server_name?': type('string'),
        'service_name?': type('string'),
        'spoe_engine_name?': type('string'),
        'spoe_group_name?': type('string'),
        'switch_mode_proto?': type('string'),
        'timeout?': type('number.integer | null'),
        'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'track_key?': type('string'),
        'track_stick_counter?': type('number.integer | null'),
        'track_table?': type('string'),
        type: type("'connection' | 'content' | 'inspect-delay' | 'session'"),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
      }),
    )
    .output(TcpRequestRuleSchema),
  putServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/tcp_request_rules/{index}',
      tags: ['TCPRequestRule'],
      summary: 'Replace a TCP Request Rule',
      description:
        'Replaces a TCP Request Rule configuration by its index in the specified Backend.',
      successDescription: 'TCP Request Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'action?': type.enumerated(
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
        ),
        'bandwidth_limit_limit?': type('string'),
        'bandwidth_limit_name?': type('string'),
        'bandwidth_limit_period?': type('string'),
        'capture_len?': type('number.integer'),
        'capture_sample?': type('string').and(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'expr?': type('string'),
        'gpt_value?': type('string'),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'lua_action?': type('string').and(/^[^\s]+$/),
        'lua_params?': type('string'),
        'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'metadata?': type({ '[string]': type({}) }),
        'nice_value?': type('number.integer >= -1024 & number.integer <= 1024'),
        'resolve_protocol?': type("'ipv4' | 'ipv6'"),
        'resolve_resolvers?': type('string'),
        'resolve_var?': type('string'),
        'rst_ttl?': type('number.integer'),
        'sc_idx?': type('string'),
        'sc_inc_id?': type('string'),
        'sc_int?': type('number.integer | null'),
        'server_name?': type('string'),
        'service_name?': type('string'),
        'spoe_engine_name?': type('string'),
        'spoe_group_name?': type('string'),
        'switch_mode_proto?': type('string'),
        'timeout?': type('number.integer | null'),
        'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'track_key?': type('string'),
        'track_stick_counter?': type('number.integer | null'),
        'track_table?': type('string'),
        type: type("'connection' | 'content' | 'inspect-delay' | 'session'"),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
      }),
    )
    .output(TcpRequestRuleSchema),
  deleteServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/backends/{parent_name}/tcp_request_rules/{index}',
      tags: ['TCPRequestRule'],
      summary: 'Delete a TCP Request Rule',
      description:
        'Deletes a TCP Request Rule configuration by its index from the specified Backend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationBackendsParentNameTcpResponseRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/tcp_response_rules',
      tags: ['TCPResponseRule'],
      summary: 'Return an array of all TCP Response Rules',
      description: 'Returns all TCP Response Rules that are configured in specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(TcpResponseRulesSchema),
  putServicesHaproxyConfigurationBackendsParentNameTcpResponseRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/tcp_response_rules',
      tags: ['TCPResponseRule'],
      summary: 'Replace a TCP Response Rule list',
      description:
        'Replaces a whole list of TCP Response Rules with the list given in parameter for the specified Backend.',
      successDescription: 'All TCP Response Rules replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(TcpResponseRulesSchema),
  getServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/backends/{parent_name}/tcp_response_rules/{index}',
      tags: ['TCPResponseRule'],
      summary: 'Return one TCP Response Rule',
      description:
        'Returns one TCP Response Rule configuration by its index in the specified Backend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(TcpResponseRuleSchema),
  postServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/backends/{parent_name}/tcp_response_rules/{index}',
      tags: ['TCPResponseRule'],
      summary: 'Add a new TCP Response Rule',
      description: 'Adds a new TCP Response Rule of the specified type in the specified Backend.',
      successStatus: 201,
      successDescription: 'TCP Response Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'action?': type.enumerated(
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
        ),
        'bandwidth_limit_limit?': type('string'),
        'bandwidth_limit_name?': type('string'),
        'bandwidth_limit_period?': type('string'),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'expr?': type('string'),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'lua_action?': type('string').and(/^[^\s]+$/),
        'lua_params?': type('string'),
        'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'metadata?': type({ '[string]': type({}) }),
        'nice_value?': type('number.integer >= -1024 & number.integer <= 1024'),
        'rst_ttl?': type('number.integer'),
        'sc_expr?': type('string'),
        'sc_id?': type('number.integer'),
        'sc_idx?': type('number.integer'),
        'sc_int?': type('number.integer | null'),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'spoe_group?': type('string').and(/^[^\s]+$/),
        'timeout?': type('number.integer | null'),
        'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        type: type("'content' | 'inspect-delay'"),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
      }),
    )
    .output(TcpResponseRuleSchema),
  putServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/backends/{parent_name}/tcp_response_rules/{index}',
      tags: ['TCPResponseRule'],
      summary: 'Replace a TCP Response Rule',
      description:
        'Replaces a TCP Response Rule configuration by its index in the specified Backend.',
      successDescription: 'TCP Response Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'action?': type.enumerated(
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
        ),
        'bandwidth_limit_limit?': type('string'),
        'bandwidth_limit_name?': type('string'),
        'bandwidth_limit_period?': type('string'),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'expr?': type('string'),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'lua_action?': type('string').and(/^[^\s]+$/),
        'lua_params?': type('string'),
        'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'metadata?': type({ '[string]': type({}) }),
        'nice_value?': type('number.integer >= -1024 & number.integer <= 1024'),
        'rst_ttl?': type('number.integer'),
        'sc_expr?': type('string'),
        'sc_id?': type('number.integer'),
        'sc_idx?': type('number.integer'),
        'sc_int?': type('number.integer | null'),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'spoe_group?': type('string').and(/^[^\s]+$/),
        'timeout?': type('number.integer | null'),
        'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        type: type("'content' | 'inspect-delay'"),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
      }),
    )
    .output(TcpResponseRuleSchema),
  deleteServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/backends/{parent_name}/tcp_response_rules/{index}',
      tags: ['TCPResponseRule'],
      summary: 'Delete a TCP Response Rule',
      description:
        'Deletes a TCP Response Rule configuration by its index from the specified Backend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationCaches: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/caches',
      tags: ['Cache'],
      summary: 'Return an array of caches',
      description: 'Returns an array of all configured caches.',
      successDescription: 'Successful operation',
    })
    .input(type({ 'transaction_id?': type('string') }))
    .output(CachesSchema),
  postServicesHaproxyConfigurationCaches: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/caches',
      tags: ['Cache'],
      summary: 'Add a cache',
      description: 'Adds a new cache section to the configuration file.',
      successStatus: 201,
      successDescription: 'Cache created',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'early_hints?': type(
          type({
            mode: "'on' | 'off' | 'only'",
            'ratio?': 'number.integer >= 1 & number.integer <= 99 | null',
          }),
        ).or('null'),
        'max_age?': type('number.integer'),
        'max_object_size?': type('number.integer'),
        'max_secondary_entries?': type('number.integer'),
        'metadata?': type({ '[string]': type({}) }),
        name: type('string').and(/^[A-Za-z0-9-_.:]+$/),
        'process_vary?': type('boolean | null'),
        'total_max_size?': type('number.integer >= 1 & number.integer <= 4095'),
      }),
    )
    .output(CacheSchema),
  getServicesHaproxyConfigurationCachesName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/caches/{name}',
      tags: ['Cache'],
      summary: 'Return a cache',
      description: 'Returns one cache section configuration by its name.',
      successDescription: 'Successful operation',
    })
    .input(type({ name: type('string'), 'transaction_id?': type('string') }))
    .output(CacheSchema),
  putServicesHaproxyConfigurationCachesName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/caches/{name}',
      tags: ['Cache'],
      summary: 'Replace a cache',
      description: 'Replaces a cache configuration by its name.',
      successDescription: 'Cache replaced',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'early_hints?': type(
          type({
            mode: "'on' | 'off' | 'only'",
            'ratio?': 'number.integer >= 1 & number.integer <= 99 | null',
          }),
        ).or('null'),
        'max_age?': type('number.integer'),
        'max_object_size?': type('number.integer'),
        'max_secondary_entries?': type('number.integer'),
        'metadata?': type({ '[string]': type({}) }),
        'process_vary?': type('boolean | null'),
        'total_max_size?': type('number.integer >= 1 & number.integer <= 4095'),
      }),
    )
    .output(CacheSchema),
  deleteServicesHaproxyConfigurationCachesName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/caches/{name}',
      tags: ['Cache'],
      summary: 'Delete a cache',
      description: 'Deletes a cache from the configuration by its name.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationCrtStores: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/crt_stores',
      tags: ['CrtStore'],
      summary: 'Return an array of crt stores',
      description: 'Returns all crt stores that are configured.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(CrtStoresSchema),
  postServicesHaproxyConfigurationCrtStores: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/crt_stores',
      tags: ['CrtStore'],
      summary: 'Add a new crt store',
      description: 'Adds a new crt store to the configuration.',
      successStatus: 201,
      successDescription: 'Crt Store created',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(CrtStoreSchema),
  getServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoads: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/crt_stores/{crt_store}/crt_loads',
      tags: ['CrtLoad'],
      summary: 'Return an array of crt loads',
      description: 'Returns all crt loads that are configured in the specified crt store.',
      successDescription: 'Successful operation',
    })
    .input(type({ crt_store: type('string'), 'transaction_id?': type('string') }))
    .output(CrtLoadsSchema),
  postServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoads: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/crt_stores/{crt_store}/crt_loads',
      tags: ['CrtLoad'],
      summary: 'Add a crt load',
      description: 'Adds a new crt load to the specified crt store.',
      successStatus: 201,
      successDescription: 'Crt Load created',
    })
    .input(
      type({
        crt_store: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acme?': type('string').describe('ACME section name to use'),
        'alias?': type('string').describe('Certificate alias'),
        'bits?': type('number.integer | null').describe(
          'Number of bits used with generate-dummy and the RSA key type (default 2048)',
        ),
        certificate: type('string').describe('Certificate filename'),
        'curves?': type('string').describe(
          'Curves used with generate-dummy and the ECDSA key type (default P-384)',
        ),
        'domains?': type('string[]').describe(
          'List of domains used to generate the certificate with ACME',
        ),
        'generate_dummy?': type("'enabled' | 'disabled'").describe(
          'Generate a private key and self-signed certificate at configuration parsing time (default disabled)',
        ),
        'ips?': type('string[]').describe(
          'List of IP addresses included as IP SANs in the ACME certificate',
        ),
        'issuer?': type('string').describe('OCSP issuer filename'),
        'jwt?': type("'enabled' | 'disabled'").describe(
          'Allow this certificate to be used for JWT validation or decryption (default disabled)',
        ),
        'key?': type('string').describe('Private key filename'),
        'keytype?': type("'RSA' | 'ECDSA'").describe(
          'Private key type used with generate-dummy (default RSA)',
        ),
        'metadata?': type({ '[string]': type({}) }),
        'ocsp?': type('string').describe('OCSP response filename'),
        'ocsp_update?': type("'enabled' | 'disabled'").describe('Automatic OCSP response update'),
        'sctl?': type('string').describe('Signed Certificate Timestamp List filename'),
      }),
    )
    .output(CrtLoadSchema),
  getServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificate: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/crt_stores/{crt_store}/crt_loads/{certificate}',
      tags: ['CrtLoad'],
      summary: 'Return one crt load',
      description:
        'Returns one crt load configuration by its certificate filename in the specified crt store.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        crt_store: type('string'),
        certificate: type('string'),
        'transaction_id?': type('string'),
      }),
    )
    .output(CrtLoadSchema),
  putServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificate: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/crt_stores/{crt_store}/crt_loads/{certificate}',
      tags: ['CrtLoad'],
      summary: 'Replace a crt load',
      description:
        'Replaces a crt load configuration by its certificate filename in the specified crt store.',
      successDescription: 'Crt Load replaced',
    })
    .input(
      type({
        crt_store: type('string'),
        certificate: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acme?': type('string').describe('ACME section name to use'),
        'alias?': type('string').describe('Certificate alias'),
        'bits?': type('number.integer | null').describe(
          'Number of bits used with generate-dummy and the RSA key type (default 2048)',
        ),
        'curves?': type('string').describe(
          'Curves used with generate-dummy and the ECDSA key type (default P-384)',
        ),
        'domains?': type('string[]').describe(
          'List of domains used to generate the certificate with ACME',
        ),
        'generate_dummy?': type("'enabled' | 'disabled'").describe(
          'Generate a private key and self-signed certificate at configuration parsing time (default disabled)',
        ),
        'ips?': type('string[]').describe(
          'List of IP addresses included as IP SANs in the ACME certificate',
        ),
        'issuer?': type('string').describe('OCSP issuer filename'),
        'jwt?': type("'enabled' | 'disabled'").describe(
          'Allow this certificate to be used for JWT validation or decryption (default disabled)',
        ),
        'key?': type('string').describe('Private key filename'),
        'keytype?': type("'RSA' | 'ECDSA'").describe(
          'Private key type used with generate-dummy (default RSA)',
        ),
        'metadata?': type({ '[string]': type({}) }),
        'ocsp?': type('string').describe('OCSP response filename'),
        'ocsp_update?': type("'enabled' | 'disabled'").describe('Automatic OCSP response update'),
        'sctl?': type('string').describe('Signed Certificate Timestamp List filename'),
      }),
    )
    .output(CrtLoadSchema),
  deleteServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificate: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/crt_stores/{crt_store}/crt_loads/{certificate}',
      tags: ['CrtLoad'],
      summary: 'Delete a crt load',
      description:
        'Deletes a crt load configuration by its certificate filename from the specified crt store.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        crt_store: type('string'),
        certificate: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationCrtStoresName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/crt_stores/{name}',
      tags: ['CrtStore'],
      summary: 'Return one crt store',
      description: 'Returns one crt store configuration by its name.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(CrtStoreSchema),
  putServicesHaproxyConfigurationCrtStoresName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/crt_stores/{name}',
      tags: ['CrtStore'],
      summary: 'Replace a crt store',
      description: 'Replaces a crt store configuration by its name.',
      successDescription: 'Crt Store replaced',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(CrtStoreSchema),
  deleteServicesHaproxyConfigurationCrtStoresName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/crt_stores/{name}',
      tags: ['CrtStore'],
      summary: 'Delete a crt store',
      description: 'Deletes a crt store configuration by its name.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationDefaults: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults',
      tags: ['Defaults'],
      summary: 'Return an array of defaults sections',
      description: 'Returns an array of all configured defaults sections.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(DefaultsSectionsSchema),
  postServicesHaproxyConfigurationDefaults: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/defaults',
      tags: ['Defaults'],
      summary: 'Add a defaults section',
      description: 'Adds a new defaults section to the configuration file.',
      successStatus: 201,
      successDescription: 'Defaults section created',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(DefaultsSchema),
  putServicesHaproxyConfigurationDefaults: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults',
      tags: ['Defaults'],
      summary: 'Add a defaults section',
      description: 'Adds a new defaults section to the configuration file.',
      deprecated: true,
      successStatus: 201,
      successDescription: 'Defaults section created',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(DefaultsSchema),
  getServicesHaproxyConfigurationDefaultsName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{name}',
      tags: ['Defaults'],
      summary: 'Return a defaults section',
      description: 'Returns one defaults section configuration by its name.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(DefaultsSchema),
  putServicesHaproxyConfigurationDefaultsName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{name}',
      tags: ['Defaults'],
      summary: 'Replace a defaults section',
      description: 'Replaces a defaults section configuration by its name.',
      successDescription: 'Defaults section replaced',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(DefaultsSchema),
  deleteServicesHaproxyConfigurationDefaultsName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/defaults/{name}',
      tags: ['Defaults'],
      summary: 'Delete a defaults section',
      description: 'Deletes a defaults section from the configuration by its name.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationDefaultsParentNameAcls: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/acls',
      tags: ['ACL'],
      summary: 'Return an array of all ACL lines',
      description: 'Returns all ACL lines that are configured in specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'acl_name?': type('string'),
        'transaction_id?': type('string'),
      }),
    )
    .output(AclsSchema),
  putServicesHaproxyConfigurationDefaultsParentNameAcls: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/acls',
      tags: ['ACL'],
      summary: 'Replace an ACL list',
      description:
        'Replaces a whole list of ACLs with the list given in parameter for the specified Defaults.',
      successDescription: 'All ACL lines replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(AclsSchema),
  getServicesHaproxyConfigurationDefaultsParentNameAclsIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/acls/{index}',
      tags: ['ACL'],
      summary: 'Return one ACL line',
      description: 'Returns one ACL line configuration by its index in the specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(AclSchema),
  postServicesHaproxyConfigurationDefaultsParentNameAclsIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/defaults/{parent_name}/acls/{index}',
      tags: ['ACL'],
      summary: 'Add a new ACL line',
      description: 'Adds a new ACL line of the specified type in the specified Defaults.',
      successStatus: 201,
      successDescription: 'ACL line created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        acl_name: type('string').and(/^[^\s]+$/),
        criterion: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'value?': type('string'),
      }),
    )
    .output(AclSchema),
  putServicesHaproxyConfigurationDefaultsParentNameAclsIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/acls/{index}',
      tags: ['ACL'],
      summary: 'Replace a ACL line',
      description: 'Replaces a ACL line configuration by its index in the specified Defaults.',
      successDescription: 'ACL line replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        acl_name: type('string').and(/^[^\s]+$/),
        criterion: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'value?': type('string'),
      }),
    )
    .output(AclSchema),
  deleteServicesHaproxyConfigurationDefaultsParentNameAclsIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/defaults/{parent_name}/acls/{index}',
      tags: ['ACL'],
      summary: 'Delete a ACL line',
      description: 'Deletes a ACL line configuration by its index from the specified Defaults.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationDefaultsParentNameFilterConfigs: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/filter_configs',
      tags: ['FilterConfig'],
      summary: 'Return an array of all Filter Configs',
      description: 'Returns all Filter Configs that are configured in specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(FilterConfigsSchema),
  putServicesHaproxyConfigurationDefaultsParentNameFilterConfigs: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/filter_configs',
      tags: ['FilterConfig'],
      summary: 'Replace a Filter Config list',
      description: 'Replaces a whole list of Filter Configs with the list given in parameter',
      successDescription: 'All Filter Config lines replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(FilterConfigsSchema),
  getServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/filter_configs/{index}',
      tags: ['FilterConfig'],
      summary: 'Return one Filter Config',
      description:
        "Returns one Filter Config configuration by it's index in the specified Defaults.",
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(FilterConfigSchema),
  postServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/defaults/{parent_name}/filter_configs/{index}',
      tags: ['FilterConfig'],
      summary: 'Add a new Filter Config',
      description: 'Adds a new Filter Config of the specified class in the specified Defaults.',
      successStatus: 201,
      successDescription: 'Filter Config created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        class: type(
          "'trace' | 'http-comp-req' | 'http-comp-res' | 'decomp-req' | 'decomp-res' | 'spoe' | 'cache-store' | 'fcgi' | 'bwlim-in' | 'bwlim-out' | 'lua'",
        ),
        'default_limit?': type('number.integer').describe(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'default_period?': type('number.integer').describe(
          'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
        ),
        'enabled?': type('boolean'),
        'id?': type('string')
          .and(/^[A-Za-z0-9._-]+$/)
          .describe(
            'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
          ),
        'key?': type('string').describe(
          'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
        ),
        'limit?': type('number.integer').describe(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'lua_args?': type('string[]').describe(
          'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
        ),
        'metadata?': type({ '[string]': type({}) }),
        'min_size?': type('number.integer').describe(
          'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'spoe_config?': type('string').and(/^[^\s]+$/),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'table?': type('string').describe(
          'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
        ),
        'trace_hexdump?': type('boolean'),
        'trace_max_fwd?': type('number.integer | null'),
        'trace_quiet?': type('boolean'),
        'trace_rnd_forwarding?': type('boolean'),
        'trace_rnd_parsing?': type('boolean'),
      }),
    )
    .output(FilterConfigSchema),
  putServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/filter_configs/{index}',
      tags: ['FilterConfig'],
      summary: 'Replace a Filter Config',
      description:
        "Replaces a Filter Config configuration by it's index in the specified Defaults.",
      successDescription: 'Filter Config replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        class: type(
          "'trace' | 'http-comp-req' | 'http-comp-res' | 'decomp-req' | 'decomp-res' | 'spoe' | 'cache-store' | 'fcgi' | 'bwlim-in' | 'bwlim-out' | 'lua'",
        ),
        'default_limit?': type('number.integer').describe(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'default_period?': type('number.integer').describe(
          'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
        ),
        'enabled?': type('boolean'),
        'id?': type('string')
          .and(/^[A-Za-z0-9._-]+$/)
          .describe(
            'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
          ),
        'key?': type('string').describe(
          'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
        ),
        'limit?': type('number.integer').describe(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'lua_args?': type('string[]').describe(
          'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
        ),
        'metadata?': type({ '[string]': type({}) }),
        'min_size?': type('number.integer').describe(
          'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'spoe_config?': type('string').and(/^[^\s]+$/),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'table?': type('string').describe(
          'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
        ),
        'trace_hexdump?': type('boolean'),
        'trace_max_fwd?': type('number.integer | null'),
        'trace_quiet?': type('boolean'),
        'trace_rnd_forwarding?': type('boolean'),
        'trace_rnd_parsing?': type('boolean'),
      }),
    )
    .output(FilterConfigSchema),
  deleteServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/defaults/{parent_name}/filter_configs/{index}',
      tags: ['FilterConfig'],
      summary: 'Delete a Filter Config',
      description:
        "Deletes a Filter Config configuration by it's index from the specified Defaults.",
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationDefaultsParentNameFilterRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/filter_rules',
      tags: ['FilterRule'],
      summary: 'Return an array of all Filter Rules',
      description: 'Returns all Filter Rules that are configured in specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(FilterRulesSchema),
  putServicesHaproxyConfigurationDefaultsParentNameFilterRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/filter_rules',
      tags: ['FilterRule'],
      summary: 'Replace a Filter Rule list',
      description: 'Replaces a whole list of Filter Rules with the list given in parameter',
      successDescription: 'All Filter Rule lines replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(FilterRulesSchema),
  getServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/filter_rules/{index}',
      tags: ['FilterRule'],
      summary: 'Return one Filter Rule',
      description: "Returns one Filter Rule configuration by it's index in the specified Defaults.",
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(FilterRuleSchema),
  postServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/defaults/{parent_name}/filter_rules/{index}',
      tags: ['FilterRule'],
      summary: 'Add a new Filter Rule',
      description: 'Adds a new Filter Rule in the specified Defaults.',
      successStatus: 201,
      successDescription: 'Filter Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        filters: type(type(FilterSelectorSchema).array()).and(type('unknown[] >= 1')),
        'metadata?': type({ '[string]': type({}) }),
        type: type("'enable' | 'disable'"),
      }),
    )
    .output(FilterRuleSchema),
  putServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/filter_rules/{index}',
      tags: ['FilterRule'],
      summary: 'Replace a Filter Rule',
      description: "Replaces a Filter Rule configuration by it's index in the specified Defaults.",
      successDescription: 'Filter Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        filters: type(type(FilterSelectorSchema).array()).and(type('unknown[] >= 1')),
        'metadata?': type({ '[string]': type({}) }),
        type: type("'enable' | 'disable'"),
      }),
    )
    .output(FilterRuleSchema),
  deleteServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/defaults/{parent_name}/filter_rules/{index}',
      tags: ['FilterRule'],
      summary: 'Delete a Filter Rule',
      description: "Deletes a Filter Rule configuration by it's index from the specified Defaults.",
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationDefaultsParentNameFilterSequences: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/filter_sequences',
      tags: ['FilterSequence'],
      summary: 'Return an array of all Filter Sequences',
      description: 'Returns all Filter Sequences that are configured in specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(FilterSequencesSchema),
  putServicesHaproxyConfigurationDefaultsParentNameFilterSequences: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/filter_sequences',
      tags: ['FilterSequence'],
      summary: 'Replace a Filter Sequence list',
      description: 'Replaces a whole list of Filter Sequences with the list given in parameter',
      successDescription: 'All Filter Sequence lines replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(FilterSequencesSchema),
  getServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/filter_sequences/{index}',
      tags: ['FilterSequence'],
      summary: 'Return one Filter Sequence',
      description:
        "Returns one Filter Sequence configuration by it's index in the specified Defaults.",
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(FilterSequenceSchema),
  postServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/defaults/{parent_name}/filter_sequences/{index}',
      tags: ['FilterSequence'],
      summary: 'Add a new Filter Sequence',
      description: 'Adds a new Filter Sequence in the specified Defaults.',
      successStatus: 201,
      successDescription: 'Filter Sequence created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metadata?': type({ '[string]': type({}) }),
        rules: type(type(FilterSequenceRuleSchema).array()).and(type('unknown[] >= 1')),
        side: type("'global' | 'request' | 'response'"),
      }),
    )
    .output(FilterSequenceSchema),
  putServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/filter_sequences/{index}',
      tags: ['FilterSequence'],
      summary: 'Replace a Filter Sequence',
      description:
        "Replaces a Filter Sequence configuration by it's index in the specified Defaults.",
      successDescription: 'Filter Sequence replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metadata?': type({ '[string]': type({}) }),
        rules: type(type(FilterSequenceRuleSchema).array()).and(type('unknown[] >= 1')),
        side: type("'global' | 'request' | 'response'"),
      }),
    )
    .output(FilterSequenceSchema),
  deleteServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/defaults/{parent_name}/filter_sequences/{index}',
      tags: ['FilterSequence'],
      summary: 'Delete a Filter Sequence',
      description:
        "Deletes a Filter Sequence configuration by it's index from the specified Defaults.",
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_after_response_rules',
      tags: ['HTTPAfterResponseRule'],
      summary: 'Return an array of all HTTP After Response Rules',
      description:
        'Returns all HTTP After Response Rules that are configured in specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpAfterResponseRulesSchema),
  putServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_after_response_rules',
      tags: ['HTTPAfterResponseRule'],
      summary: 'Replace an HTTP After Response Rule list',
      description:
        'Replaces a whole list of HTTP After Response Rules with the list given in parameter for the specified Defaults.',
      successDescription: 'All HTTP After Response Rules replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(HttpAfterResponseRulesSchema),
  getServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_after_response_rules/{index}',
      tags: ['HTTPAfterResponseRule'],
      summary: 'Return one HTTP After Response Rule',
      description:
        'Returns one HTTP After Response Rule configuration by its index in the specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpAfterResponseRuleSchema),
  postServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_after_response_rules/{index}',
      tags: ['HTTPAfterResponseRule'],
      summary: 'Add a new HTTP After Response Rule',
      description:
        'Adds a new HTTP After Response Rule of the specified type in the specified Defaults.',
      successStatus: 201,
      successDescription: 'HTTP After Response Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acl_file?': type('string').and(/^[^\s]+$/),
        'acl_keyfmt?': type('string').and(/^[^\s]+$/),
        'capture_id?': type('number.integer | null'),
        'capture_len?': type('number.integer'),
        'capture_sample?': type('string').and(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'hdr_expr?': type('string'),
        'hdr_format?': type('string'),
        'hdr_match?': type('string'),
        'hdr_method?': type('string'),
        'hdr_name?': type('string'),
        'hdr_prefix?': type('string'),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'map_file?': type('string').and(/^[^\s]+$/),
        'map_keyfmt?': type('string').and(/^[^\s]+$/),
        'map_valuefmt?': type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'sc_expr?': type('string'),
        'sc_id?': type('number.integer'),
        'sc_idx?': type('number.integer'),
        'sc_int?': type('number.integer | null'),
        'status?': type('number.integer >= 100 & number.integer <= 999'),
        'status_reason?': type('string'),
        'strict_mode?': type("'on' | 'off'"),
        type: type.enumerated(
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
        ),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
      }),
    )
    .output(HttpAfterResponseRuleSchema),
  putServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_after_response_rules/{index}',
      tags: ['HTTPAfterResponseRule'],
      summary: 'Replace a HTTP After Response Rule',
      description:
        'Replaces a HTTP After Response Rule configuration by its index in the specified Defaults.',
      successDescription: 'HTTP After Response Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acl_file?': type('string').and(/^[^\s]+$/),
        'acl_keyfmt?': type('string').and(/^[^\s]+$/),
        'capture_id?': type('number.integer | null'),
        'capture_len?': type('number.integer'),
        'capture_sample?': type('string').and(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'hdr_expr?': type('string'),
        'hdr_format?': type('string'),
        'hdr_match?': type('string'),
        'hdr_method?': type('string'),
        'hdr_name?': type('string'),
        'hdr_prefix?': type('string'),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'map_file?': type('string').and(/^[^\s]+$/),
        'map_keyfmt?': type('string').and(/^[^\s]+$/),
        'map_valuefmt?': type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'sc_expr?': type('string'),
        'sc_id?': type('number.integer'),
        'sc_idx?': type('number.integer'),
        'sc_int?': type('number.integer | null'),
        'status?': type('number.integer >= 100 & number.integer <= 999'),
        'status_reason?': type('string'),
        'strict_mode?': type("'on' | 'off'"),
        type: type.enumerated(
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
        ),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
      }),
    )
    .output(HttpAfterResponseRuleSchema),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_after_response_rules/{index}',
      tags: ['HTTPAfterResponseRule'],
      summary: 'Delete a HTTP After Response Rule',
      description:
        'Deletes a HTTP After Response Rule configuration by its index from the specified Defaults.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationDefaultsParentNameHttpChecks: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_checks',
      tags: ['HTTPCheck'],
      summary: 'Return an array of all HTTP Checks',
      description: 'Returns all HTTP Checks that are configured in specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpChecksSchema),
  putServicesHaproxyConfigurationDefaultsParentNameHttpChecks: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_checks',
      tags: ['HTTPCheck'],
      summary: 'Replace an HTTP Check list',
      description:
        'Replaces a whole list of HTTP Checks with the list given in parameter for the specified Defaults.',
      successDescription: 'All HTTP Checks replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(HttpChecksSchema),
  getServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_checks/{index}',
      tags: ['HTTPCheck'],
      summary: 'Return one HTTP Check',
      description: 'Returns one HTTP Check configuration by its index in the specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpCheckSchema),
  postServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_checks/{index}',
      tags: ['HTTPCheck'],
      summary: 'Add a new HTTP Check',
      description: 'Adds a new HTTP Check of the specified type in the specified Defaults.',
      successStatus: 201,
      successDescription: 'HTTP Check created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'addr?': type('string').and(/^[^\s]+$/),
        'alpn?': type('string').and(/^[^\s]+$/),
        'body?': type('string'),
        'body_log_format?': type('string'),
        'check_comment?': type('string'),
        'default?': type('boolean'),
        'error_status?': type("'L7OKC' | 'L7RSP' | 'L7STS' | 'L6RSP' | 'L4CON'"),
        'exclamation_mark?': type('boolean'),
        'headers?': type(ReturnHeaderSchema).array(),
        'linger?': type('boolean'),
        'match?': type("'status' | 'rstatus' | 'hdr' | 'fhdr' | 'string' | 'rstring'"),
        'metadata?': type({ '[string]': type({}) }),
        'method?': type(
          "'HEAD' | 'PUT' | 'POST' | 'GET' | 'TRACE' | 'PATCH' | 'DELETE' | 'CONNECT' | 'OPTIONS'",
        ),
        'min_recv?': type('number.integer | null'),
        'ok_status?': type("'L7OK' | 'L7OKC' | 'L6OK' | 'L4OK'"),
        'on_error?': type('string'),
        'on_success?': type('string'),
        'pattern?': type('string'),
        'port?': type('number.integer >= 1 & number.integer <= 65535 | null'),
        'port_string?': type('string'),
        'proto?': type('string'),
        'send_proxy?': type('boolean'),
        'sni?': type('string'),
        'ssl?': type('boolean'),
        'status-code?': type('string'),
        'tout_status?': type("'L7TOUT' | 'L6TOUT' | 'L4TOUT'"),
        type: type(
          "'comment' | 'connect' | 'disable-on-404' | 'expect' | 'send' | 'send-state' | 'set-var' | 'set-var-fmt' | 'unset-var'",
        ),
        'uri?': type('string'),
        'uri_log_format?': type('string'),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'via_socks4?': type('boolean'),
      }),
    )
    .output(HttpCheckSchema),
  putServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_checks/{index}',
      tags: ['HTTPCheck'],
      summary: 'Replace a HTTP Check',
      description: 'Replaces a HTTP Check configuration by its index in the specified Defaults.',
      successDescription: 'HTTP Check replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'addr?': type('string').and(/^[^\s]+$/),
        'alpn?': type('string').and(/^[^\s]+$/),
        'body?': type('string'),
        'body_log_format?': type('string'),
        'check_comment?': type('string'),
        'default?': type('boolean'),
        'error_status?': type("'L7OKC' | 'L7RSP' | 'L7STS' | 'L6RSP' | 'L4CON'"),
        'exclamation_mark?': type('boolean'),
        'headers?': type(ReturnHeaderSchema).array(),
        'linger?': type('boolean'),
        'match?': type("'status' | 'rstatus' | 'hdr' | 'fhdr' | 'string' | 'rstring'"),
        'metadata?': type({ '[string]': type({}) }),
        'method?': type(
          "'HEAD' | 'PUT' | 'POST' | 'GET' | 'TRACE' | 'PATCH' | 'DELETE' | 'CONNECT' | 'OPTIONS'",
        ),
        'min_recv?': type('number.integer | null'),
        'ok_status?': type("'L7OK' | 'L7OKC' | 'L6OK' | 'L4OK'"),
        'on_error?': type('string'),
        'on_success?': type('string'),
        'pattern?': type('string'),
        'port?': type('number.integer >= 1 & number.integer <= 65535 | null'),
        'port_string?': type('string'),
        'proto?': type('string'),
        'send_proxy?': type('boolean'),
        'sni?': type('string'),
        'ssl?': type('boolean'),
        'status-code?': type('string'),
        'tout_status?': type("'L7TOUT' | 'L6TOUT' | 'L4TOUT'"),
        type: type(
          "'comment' | 'connect' | 'disable-on-404' | 'expect' | 'send' | 'send-state' | 'set-var' | 'set-var-fmt' | 'unset-var'",
        ),
        'uri?': type('string'),
        'uri_log_format?': type('string'),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'via_socks4?': type('boolean'),
      }),
    )
    .output(HttpCheckSchema),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_checks/{index}',
      tags: ['HTTPCheck'],
      summary: 'Delete a HTTP Check',
      description: 'Deletes a HTTP Check configuration by its index from the specified Defaults.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationDefaultsParentNameHttpErrorRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_error_rules',
      tags: ['HTTPErrorRule'],
      summary: 'Return an array of all HTTP Error Rules',
      description: 'Returns all HTTP Error Rules that are configured in specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpErrorRulesSchema),
  putServicesHaproxyConfigurationDefaultsParentNameHttpErrorRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_error_rules',
      tags: ['HTTPErrorRule'],
      summary: 'Replace an HTTP Error Rule list',
      description:
        'Replaces a whole list of HTTP Error Rules with the list given in parameter for the specified Defaults.',
      successDescription: 'All HTTP Error Rules replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(HttpErrorRulesSchema),
  getServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_error_rules/{index}',
      tags: ['HTTPErrorRule'],
      summary: 'Return one HTTP Error Rule',
      description:
        'Returns one HTTP Error Rule configuration by its index in the specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpErrorRuleSchema),
  postServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_error_rules/{index}',
      tags: ['HTTPErrorRule'],
      summary: 'Add a new HTTP Error Rule',
      description: 'Adds a new HTTP Error Rule of the specified type in the specified Defaults.',
      successStatus: 201,
      successDescription: 'HTTP Error Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metadata?': type({ '[string]': type({}) }),
        'return_content?': type('string'),
        'return_content_format?': type(
          "'default-errorfiles' | 'errorfile' | 'errorfiles' | 'file' | 'lf-file' | 'string' | 'lf-string'",
        ),
        'return_content_type?': type('string | null'),
        'return_hdrs?': type(ReturnHeaderSchema).array(),
        status: type.enumerated(
          200,
          400,
          401,
          403,
          404,
          405,
          407,
          408,
          410,
          413,
          425,
          429,
          500,
          501,
          502,
          503,
          504,
        ),
        type: type("'status'"),
      }),
    )
    .output(HttpErrorRuleSchema),
  putServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_error_rules/{index}',
      tags: ['HTTPErrorRule'],
      summary: 'Replace a HTTP Error Rule',
      description:
        'Replaces a HTTP Error Rule configuration by its index in the specified Defaults.',
      successDescription: 'HTTP Error Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metadata?': type({ '[string]': type({}) }),
        'return_content?': type('string'),
        'return_content_format?': type(
          "'default-errorfiles' | 'errorfile' | 'errorfiles' | 'file' | 'lf-file' | 'string' | 'lf-string'",
        ),
        'return_content_type?': type('string | null'),
        'return_hdrs?': type(ReturnHeaderSchema).array(),
        status: type.enumerated(
          200,
          400,
          401,
          403,
          404,
          405,
          407,
          408,
          410,
          413,
          425,
          429,
          500,
          501,
          502,
          503,
          504,
        ),
        type: type("'status'"),
      }),
    )
    .output(HttpErrorRuleSchema),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_error_rules/{index}',
      tags: ['HTTPErrorRule'],
      summary: 'Delete a HTTP Error Rule',
      description:
        'Deletes a HTTP Error Rule configuration by its index from the specified Defaults.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationDefaultsParentNameHttpRequestRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_request_rules',
      tags: ['HTTPRequestRule'],
      summary: 'Return an array of all HTTP Request Rules',
      description: 'Returns all HTTP Request Rules that are configured in specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpRequestRulesSchema),
  putServicesHaproxyConfigurationDefaultsParentNameHttpRequestRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_request_rules',
      tags: ['HTTPRequestRule'],
      summary: 'Replace an HTTP Request Rule list',
      description:
        'Replaces a whole list of HTTP Request Rules with the list given in parameter for the specified Defaults.',
      successDescription: 'All HTTP Request Rules replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(HttpRequestRulesSchema),
  getServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_request_rules/{index}',
      tags: ['HTTPRequestRule'],
      summary: 'Return one HTTP Request Rule',
      description:
        'Returns one HTTP Request Rule configuration by its index in the specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpRequestRuleSchema),
  postServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_request_rules/{index}',
      tags: ['HTTPRequestRule'],
      summary: 'Add a new HTTP Request Rule',
      description: 'Adds a new HTTP Request Rule of the specified type in the specified Defaults.',
      successStatus: 201,
      successDescription: 'HTTP Request Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acl_file?': type('string').and(/^[^\s]+$/),
        'acl_keyfmt?': type('string').and(/^[^\s]+$/),
        'auth_realm?': type('string').and(/^[^\s]+$/),
        'bandwidth_limit_limit?': type('string'),
        'bandwidth_limit_name?': type('string'),
        'bandwidth_limit_period?': type('string'),
        'cache_name?': type('string').and(/^[^\s]+$/),
        'capture_id?': type('number.integer | null'),
        'capture_len?': type('number.integer'),
        'capture_sample?': type('string').and(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'deny_status?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'expr?': type('string'),
        'hdr_expr?': type('string'),
        'hdr_format?': type('string'),
        'hdr_match?': type('string'),
        'hdr_method?': type('string'),
        'hdr_name?': type('string'),
        'hdr_prefix?': type('string'),
        'hint_format?': type('string').and(/^[^\s]+$/),
        'hint_name?': type('string').and(/^[^\s]+$/),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'lua_action?': type('string').and(/^[^\s]+$/),
        'lua_params?': type('string'),
        'map_file?': type('string').and(/^[^\s]+$/),
        'map_keyfmt?': type('string').and(/^[^\s]+$/),
        'map_valuefmt?': type('string').and(/^[^\s]+$/),
        'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'metadata?': type({ '[string]': type({}) }),
        'method_fmt?': type('string').and(/^[^\s]+$/),
        'nice_value?': type('number.integer >= -1024 & number.integer <= 1024'),
        'no_early_hints?': type('boolean'),
        'normalizer?': type(
          "'fragment-encode' | 'fragment-strip' | 'path-merge-slashes' | 'path-strip-dot' | 'path-strip-dotdot' | 'percent-decode-unreserved' | 'percent-to-uppercase' | 'query-sort-by-name'",
        ),
        'normalizer_full?': type('boolean'),
        'normalizer_strict?': type('boolean'),
        'path_fmt?': type('string').and(/^[^\s]+$/),
        'path_match?': type('string').and(/^[^\s]+$/),
        'protocol?': type("'ipv4' | 'ipv6'"),
        'query-fmt?': type('string'),
        'redir_code?': type('301 | 302 | 303 | 307 | 308 | null'),
        'redir_option?': type('string'),
        'redir_type?': type("'location' | 'prefix' | 'scheme'"),
        'redir_value?': type('string').and(/^[^\s]+$/),
        'resolvers?': type('string'),
        'return_content?': type('string'),
        'return_content_format?': type(
          "'default-errorfiles' | 'errorfile' | 'errorfiles' | 'file' | 'lf-file' | 'string' | 'lf-string'",
        ),
        'return_content_type?': type('string | null'),
        'return_hdrs?': type(ReturnHeaderSchema).array(),
        'return_status_code?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'rst_ttl?': type('number.integer'),
        'sc_expr?': type('string'),
        'sc_id?': type('number.integer'),
        'sc_idx?': type('number.integer'),
        'sc_int?': type('number.integer | null'),
        'service_name?': type('string'),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'spoe_group?': type('string').and(/^[^\s]+$/),
        'strict_mode?': type("'on' | 'off'"),
        'timeout?': type('string'),
        'timeout_type?': type("'client' | 'connect' | 'queue' | 'server' | 'tarpit' | 'tunnel'"),
        'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'track_sc_key?': type('string').and(/^[^\s]+$/),
        'track_sc_stick_counter?': type('number.integer | null'),
        'track_sc_table?': type('string').and(/^[^\s]+$/),
        type: type.enumerated(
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
        ),
        'uri-fmt?': type('string'),
        'uri-match?': type('string'),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'wait_at_least?': type('number.integer | null'),
        'wait_time?': type('number.integer >= 0 | null'),
      }),
    )
    .output(HttpRequestRuleSchema),
  putServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_request_rules/{index}',
      tags: ['HTTPRequestRule'],
      summary: 'Replace a HTTP Request Rule',
      description:
        'Replaces a HTTP Request Rule configuration by its index in the specified Defaults.',
      successDescription: 'HTTP Request Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acl_file?': type('string').and(/^[^\s]+$/),
        'acl_keyfmt?': type('string').and(/^[^\s]+$/),
        'auth_realm?': type('string').and(/^[^\s]+$/),
        'bandwidth_limit_limit?': type('string'),
        'bandwidth_limit_name?': type('string'),
        'bandwidth_limit_period?': type('string'),
        'cache_name?': type('string').and(/^[^\s]+$/),
        'capture_id?': type('number.integer | null'),
        'capture_len?': type('number.integer'),
        'capture_sample?': type('string').and(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'deny_status?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'expr?': type('string'),
        'hdr_expr?': type('string'),
        'hdr_format?': type('string'),
        'hdr_match?': type('string'),
        'hdr_method?': type('string'),
        'hdr_name?': type('string'),
        'hdr_prefix?': type('string'),
        'hint_format?': type('string').and(/^[^\s]+$/),
        'hint_name?': type('string').and(/^[^\s]+$/),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'lua_action?': type('string').and(/^[^\s]+$/),
        'lua_params?': type('string'),
        'map_file?': type('string').and(/^[^\s]+$/),
        'map_keyfmt?': type('string').and(/^[^\s]+$/),
        'map_valuefmt?': type('string').and(/^[^\s]+$/),
        'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'metadata?': type({ '[string]': type({}) }),
        'method_fmt?': type('string').and(/^[^\s]+$/),
        'nice_value?': type('number.integer >= -1024 & number.integer <= 1024'),
        'no_early_hints?': type('boolean'),
        'normalizer?': type(
          "'fragment-encode' | 'fragment-strip' | 'path-merge-slashes' | 'path-strip-dot' | 'path-strip-dotdot' | 'percent-decode-unreserved' | 'percent-to-uppercase' | 'query-sort-by-name'",
        ),
        'normalizer_full?': type('boolean'),
        'normalizer_strict?': type('boolean'),
        'path_fmt?': type('string').and(/^[^\s]+$/),
        'path_match?': type('string').and(/^[^\s]+$/),
        'protocol?': type("'ipv4' | 'ipv6'"),
        'query-fmt?': type('string'),
        'redir_code?': type('301 | 302 | 303 | 307 | 308 | null'),
        'redir_option?': type('string'),
        'redir_type?': type("'location' | 'prefix' | 'scheme'"),
        'redir_value?': type('string').and(/^[^\s]+$/),
        'resolvers?': type('string'),
        'return_content?': type('string'),
        'return_content_format?': type(
          "'default-errorfiles' | 'errorfile' | 'errorfiles' | 'file' | 'lf-file' | 'string' | 'lf-string'",
        ),
        'return_content_type?': type('string | null'),
        'return_hdrs?': type(ReturnHeaderSchema).array(),
        'return_status_code?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'rst_ttl?': type('number.integer'),
        'sc_expr?': type('string'),
        'sc_id?': type('number.integer'),
        'sc_idx?': type('number.integer'),
        'sc_int?': type('number.integer | null'),
        'service_name?': type('string'),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'spoe_group?': type('string').and(/^[^\s]+$/),
        'strict_mode?': type("'on' | 'off'"),
        'timeout?': type('string'),
        'timeout_type?': type("'client' | 'connect' | 'queue' | 'server' | 'tarpit' | 'tunnel'"),
        'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'track_sc_key?': type('string').and(/^[^\s]+$/),
        'track_sc_stick_counter?': type('number.integer | null'),
        'track_sc_table?': type('string').and(/^[^\s]+$/),
        type: type.enumerated(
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
        ),
        'uri-fmt?': type('string'),
        'uri-match?': type('string'),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'wait_at_least?': type('number.integer | null'),
        'wait_time?': type('number.integer >= 0 | null'),
      }),
    )
    .output(HttpRequestRuleSchema),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_request_rules/{index}',
      tags: ['HTTPRequestRule'],
      summary: 'Delete a HTTP Request Rule',
      description:
        'Deletes a HTTP Request Rule configuration by its index from the specified Defaults.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationDefaultsParentNameHttpResponseRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_response_rules',
      tags: ['HTTPResponseRule'],
      summary: 'Return an array of all HTTP Response Rules',
      description: 'Returns all HTTP Response Rules that are configured in specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpResponseRulesSchema),
  putServicesHaproxyConfigurationDefaultsParentNameHttpResponseRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_response_rules',
      tags: ['HTTPResponseRule'],
      summary: 'Replace an HTTP Response Rule list',
      description:
        'Replaces a whole list of HTTP Response Rules with the list given in parameter for the specified Defaults.',
      successDescription: 'All HTTP Response Rules replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(HttpResponseRulesSchema),
  getServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_response_rules/{index}',
      tags: ['HTTPResponseRule'],
      summary: 'Return one HTTP Response Rule',
      description:
        'Returns one HTTP Response Rule configuration by its index in the specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpResponseRuleSchema),
  postServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_response_rules/{index}',
      tags: ['HTTPResponseRule'],
      summary: 'Add a new HTTP Response Rule',
      description: 'Adds a new HTTP Response Rule of the specified type in the specified Defaults.',
      successStatus: 201,
      successDescription: 'HTTP Response Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acl_file?': type('string').and(/^[^\s]+$/),
        'acl_keyfmt?': type('string').and(/^[^\s]+$/),
        'bandwidth_limit_limit?': type('string'),
        'bandwidth_limit_name?': type('string'),
        'bandwidth_limit_period?': type('string'),
        'cache_name?': type('string').and(/^[^\s]+$/),
        'capture_id?': type('number.integer | null'),
        'capture_sample?': type('string').and(/^[^\s]+$/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'deny_status?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'expr?': type('string'),
        'hdr_expr?': type('string'),
        'hdr_format?': type('string'),
        'hdr_match?': type('string'),
        'hdr_method?': type('string'),
        'hdr_name?': type('string'),
        'hdr_prefix?': type('string'),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'lua_action?': type('string').and(/^[^\s]+$/),
        'lua_params?': type('string'),
        'map_file?': type('string').and(/^[^\s]+$/),
        'map_keyfmt?': type('string').and(/^[^\s]+$/),
        'map_valuefmt?': type('string').and(/^[^\s]+$/),
        'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'metadata?': type({ '[string]': type({}) }),
        'nice_value?': type('number.integer >= -1024 & number.integer <= 1024'),
        'redir_code?': type('301 | 302 | 303 | 307 | 308 | null'),
        'redir_option?': type('string'),
        'redir_type?': type("'location' | 'prefix' | 'scheme'"),
        'redir_value?': type('string').and(/^[^\s]+$/),
        'return_content?': type('string'),
        'return_content_format?': type(
          "'default-errorfiles' | 'errorfile' | 'errorfiles' | 'file' | 'lf-file' | 'string' | 'lf-string'",
        ),
        'return_content_type?': type('string | null'),
        'return_hdrs?': type(ReturnHeaderSchema).array(),
        'return_status_code?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'rst_ttl?': type('number.integer'),
        'sc_expr?': type('string'),
        'sc_id?': type('number.integer'),
        'sc_idx?': type('number.integer'),
        'sc_int?': type('number.integer | null'),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'spoe_group?': type('string').and(/^[^\s]+$/),
        'status?': type('number.integer >= 100 & number.integer <= 999'),
        'status_reason?': type('string'),
        'strict_mode?': type("'on' | 'off'"),
        'timeout?': type('string'),
        'timeout_type?': type("'client' | 'connect' | 'queue' | 'server' | 'tarpit' | 'tunnel'"),
        'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'track_sc_key?': type('string').and(/^[^\s]+$/),
        'track_sc_stick_counter?': type('number.integer | null'),
        'track_sc_table?': type('string').and(/^[^\s]+$/),
        type: type.enumerated(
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
        ),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'wait_at_least?': type('number.integer | null'),
        'wait_time?': type('number.integer >= 0 | null'),
      }),
    )
    .output(HttpResponseRuleSchema),
  putServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_response_rules/{index}',
      tags: ['HTTPResponseRule'],
      summary: 'Replace a HTTP Response Rule',
      description:
        'Replaces a HTTP Response Rule configuration by its index in the specified Defaults.',
      successDescription: 'HTTP Response Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acl_file?': type('string').and(/^[^\s]+$/),
        'acl_keyfmt?': type('string').and(/^[^\s]+$/),
        'bandwidth_limit_limit?': type('string'),
        'bandwidth_limit_name?': type('string'),
        'bandwidth_limit_period?': type('string'),
        'cache_name?': type('string').and(/^[^\s]+$/),
        'capture_id?': type('number.integer | null'),
        'capture_sample?': type('string').and(/^[^\s]+$/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'deny_status?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'expr?': type('string'),
        'hdr_expr?': type('string'),
        'hdr_format?': type('string'),
        'hdr_match?': type('string'),
        'hdr_method?': type('string'),
        'hdr_name?': type('string'),
        'hdr_prefix?': type('string'),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'lua_action?': type('string').and(/^[^\s]+$/),
        'lua_params?': type('string'),
        'map_file?': type('string').and(/^[^\s]+$/),
        'map_keyfmt?': type('string').and(/^[^\s]+$/),
        'map_valuefmt?': type('string').and(/^[^\s]+$/),
        'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'metadata?': type({ '[string]': type({}) }),
        'nice_value?': type('number.integer >= -1024 & number.integer <= 1024'),
        'redir_code?': type('301 | 302 | 303 | 307 | 308 | null'),
        'redir_option?': type('string'),
        'redir_type?': type("'location' | 'prefix' | 'scheme'"),
        'redir_value?': type('string').and(/^[^\s]+$/),
        'return_content?': type('string'),
        'return_content_format?': type(
          "'default-errorfiles' | 'errorfile' | 'errorfiles' | 'file' | 'lf-file' | 'string' | 'lf-string'",
        ),
        'return_content_type?': type('string | null'),
        'return_hdrs?': type(ReturnHeaderSchema).array(),
        'return_status_code?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'rst_ttl?': type('number.integer'),
        'sc_expr?': type('string'),
        'sc_id?': type('number.integer'),
        'sc_idx?': type('number.integer'),
        'sc_int?': type('number.integer | null'),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'spoe_group?': type('string').and(/^[^\s]+$/),
        'status?': type('number.integer >= 100 & number.integer <= 999'),
        'status_reason?': type('string'),
        'strict_mode?': type("'on' | 'off'"),
        'timeout?': type('string'),
        'timeout_type?': type("'client' | 'connect' | 'queue' | 'server' | 'tarpit' | 'tunnel'"),
        'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'track_sc_key?': type('string').and(/^[^\s]+$/),
        'track_sc_stick_counter?': type('number.integer | null'),
        'track_sc_table?': type('string').and(/^[^\s]+$/),
        type: type.enumerated(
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
        ),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'wait_at_least?': type('number.integer | null'),
        'wait_time?': type('number.integer >= 0 | null'),
      }),
    )
    .output(HttpResponseRuleSchema),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/defaults/{parent_name}/http_response_rules/{index}',
      tags: ['HTTPResponseRule'],
      summary: 'Delete a HTTP Response Rule',
      description:
        'Deletes a HTTP Response Rule configuration by its index from the specified Defaults.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationDefaultsParentNameLogTargets: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/log_targets',
      tags: ['LogTarget'],
      summary: 'Return an array of all Log Targets',
      description: 'Returns all Log Targets that are configured in specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(LogTargetsSchema),
  putServicesHaproxyConfigurationDefaultsParentNameLogTargets: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/log_targets',
      tags: ['LogTarget'],
      summary: 'Replace a Log Target list',
      description:
        'Replaces a whole list of Log Targets with the list given in parameter for the specified Defaults.',
      successDescription: 'All Log Targets replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(LogTargetsSchema),
  getServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Return one Log Target',
      description: 'Returns one Log Target configuration by its index in the specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(LogTargetSchema),
  postServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/defaults/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Add a new Log Target',
      description: 'Adds a new Log Target of the specified type in the specified Defaults.',
      successStatus: 201,
      successDescription: 'Log Target created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address?': type('string').and(/^[^\s]+$/),
        'facility?': type.enumerated(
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
        ),
        'format?': type(
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
        ),
        'global?': type('boolean'),
        'length?': type('number.integer'),
        'level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe(
            'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          ),
        'metadata?': type({ '[string]': type({}) }),
        'minlevel?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'nolog?': type('boolean'),
        'profile?': type('string'),
        'sample_range?': type('string'),
        'sample_size?': type('number.integer'),
      }),
    )
    .output(LogTargetSchema),
  putServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Replace a Log Target',
      description: 'Replaces a Log Target configuration by its index in the specified Defaults.',
      successDescription: 'Log Target replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address?': type('string').and(/^[^\s]+$/),
        'facility?': type.enumerated(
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
        ),
        'format?': type(
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
        ),
        'global?': type('boolean'),
        'length?': type('number.integer'),
        'level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe(
            'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          ),
        'metadata?': type({ '[string]': type({}) }),
        'minlevel?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'nolog?': type('boolean'),
        'profile?': type('string'),
        'sample_range?': type('string'),
        'sample_size?': type('number.integer'),
      }),
    )
    .output(LogTargetSchema),
  deleteServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/defaults/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Delete a Log Target',
      description: 'Deletes a Log Target configuration by its index from the specified Defaults.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationDefaultsParentNameQuicInitialRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/quic_initial_rules',
      tags: ['QUICInitialRule'],
      summary: 'Return an array of all QUIC Initial Rules',
      description: 'Returns all QUIC Initial Rules that are configured in specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(QuicInitialRulesSchema),
  putServicesHaproxyConfigurationDefaultsParentNameQuicInitialRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/quic_initial_rules',
      tags: ['QUICInitialRule'],
      summary: 'Replace a QUIC Initial Rule list',
      description:
        'Replaces a whole list of QUIC Initial Rules with the list given in parameter for the specified Defaults.',
      successDescription: 'All QUIC Initial Rules replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(QuicInitialRulesSchema),
  getServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/quic_initial_rules/{index}',
      tags: ['QUICInitialRule'],
      summary: 'Return one QUIC Initial Rule',
      description:
        'Returns one QUIC Initial Rule configuration by its index in the specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(QuicInitialRuleSchema),
  postServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/defaults/{parent_name}/quic_initial_rules/{index}',
      tags: ['QUICInitialRule'],
      summary: 'Add a new QUIC Initial Rule',
      description: 'Adds a new QUIC Initial Rule of the specified type in the specified Defaults.',
      successStatus: 201,
      successDescription: 'QUIC Initial Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'metadata?': type({ '[string]': type({}) }),
        type: type("'reject' | 'accept' | 'send-retry' | 'dgram-drop' | 'do-log'"),
      }),
    )
    .output(QuicInitialRuleSchema),
  putServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/quic_initial_rules/{index}',
      tags: ['QUICInitialRule'],
      summary: 'Replace a QUIC Initial Rule',
      description:
        'Replaces a QUIC Initial Rule configuration by its index in the specified Defaults.',
      successDescription: 'QUIC Initial Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'metadata?': type({ '[string]': type({}) }),
        type: type("'reject' | 'accept' | 'send-retry' | 'dgram-drop' | 'do-log'"),
      }),
    )
    .output(QuicInitialRuleSchema),
  deleteServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/defaults/{parent_name}/quic_initial_rules/{index}',
      tags: ['QUICInitialRule'],
      summary: 'Delete a QUIC Initial Rule',
      description:
        'Deletes a QUIC Initial Rule configuration by its index from the specified Defaults.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationDefaultsParentNameTcpChecks: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/tcp_checks',
      tags: ['TCPCheck'],
      summary: 'Return an array of all TCP Checks',
      description: 'Returns all TCP Checks that are configured in specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(TcpChecksSchema),
  putServicesHaproxyConfigurationDefaultsParentNameTcpChecks: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/tcp_checks',
      tags: ['TCPCheck'],
      summary: 'Replace a TCP Check list',
      description:
        'Replaces a whole list of TCP Checks with the list given in parameter for the specified Defaults.',
      successDescription: 'All TCP Checks replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(TcpChecksSchema),
  getServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/tcp_checks/{index}',
      tags: ['TCPCheck'],
      summary: 'Return one TCP Check',
      description: 'Returns one TCP Check configuration by its index in the specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(TcpCheckSchema),
  postServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/defaults/{parent_name}/tcp_checks/{index}',
      tags: ['TCPCheck'],
      summary: 'Add a new TCP Check',
      description: 'Adds a new TCP Check of the specified type in the specified Defaults.',
      successStatus: 201,
      successDescription: 'TCP Check created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        action: type(
          "'comment' | 'connect' | 'expect' | 'send' | 'send-lf' | 'send-binary' | 'send-binary-lf' | 'set-var' | 'set-var-fmt' | 'unset-var'",
        ),
        'addr?': type('string').and(/^[^\s]+$/),
        'alpn?': type('string').and(/^[^\s]+$/),
        'check_comment?': type('string'),
        'data?': type('string'),
        'default?': type('boolean'),
        'error_status?': type("'L7OKC' | 'L7RSP' | 'L7STS' | 'L6RSP' | 'L4CON'"),
        'exclamation_mark?': type('boolean'),
        'fmt?': type('string'),
        'hex_fmt?': type('string'),
        'hex_string?': type('string'),
        'linger?': type('boolean'),
        'match?': type("'string' | 'rstring' | 'string-lf' | 'binary' | 'rbinary' | 'binary-lf'"),
        'metadata?': type({ '[string]': type({}) }),
        'min_recv?': type('number.integer'),
        'ok_status?': type("'L7OK' | 'L7OKC' | 'L6OK' | 'L4OK'"),
        'on_error?': type('string'),
        'on_success?': type('string'),
        'pattern?': type('string'),
        'port?': type('number.integer >= 1 & number.integer <= 65535 | null'),
        'port_string?': type('string'),
        'proto?': type('string'),
        'send_proxy?': type('boolean'),
        'sni?': type('string'),
        'ssl?': type('boolean'),
        'status-code?': type('string'),
        'tout_status?': type("'L7TOUT' | 'L6TOUT' | 'L4TOUT'"),
        'var_expr?': type('string'),
        'var_fmt?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'via_socks4?': type('boolean'),
      }),
    )
    .output(TcpCheckSchema),
  putServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/tcp_checks/{index}',
      tags: ['TCPCheck'],
      summary: 'Replace a TCP Check',
      description: 'Replaces a TCP Check configuration by its index in the specified Defaults.',
      successDescription: 'TCP Check replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        action: type(
          "'comment' | 'connect' | 'expect' | 'send' | 'send-lf' | 'send-binary' | 'send-binary-lf' | 'set-var' | 'set-var-fmt' | 'unset-var'",
        ),
        'addr?': type('string').and(/^[^\s]+$/),
        'alpn?': type('string').and(/^[^\s]+$/),
        'check_comment?': type('string'),
        'data?': type('string'),
        'default?': type('boolean'),
        'error_status?': type("'L7OKC' | 'L7RSP' | 'L7STS' | 'L6RSP' | 'L4CON'"),
        'exclamation_mark?': type('boolean'),
        'fmt?': type('string'),
        'hex_fmt?': type('string'),
        'hex_string?': type('string'),
        'linger?': type('boolean'),
        'match?': type("'string' | 'rstring' | 'string-lf' | 'binary' | 'rbinary' | 'binary-lf'"),
        'metadata?': type({ '[string]': type({}) }),
        'min_recv?': type('number.integer'),
        'ok_status?': type("'L7OK' | 'L7OKC' | 'L6OK' | 'L4OK'"),
        'on_error?': type('string'),
        'on_success?': type('string'),
        'pattern?': type('string'),
        'port?': type('number.integer >= 1 & number.integer <= 65535 | null'),
        'port_string?': type('string'),
        'proto?': type('string'),
        'send_proxy?': type('boolean'),
        'sni?': type('string'),
        'ssl?': type('boolean'),
        'status-code?': type('string'),
        'tout_status?': type("'L7TOUT' | 'L6TOUT' | 'L4TOUT'"),
        'var_expr?': type('string'),
        'var_fmt?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'via_socks4?': type('boolean'),
      }),
    )
    .output(TcpCheckSchema),
  deleteServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/defaults/{parent_name}/tcp_checks/{index}',
      tags: ['TCPCheck'],
      summary: 'Delete a TCP Check',
      description: 'Deletes a TCP Check configuration by its index from the specified Defaults.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationDefaultsParentNameTcpRequestRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/tcp_request_rules',
      tags: ['TCPRequestRule'],
      summary: 'Return an array of all TCP Request Rules',
      description: 'Returns all TCP Request Rules that are configured in specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(TcpRequestRulesSchema),
  putServicesHaproxyConfigurationDefaultsParentNameTcpRequestRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/tcp_request_rules',
      tags: ['TCPRequestRule'],
      summary: 'Replace a TCP Request Rule list',
      description:
        'Replaces a whole list of TCP Request Rules with the list given in parameter for the specified Defaults.',
      successDescription: 'All TCP Request Rules replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(TcpRequestRulesSchema),
  getServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/tcp_request_rules/{index}',
      tags: ['TCPRequestRule'],
      summary: 'Return one TCP Request Rule',
      description:
        'Returns one TCP Request Rule configuration by its index in the specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(TcpRequestRuleSchema),
  postServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/defaults/{parent_name}/tcp_request_rules/{index}',
      tags: ['TCPRequestRule'],
      summary: 'Add a new TCP Request Rule',
      description: 'Adds a new TCP Request Rule of the specified type in the specified Defaults.',
      successStatus: 201,
      successDescription: 'TCP Request Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'action?': type.enumerated(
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
        ),
        'bandwidth_limit_limit?': type('string'),
        'bandwidth_limit_name?': type('string'),
        'bandwidth_limit_period?': type('string'),
        'capture_len?': type('number.integer'),
        'capture_sample?': type('string').and(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'expr?': type('string'),
        'gpt_value?': type('string'),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'lua_action?': type('string').and(/^[^\s]+$/),
        'lua_params?': type('string'),
        'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'metadata?': type({ '[string]': type({}) }),
        'nice_value?': type('number.integer >= -1024 & number.integer <= 1024'),
        'resolve_protocol?': type("'ipv4' | 'ipv6'"),
        'resolve_resolvers?': type('string'),
        'resolve_var?': type('string'),
        'rst_ttl?': type('number.integer'),
        'sc_idx?': type('string'),
        'sc_inc_id?': type('string'),
        'sc_int?': type('number.integer | null'),
        'server_name?': type('string'),
        'service_name?': type('string'),
        'spoe_engine_name?': type('string'),
        'spoe_group_name?': type('string'),
        'switch_mode_proto?': type('string'),
        'timeout?': type('number.integer | null'),
        'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'track_key?': type('string'),
        'track_stick_counter?': type('number.integer | null'),
        'track_table?': type('string'),
        type: type("'connection' | 'content' | 'inspect-delay' | 'session'"),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
      }),
    )
    .output(TcpRequestRuleSchema),
  putServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/tcp_request_rules/{index}',
      tags: ['TCPRequestRule'],
      summary: 'Replace a TCP Request Rule',
      description:
        'Replaces a TCP Request Rule configuration by its index in the specified Defaults.',
      successDescription: 'TCP Request Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'action?': type.enumerated(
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
        ),
        'bandwidth_limit_limit?': type('string'),
        'bandwidth_limit_name?': type('string'),
        'bandwidth_limit_period?': type('string'),
        'capture_len?': type('number.integer'),
        'capture_sample?': type('string').and(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'expr?': type('string'),
        'gpt_value?': type('string'),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'lua_action?': type('string').and(/^[^\s]+$/),
        'lua_params?': type('string'),
        'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'metadata?': type({ '[string]': type({}) }),
        'nice_value?': type('number.integer >= -1024 & number.integer <= 1024'),
        'resolve_protocol?': type("'ipv4' | 'ipv6'"),
        'resolve_resolvers?': type('string'),
        'resolve_var?': type('string'),
        'rst_ttl?': type('number.integer'),
        'sc_idx?': type('string'),
        'sc_inc_id?': type('string'),
        'sc_int?': type('number.integer | null'),
        'server_name?': type('string'),
        'service_name?': type('string'),
        'spoe_engine_name?': type('string'),
        'spoe_group_name?': type('string'),
        'switch_mode_proto?': type('string'),
        'timeout?': type('number.integer | null'),
        'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'track_key?': type('string'),
        'track_stick_counter?': type('number.integer | null'),
        'track_table?': type('string'),
        type: type("'connection' | 'content' | 'inspect-delay' | 'session'"),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
      }),
    )
    .output(TcpRequestRuleSchema),
  deleteServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/defaults/{parent_name}/tcp_request_rules/{index}',
      tags: ['TCPRequestRule'],
      summary: 'Delete a TCP Request Rule',
      description:
        'Deletes a TCP Request Rule configuration by its index from the specified Defaults.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationDefaultsParentNameTcpResponseRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/tcp_response_rules',
      tags: ['TCPResponseRule'],
      summary: 'Return an array of all TCP Response Rules',
      description: 'Returns all TCP Response Rules that are configured in specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(TcpResponseRulesSchema),
  putServicesHaproxyConfigurationDefaultsParentNameTcpResponseRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/tcp_response_rules',
      tags: ['TCPResponseRule'],
      summary: 'Replace a TCP Response Rule list',
      description:
        'Replaces a whole list of TCP Response Rules with the list given in parameter for the specified Defaults.',
      successDescription: 'All TCP Response Rules replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(TcpResponseRulesSchema),
  getServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/defaults/{parent_name}/tcp_response_rules/{index}',
      tags: ['TCPResponseRule'],
      summary: 'Return one TCP Response Rule',
      description:
        'Returns one TCP Response Rule configuration by its index in the specified Defaults.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(TcpResponseRuleSchema),
  postServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/defaults/{parent_name}/tcp_response_rules/{index}',
      tags: ['TCPResponseRule'],
      summary: 'Add a new TCP Response Rule',
      description: 'Adds a new TCP Response Rule of the specified type in the specified Defaults.',
      successStatus: 201,
      successDescription: 'TCP Response Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'action?': type.enumerated(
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
        ),
        'bandwidth_limit_limit?': type('string'),
        'bandwidth_limit_name?': type('string'),
        'bandwidth_limit_period?': type('string'),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'expr?': type('string'),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'lua_action?': type('string').and(/^[^\s]+$/),
        'lua_params?': type('string'),
        'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'metadata?': type({ '[string]': type({}) }),
        'nice_value?': type('number.integer >= -1024 & number.integer <= 1024'),
        'rst_ttl?': type('number.integer'),
        'sc_expr?': type('string'),
        'sc_id?': type('number.integer'),
        'sc_idx?': type('number.integer'),
        'sc_int?': type('number.integer | null'),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'spoe_group?': type('string').and(/^[^\s]+$/),
        'timeout?': type('number.integer | null'),
        'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        type: type("'content' | 'inspect-delay'"),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
      }),
    )
    .output(TcpResponseRuleSchema),
  putServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/defaults/{parent_name}/tcp_response_rules/{index}',
      tags: ['TCPResponseRule'],
      summary: 'Replace a TCP Response Rule',
      description:
        'Replaces a TCP Response Rule configuration by its index in the specified Defaults.',
      successDescription: 'TCP Response Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'action?': type.enumerated(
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
        ),
        'bandwidth_limit_limit?': type('string'),
        'bandwidth_limit_name?': type('string'),
        'bandwidth_limit_period?': type('string'),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'expr?': type('string'),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'lua_action?': type('string').and(/^[^\s]+$/),
        'lua_params?': type('string'),
        'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'metadata?': type({ '[string]': type({}) }),
        'nice_value?': type('number.integer >= -1024 & number.integer <= 1024'),
        'rst_ttl?': type('number.integer'),
        'sc_expr?': type('string'),
        'sc_id?': type('number.integer'),
        'sc_idx?': type('number.integer'),
        'sc_int?': type('number.integer | null'),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'spoe_group?': type('string').and(/^[^\s]+$/),
        'timeout?': type('number.integer | null'),
        'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        type: type("'content' | 'inspect-delay'"),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
      }),
    )
    .output(TcpResponseRuleSchema),
  deleteServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/defaults/{parent_name}/tcp_response_rules/{index}',
      tags: ['TCPResponseRule'],
      summary: 'Delete a TCP Response Rule',
      description:
        'Deletes a TCP Response Rule configuration by its index from the specified Defaults.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationFcgiApps: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/fcgi_apps',
      tags: ['FCGIApp'],
      summary: 'Return an array of FCGI apps',
      description: 'Returns an array of all configured FCGI applications.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(FcgiAppsSchema),
  postServicesHaproxyConfigurationFcgiApps: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/fcgi_apps',
      tags: ['FCGIApp'],
      summary: 'Add an FCGI app',
      description: 'Adds a new FCGI application to the configuration file.',
      successStatus: 201,
      successDescription: 'FCGI app created',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(FcgiAppSchema),
  getServicesHaproxyConfigurationFcgiAppsName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/fcgi_apps/{name}',
      tags: ['FCGIApp'],
      summary: 'Return a FCGI app',
      description: 'Returns one FCGI application configuration by its name.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(FcgiAppSchema),
  putServicesHaproxyConfigurationFcgiAppsName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/fcgi_apps/{name}',
      tags: ['FCGIApp'],
      summary: 'Replace a FCGI app',
      description: 'Replaces a FCGI application configuration by its name.',
      successDescription: 'FCGI app replaced',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(FcgiAppSchema),
  deleteServicesHaproxyConfigurationFcgiAppsName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/fcgi_apps/{name}',
      tags: ['FCGIApp'],
      summary: 'Delete an FCGI app',
      description: 'Deletes a FCGI application from the configuration by its name.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationFcgiAppsParentNameAcls: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/fcgi_apps/{parent_name}/acls',
      tags: ['ACL'],
      summary: 'Return an array of all ACL lines',
      description: 'Returns all ACL lines that are configured in specified FCGIApp.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'acl_name?': type('string'),
        'transaction_id?': type('string'),
      }),
    )
    .output(AclsSchema),
  putServicesHaproxyConfigurationFcgiAppsParentNameAcls: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/fcgi_apps/{parent_name}/acls',
      tags: ['ACL'],
      summary: 'Replace an ACL list',
      description:
        'Replaces a whole list of ACLs with the list given in parameter for the specified FCGIApp.',
      successDescription: 'All ACL lines replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(AclsSchema),
  getServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/fcgi_apps/{parent_name}/acls/{index}',
      tags: ['ACL'],
      summary: 'Return one ACL line',
      description: 'Returns one ACL line configuration by its index in the specified FCGIApp.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(AclSchema),
  postServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/fcgi_apps/{parent_name}/acls/{index}',
      tags: ['ACL'],
      summary: 'Add a new ACL line',
      description: 'Adds a new ACL line of the specified type in the specified FCGIApp.',
      successStatus: 201,
      successDescription: 'ACL line created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        acl_name: type('string').and(/^[^\s]+$/),
        criterion: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'value?': type('string'),
      }),
    )
    .output(AclSchema),
  putServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/fcgi_apps/{parent_name}/acls/{index}',
      tags: ['ACL'],
      summary: 'Replace a ACL line',
      description: 'Replaces a ACL line configuration by its index in the specified FCGIApp.',
      successDescription: 'ACL line replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        acl_name: type('string').and(/^[^\s]+$/),
        criterion: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'value?': type('string'),
      }),
    )
    .output(AclSchema),
  deleteServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/fcgi_apps/{parent_name}/acls/{index}',
      tags: ['ACL'],
      summary: 'Delete a ACL line',
      description: 'Deletes a ACL line configuration by its index from the specified FCGIApp.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationFrontends: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends',
      tags: ['Frontend'],
      summary: 'Return an array of frontends',
      description: 'Returns an array of all configured frontends.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(FrontendsSchema),
  postServicesHaproxyConfigurationFrontends: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/frontends',
      tags: ['Frontend'],
      summary: 'Add a frontend',
      description: 'Adds a new frontend to the configuration file.',
      successStatus: 201,
      successDescription: 'Frontend created',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(FrontendSchema),
  getServicesHaproxyConfigurationFrontendsName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{name}',
      tags: ['Frontend'],
      summary: 'Return a frontend',
      description: 'Returns one frontend configuration by its name.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(FrontendSchema),
  putServicesHaproxyConfigurationFrontendsName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{name}',
      tags: ['Frontend'],
      summary: 'Replace a frontend',
      description: 'Replaces a frontend configuration by its name.',
      successDescription: 'Frontend replaced',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(FrontendSchema),
  deleteServicesHaproxyConfigurationFrontendsName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/frontends/{name}',
      tags: ['Frontend'],
      summary: 'Delete a frontend',
      description: 'Deletes a frontend from the configuration by its name.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationFrontendsParentNameAcls: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/acls',
      tags: ['ACL'],
      summary: 'Return an array of all ACL lines',
      description: 'Returns all ACL lines that are configured in specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'acl_name?': type('string'),
        'transaction_id?': type('string'),
      }),
    )
    .output(AclsSchema),
  putServicesHaproxyConfigurationFrontendsParentNameAcls: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/acls',
      tags: ['ACL'],
      summary: 'Replace an ACL list',
      description:
        'Replaces a whole list of ACLs with the list given in parameter for the specified Frontend.',
      successDescription: 'All ACL lines replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(AclsSchema),
  getServicesHaproxyConfigurationFrontendsParentNameAclsIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/acls/{index}',
      tags: ['ACL'],
      summary: 'Return one ACL line',
      description: 'Returns one ACL line configuration by its index in the specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(AclSchema),
  postServicesHaproxyConfigurationFrontendsParentNameAclsIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/frontends/{parent_name}/acls/{index}',
      tags: ['ACL'],
      summary: 'Add a new ACL line',
      description: 'Adds a new ACL line of the specified type in the specified Frontend.',
      successStatus: 201,
      successDescription: 'ACL line created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        acl_name: type('string').and(/^[^\s]+$/),
        criterion: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'value?': type('string'),
      }),
    )
    .output(AclSchema),
  putServicesHaproxyConfigurationFrontendsParentNameAclsIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/acls/{index}',
      tags: ['ACL'],
      summary: 'Replace a ACL line',
      description: 'Replaces a ACL line configuration by its index in the specified Frontend.',
      successDescription: 'ACL line replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        acl_name: type('string').and(/^[^\s]+$/),
        criterion: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'value?': type('string'),
      }),
    )
    .output(AclSchema),
  deleteServicesHaproxyConfigurationFrontendsParentNameAclsIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/frontends/{parent_name}/acls/{index}',
      tags: ['ACL'],
      summary: 'Delete a ACL line',
      description: 'Deletes a ACL line configuration by its index from the specified Frontend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/backend_switching_rules',
      tags: ['BackendSwitchingRule'],
      summary: 'Return an array of all Backend Switching Rules',
      description: 'Returns all Backend Switching Rules that are configured in specified frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(BackendSwitchingRulesSchema),
  putServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/backend_switching_rules',
      tags: ['BackendSwitchingRule'],
      summary: 'Replace a Backend Switching Rule list',
      description:
        'Replaces a whole list of Backend Switching Rules with the list given in parameter for the specified frontend.',
      successDescription: 'All Backend Switching Rules replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(BackendSwitchingRulesSchema),
  getServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/backend_switching_rules/{index}',
      tags: ['BackendSwitchingRule'],
      summary: 'Return one Backend Switching Rule',
      description:
        'Returns one Backend Switching Rule configuration by its index in the specified frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(BackendSwitchingRuleSchema),
  postServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/frontends/{parent_name}/backend_switching_rules/{index}',
      tags: ['BackendSwitchingRule'],
      summary: 'Add a new Backend Switching Rule',
      description: 'Adds a new Backend Switching Rule in the specified frontend.',
      successStatus: 201,
      successDescription: 'Backend Switching Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'metadata?': type({ '[string]': type({}) }),
        name: type('string').and(/^[^\s]+$/),
      }),
    )
    .output(BackendSwitchingRuleSchema),
  putServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/backend_switching_rules/{index}',
      tags: ['BackendSwitchingRule'],
      summary: 'Replace a Backend Switching Rule',
      description:
        'Replaces a Backend Switching Rule configuration by its index in the specified frontend.',
      successDescription: 'Backend Switching Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'metadata?': type({ '[string]': type({}) }),
        name: type('string').and(/^[^\s]+$/),
      }),
    )
    .output(BackendSwitchingRuleSchema),
  deleteServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/frontends/{parent_name}/backend_switching_rules/{index}',
      tags: ['BackendSwitchingRule'],
      summary: 'Delete a Backend Switching Rule',
      description:
        'Deletes a Backend Switching Rule configuration by its index from the specified frontend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationFrontendsParentNameBinds: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/binds',
      tags: ['Bind'],
      summary: 'Return an array of binds',
      description: 'Returns all binds that are configured in specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(BindsSchema),
  postServicesHaproxyConfigurationFrontendsParentNameBinds: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/frontends/{parent_name}/binds',
      tags: ['Bind'],
      summary: 'Add a new bind',
      description: 'Adds a new bind in the specified Frontend.',
      successStatus: 201,
      successDescription: 'Bind created',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(BindSchema),
  getServicesHaproxyConfigurationFrontendsParentNameBindsName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/binds/{name}',
      tags: ['Bind'],
      summary: 'Return one bind',
      description: 'Returns one bind configuration by its name in the specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(BindSchema),
  putServicesHaproxyConfigurationFrontendsParentNameBindsName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/binds/{name}',
      tags: ['Bind'],
      summary: 'Replace a bind',
      description: 'Replaces a bind configuration by its name in the specified Frontend.',
      successDescription: 'Bind replaced',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(BindSchema),
  deleteServicesHaproxyConfigurationFrontendsParentNameBindsName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/frontends/{parent_name}/binds/{name}',
      tags: ['Bind'],
      summary: 'Delete a bind',
      description: 'Deletes a bind configuration by its name from the specified Frontend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationFrontendsParentNameCaptures: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/captures',
      tags: ['DeclareCapture'],
      summary: 'Return an array of all Declare Captures',
      description: 'Returns all Declare Captures that are configured in specified frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(CapturesSchema),
  putServicesHaproxyConfigurationFrontendsParentNameCaptures: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/captures',
      tags: ['DeclareCapture'],
      summary: 'Replace a Declare Capture list',
      description:
        'Replaces a whole list of Declare Captures with the list given in parameter for the specified frontend.',
      successDescription: 'All Declare Captures replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(CapturesSchema),
  getServicesHaproxyConfigurationFrontendsParentNameCapturesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/captures/{index}',
      tags: ['DeclareCapture'],
      summary: 'Return one Declare Capture',
      description:
        'Returns one Declare Capture configuration by its index in the specified frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(CaptureSchema),
  postServicesHaproxyConfigurationFrontendsParentNameCapturesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/frontends/{parent_name}/captures/{index}',
      tags: ['DeclareCapture'],
      summary: 'Add a new Declare Capture',
      description: 'Adds a new Declare Capture in the specified frontend.',
      successStatus: 201,
      successDescription: 'Declare Capture created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        length: type('number.integer'),
        'metadata?': type({ '[string]': type({}) }),
        type: type("'request' | 'response'"),
      }),
    )
    .output(CaptureSchema),
  putServicesHaproxyConfigurationFrontendsParentNameCapturesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/captures/{index}',
      tags: ['DeclareCapture'],
      summary: 'Replace a Declare Capture',
      description:
        'Replaces a Declare Capture configuration by its index in the specified frontend.',
      successDescription: 'Declare Capture replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        length: type('number.integer'),
        'metadata?': type({ '[string]': type({}) }),
        type: type("'request' | 'response'"),
      }),
    )
    .output(CaptureSchema),
  deleteServicesHaproxyConfigurationFrontendsParentNameCapturesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/frontends/{parent_name}/captures/{index}',
      tags: ['DeclareCapture'],
      summary: 'Delete a Declare Capture',
      description:
        'Deletes a Declare Capture configuration by its index from the specified frontend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationFrontendsParentNameFilterConfigs: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filter_configs',
      tags: ['FilterConfig'],
      summary: 'Return an array of all Filter Configs',
      description: 'Returns all Filter Configs that are configured in specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(FilterConfigsSchema),
  putServicesHaproxyConfigurationFrontendsParentNameFilterConfigs: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filter_configs',
      tags: ['FilterConfig'],
      summary: 'Replace a Filter Config list',
      description: 'Replaces a whole list of Filter Configs with the list given in parameter',
      successDescription: 'All Filter Config lines replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(FilterConfigsSchema),
  getServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filter_configs/{index}',
      tags: ['FilterConfig'],
      summary: 'Return one Filter Config',
      description:
        "Returns one Filter Config configuration by it's index in the specified Frontend.",
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(FilterConfigSchema),
  postServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filter_configs/{index}',
      tags: ['FilterConfig'],
      summary: 'Add a new Filter Config',
      description: 'Adds a new Filter Config of the specified class in the specified Frontend.',
      successStatus: 201,
      successDescription: 'Filter Config created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        class: type(
          "'trace' | 'http-comp-req' | 'http-comp-res' | 'decomp-req' | 'decomp-res' | 'spoe' | 'cache-store' | 'fcgi' | 'bwlim-in' | 'bwlim-out' | 'lua'",
        ),
        'default_limit?': type('number.integer').describe(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'default_period?': type('number.integer').describe(
          'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
        ),
        'enabled?': type('boolean'),
        'id?': type('string')
          .and(/^[A-Za-z0-9._-]+$/)
          .describe(
            'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
          ),
        'key?': type('string').describe(
          'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
        ),
        'limit?': type('number.integer').describe(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'lua_args?': type('string[]').describe(
          'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
        ),
        'metadata?': type({ '[string]': type({}) }),
        'min_size?': type('number.integer').describe(
          'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'spoe_config?': type('string').and(/^[^\s]+$/),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'table?': type('string').describe(
          'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
        ),
        'trace_hexdump?': type('boolean'),
        'trace_max_fwd?': type('number.integer | null'),
        'trace_quiet?': type('boolean'),
        'trace_rnd_forwarding?': type('boolean'),
        'trace_rnd_parsing?': type('boolean'),
      }),
    )
    .output(FilterConfigSchema),
  putServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filter_configs/{index}',
      tags: ['FilterConfig'],
      summary: 'Replace a Filter Config',
      description:
        "Replaces a Filter Config configuration by it's index in the specified Frontend.",
      successDescription: 'Filter Config replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        class: type(
          "'trace' | 'http-comp-req' | 'http-comp-res' | 'decomp-req' | 'decomp-res' | 'spoe' | 'cache-store' | 'fcgi' | 'bwlim-in' | 'bwlim-out' | 'lua'",
        ),
        'default_limit?': type('number.integer').describe(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'default_period?': type('number.integer').describe(
          'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
        ),
        'enabled?': type('boolean'),
        'id?': type('string')
          .and(/^[A-Za-z0-9._-]+$/)
          .describe(
            'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
          ),
        'key?': type('string').describe(
          'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
        ),
        'limit?': type('number.integer').describe(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'lua_args?': type('string[]').describe(
          'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
        ),
        'metadata?': type({ '[string]': type({}) }),
        'min_size?': type('number.integer').describe(
          'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'spoe_config?': type('string').and(/^[^\s]+$/),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'table?': type('string').describe(
          'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
        ),
        'trace_hexdump?': type('boolean'),
        'trace_max_fwd?': type('number.integer | null'),
        'trace_quiet?': type('boolean'),
        'trace_rnd_forwarding?': type('boolean'),
        'trace_rnd_parsing?': type('boolean'),
      }),
    )
    .output(FilterConfigSchema),
  deleteServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filter_configs/{index}',
      tags: ['FilterConfig'],
      summary: 'Delete a Filter Config',
      description:
        "Deletes a Filter Config configuration by it's index from the specified Frontend.",
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationFrontendsParentNameFilterRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filter_rules',
      tags: ['FilterRule'],
      summary: 'Return an array of all Filter Rules',
      description: 'Returns all Filter Rules that are configured in specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(FilterRulesSchema),
  putServicesHaproxyConfigurationFrontendsParentNameFilterRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filter_rules',
      tags: ['FilterRule'],
      summary: 'Replace a Filter Rule list',
      description: 'Replaces a whole list of Filter Rules with the list given in parameter',
      successDescription: 'All Filter Rule lines replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(FilterRulesSchema),
  getServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filter_rules/{index}',
      tags: ['FilterRule'],
      summary: 'Return one Filter Rule',
      description: "Returns one Filter Rule configuration by it's index in the specified Frontend.",
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(FilterRuleSchema),
  postServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filter_rules/{index}',
      tags: ['FilterRule'],
      summary: 'Add a new Filter Rule',
      description: 'Adds a new Filter Rule in the specified Frontend.',
      successStatus: 201,
      successDescription: 'Filter Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        filters: type(type(FilterSelectorSchema).array()).and(type('unknown[] >= 1')),
        'metadata?': type({ '[string]': type({}) }),
        type: type("'enable' | 'disable'"),
      }),
    )
    .output(FilterRuleSchema),
  putServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filter_rules/{index}',
      tags: ['FilterRule'],
      summary: 'Replace a Filter Rule',
      description: "Replaces a Filter Rule configuration by it's index in the specified Frontend.",
      successDescription: 'Filter Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        filters: type(type(FilterSelectorSchema).array()).and(type('unknown[] >= 1')),
        'metadata?': type({ '[string]': type({}) }),
        type: type("'enable' | 'disable'"),
      }),
    )
    .output(FilterRuleSchema),
  deleteServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filter_rules/{index}',
      tags: ['FilterRule'],
      summary: 'Delete a Filter Rule',
      description: "Deletes a Filter Rule configuration by it's index from the specified Frontend.",
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationFrontendsParentNameFilterSequences: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filter_sequences',
      tags: ['FilterSequence'],
      summary: 'Return an array of all Filter Sequences',
      description: 'Returns all Filter Sequences that are configured in specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(FilterSequencesSchema),
  putServicesHaproxyConfigurationFrontendsParentNameFilterSequences: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filter_sequences',
      tags: ['FilterSequence'],
      summary: 'Replace a Filter Sequence list',
      description: 'Replaces a whole list of Filter Sequences with the list given in parameter',
      successDescription: 'All Filter Sequence lines replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(FilterSequencesSchema),
  getServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filter_sequences/{index}',
      tags: ['FilterSequence'],
      summary: 'Return one Filter Sequence',
      description:
        "Returns one Filter Sequence configuration by it's index in the specified Frontend.",
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(FilterSequenceSchema),
  postServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filter_sequences/{index}',
      tags: ['FilterSequence'],
      summary: 'Add a new Filter Sequence',
      description: 'Adds a new Filter Sequence in the specified Frontend.',
      successStatus: 201,
      successDescription: 'Filter Sequence created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metadata?': type({ '[string]': type({}) }),
        rules: type(type(FilterSequenceRuleSchema).array()).and(type('unknown[] >= 1')),
        side: type("'global' | 'request' | 'response'"),
      }),
    )
    .output(FilterSequenceSchema),
  putServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filter_sequences/{index}',
      tags: ['FilterSequence'],
      summary: 'Replace a Filter Sequence',
      description:
        "Replaces a Filter Sequence configuration by it's index in the specified Frontend.",
      successDescription: 'Filter Sequence replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metadata?': type({ '[string]': type({}) }),
        rules: type(type(FilterSequenceRuleSchema).array()).and(type('unknown[] >= 1')),
        side: type("'global' | 'request' | 'response'"),
      }),
    )
    .output(FilterSequenceSchema),
  deleteServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filter_sequences/{index}',
      tags: ['FilterSequence'],
      summary: 'Delete a Filter Sequence',
      description:
        "Deletes a Filter Sequence configuration by it's index from the specified Frontend.",
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationFrontendsParentNameFilters: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filters',
      tags: ['Filter'],
      summary: 'Return an array of all Filters',
      description: 'Returns all Filters that are configured in specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(FiltersSchema),
  putServicesHaproxyConfigurationFrontendsParentNameFilters: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filters',
      tags: ['Filter'],
      summary: 'Replace a Filter list',
      description:
        'Replaces a whole list of Filters with the list given in parameter for the specified Frontend.',
      successDescription: 'All Filters replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(FiltersSchema),
  getServicesHaproxyConfigurationFrontendsParentNameFiltersIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filters/{index}',
      tags: ['Filter'],
      summary: 'Return one Filter',
      description: 'Returns one Filter configuration by its index in the specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(FilterSchema),
  postServicesHaproxyConfigurationFrontendsParentNameFiltersIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filters/{index}',
      tags: ['Filter'],
      summary: 'Add a new Filter',
      description: 'Adds a new Filter of the specified type in the specified Frontend.',
      successStatus: 201,
      successDescription: 'Filter created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'app_name?': type('string')
          .and(/^[^\s]+$/)
          .describe('Name of the fcgi-app section this filter will use.'),
        'bandwidth_limit_name?': type('string')
          .and(/^[^\s]+$/)
          .describe(
            "Filter name that will be used by 'set-bandwidth-limit' actions to reference a specific bandwidth limitation filter",
          ),
        'cache_name?': type('string').and(/^[^\s]+$/),
        'default_limit?': type('number.integer').describe(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'default_period?': type('number.integer').describe(
          'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
        ),
        'key?': type('string').describe(
          'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
        ),
        'limit?': type('number.integer').describe(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'lua_args?': type('string[]').describe(
          'Optional arguments passed to the Lua filter constructor.',
        ),
        'lua_name?': type('string')
          .and(/^[^\s]+$/)
          .describe(
            "Name of the Lua filter as registered by core.register_filter(), used in the 'filter lua.<name>' directive.",
          ),
        'metadata?': type({ '[string]': type({}) }),
        'min_size?': type('number.integer').describe(
          'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'spoe_config?': type('string').and(/^[^\s]+$/),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'table?': type('string').describe(
          'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
        ),
        'trace_hexdump?': type('boolean'),
        'trace_max_fwd?': type('number.integer | null'),
        'trace_name?': type('string').and(/^[^\s]+$/),
        'trace_quiet?': type('boolean'),
        'trace_rnd_forwarding?': type('boolean'),
        'trace_rnd_parsing?': type('boolean'),
        type: type(
          "'bwlim-in' | 'bwlim-out' | 'cache' | 'compression' | 'comp-req' | 'comp-res' | 'fcgi-app' | 'spoe' | 'trace' | 'lua'",
        ),
      }),
    )
    .output(FilterSchema),
  putServicesHaproxyConfigurationFrontendsParentNameFiltersIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filters/{index}',
      tags: ['Filter'],
      summary: 'Replace a Filter',
      description: 'Replaces a Filter configuration by its index in the specified Frontend.',
      successDescription: 'Filter replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'app_name?': type('string')
          .and(/^[^\s]+$/)
          .describe('Name of the fcgi-app section this filter will use.'),
        'bandwidth_limit_name?': type('string')
          .and(/^[^\s]+$/)
          .describe(
            "Filter name that will be used by 'set-bandwidth-limit' actions to reference a specific bandwidth limitation filter",
          ),
        'cache_name?': type('string').and(/^[^\s]+$/),
        'default_limit?': type('number.integer').describe(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'default_period?': type('number.integer').describe(
          'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
        ),
        'key?': type('string').describe(
          'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
        ),
        'limit?': type('number.integer').describe(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'lua_args?': type('string[]').describe(
          'Optional arguments passed to the Lua filter constructor.',
        ),
        'lua_name?': type('string')
          .and(/^[^\s]+$/)
          .describe(
            "Name of the Lua filter as registered by core.register_filter(), used in the 'filter lua.<name>' directive.",
          ),
        'metadata?': type({ '[string]': type({}) }),
        'min_size?': type('number.integer').describe(
          'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
        'spoe_config?': type('string').and(/^[^\s]+$/),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'table?': type('string').describe(
          'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
        ),
        'trace_hexdump?': type('boolean'),
        'trace_max_fwd?': type('number.integer | null'),
        'trace_name?': type('string').and(/^[^\s]+$/),
        'trace_quiet?': type('boolean'),
        'trace_rnd_forwarding?': type('boolean'),
        'trace_rnd_parsing?': type('boolean'),
        type: type(
          "'bwlim-in' | 'bwlim-out' | 'cache' | 'compression' | 'comp-req' | 'comp-res' | 'fcgi-app' | 'spoe' | 'trace' | 'lua'",
        ),
      }),
    )
    .output(FilterSchema),
  deleteServicesHaproxyConfigurationFrontendsParentNameFiltersIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/frontends/{parent_name}/filters/{index}',
      tags: ['Filter'],
      summary: 'Delete a Filter',
      description: 'Deletes a Filter configuration by its index from the specified Frontend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationFrontendsParentNameForceBeSwitches: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/force_be_switches',
      tags: ['ForceBeSwitch'],
      summary: 'Return an array of force-be-switch rules',
      description: 'Returns all force-be-switch rules configured on the specified frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(ForceBeSwitchesSchema),
  postServicesHaproxyConfigurationFrontendsParentNameForceBeSwitches: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/frontends/{parent_name}/force_be_switches',
      tags: ['ForceBeSwitch'],
      summary: 'Add a new force-be-switch rule',
      description: 'Adds a new force-be-switch rule on the specified frontend.',
      successStatus: 201,
      successDescription: 'ForceBeSwitch created',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        cond: type("'if' | 'unless'"),
        cond_test: type('string'),
        'metadata?': type({ '[string]': type({}) }),
      }),
    )
    .output(ForceBeSwitchSchema),
  getServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/force_be_switches/{index}',
      tags: ['ForceBeSwitch'],
      summary: 'Return one force-be-switch rule',
      description: 'Returns a single force-be-switch rule by its index on the specified frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(ForceBeSwitchSchema),
  putServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/force_be_switches/{index}',
      tags: ['ForceBeSwitch'],
      summary: 'Replace a force-be-switch rule',
      description: 'Replaces a force-be-switch rule by its index on the specified frontend.',
      successDescription: 'ForceBeSwitch replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        cond: type("'if' | 'unless'"),
        cond_test: type('string'),
        'metadata?': type({ '[string]': type({}) }),
      }),
    )
    .output(ForceBeSwitchSchema),
  deleteServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/frontends/{parent_name}/force_be_switches/{index}',
      tags: ['ForceBeSwitch'],
      summary: 'Delete a force-be-switch rule',
      description: 'Deletes a force-be-switch rule by its index on the specified frontend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_after_response_rules',
      tags: ['HTTPAfterResponseRule'],
      summary: 'Return an array of all HTTP After Response Rules',
      description:
        'Returns all HTTP After Response Rules that are configured in specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpAfterResponseRulesSchema),
  putServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_after_response_rules',
      tags: ['HTTPAfterResponseRule'],
      summary: 'Replace an HTTP After Response Rule list',
      description:
        'Replaces a whole list of HTTP After Response Rules with the list given in parameter for the specified Frontend.',
      successDescription: 'All HTTP After Response Rules replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(HttpAfterResponseRulesSchema),
  getServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_after_response_rules/{index}',
      tags: ['HTTPAfterResponseRule'],
      summary: 'Return one HTTP After Response Rule',
      description:
        'Returns one HTTP After Response Rule configuration by its index in the specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpAfterResponseRuleSchema),
  postServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_after_response_rules/{index}',
      tags: ['HTTPAfterResponseRule'],
      summary: 'Add a new HTTP After Response Rule',
      description:
        'Adds a new HTTP After Response Rule of the specified type in the specified Frontend.',
      successStatus: 201,
      successDescription: 'HTTP After Response Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acl_file?': type('string').and(/^[^\s]+$/),
        'acl_keyfmt?': type('string').and(/^[^\s]+$/),
        'capture_id?': type('number.integer | null'),
        'capture_len?': type('number.integer'),
        'capture_sample?': type('string').and(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'hdr_expr?': type('string'),
        'hdr_format?': type('string'),
        'hdr_match?': type('string'),
        'hdr_method?': type('string'),
        'hdr_name?': type('string'),
        'hdr_prefix?': type('string'),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'map_file?': type('string').and(/^[^\s]+$/),
        'map_keyfmt?': type('string').and(/^[^\s]+$/),
        'map_valuefmt?': type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'sc_expr?': type('string'),
        'sc_id?': type('number.integer'),
        'sc_idx?': type('number.integer'),
        'sc_int?': type('number.integer | null'),
        'status?': type('number.integer >= 100 & number.integer <= 999'),
        'status_reason?': type('string'),
        'strict_mode?': type("'on' | 'off'"),
        type: type.enumerated(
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
        ),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
      }),
    )
    .output(HttpAfterResponseRuleSchema),
  putServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_after_response_rules/{index}',
      tags: ['HTTPAfterResponseRule'],
      summary: 'Replace a HTTP After Response Rule',
      description:
        'Replaces a HTTP After Response Rule configuration by its index in the specified Frontend.',
      successDescription: 'HTTP After Response Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acl_file?': type('string').and(/^[^\s]+$/),
        'acl_keyfmt?': type('string').and(/^[^\s]+$/),
        'capture_id?': type('number.integer | null'),
        'capture_len?': type('number.integer'),
        'capture_sample?': type('string').and(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'hdr_expr?': type('string'),
        'hdr_format?': type('string'),
        'hdr_match?': type('string'),
        'hdr_method?': type('string'),
        'hdr_name?': type('string'),
        'hdr_prefix?': type('string'),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'map_file?': type('string').and(/^[^\s]+$/),
        'map_keyfmt?': type('string').and(/^[^\s]+$/),
        'map_valuefmt?': type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'sc_expr?': type('string'),
        'sc_id?': type('number.integer'),
        'sc_idx?': type('number.integer'),
        'sc_int?': type('number.integer | null'),
        'status?': type('number.integer >= 100 & number.integer <= 999'),
        'status_reason?': type('string'),
        'strict_mode?': type("'on' | 'off'"),
        type: type.enumerated(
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
        ),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
      }),
    )
    .output(HttpAfterResponseRuleSchema),
  deleteServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_after_response_rules/{index}',
      tags: ['HTTPAfterResponseRule'],
      summary: 'Delete a HTTP After Response Rule',
      description:
        'Deletes a HTTP After Response Rule configuration by its index from the specified Frontend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationFrontendsParentNameHttpErrorRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_error_rules',
      tags: ['HTTPErrorRule'],
      summary: 'Return an array of all HTTP Error Rules',
      description: 'Returns all HTTP Error Rules that are configured in specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpErrorRulesSchema),
  putServicesHaproxyConfigurationFrontendsParentNameHttpErrorRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_error_rules',
      tags: ['HTTPErrorRule'],
      summary: 'Replace an HTTP Error Rule list',
      description:
        'Replaces a whole list of HTTP Error Rules with the list given in parameter for the specified Frontend.',
      successDescription: 'All HTTP Error Rules replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(HttpErrorRulesSchema),
  getServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_error_rules/{index}',
      tags: ['HTTPErrorRule'],
      summary: 'Return one HTTP Error Rule',
      description:
        'Returns one HTTP Error Rule configuration by its index in the specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpErrorRuleSchema),
  postServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_error_rules/{index}',
      tags: ['HTTPErrorRule'],
      summary: 'Add a new HTTP Error Rule',
      description: 'Adds a new HTTP Error Rule of the specified type in the specified Frontend.',
      successStatus: 201,
      successDescription: 'HTTP Error Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metadata?': type({ '[string]': type({}) }),
        'return_content?': type('string'),
        'return_content_format?': type(
          "'default-errorfiles' | 'errorfile' | 'errorfiles' | 'file' | 'lf-file' | 'string' | 'lf-string'",
        ),
        'return_content_type?': type('string | null'),
        'return_hdrs?': type(ReturnHeaderSchema).array(),
        status: type.enumerated(
          200,
          400,
          401,
          403,
          404,
          405,
          407,
          408,
          410,
          413,
          425,
          429,
          500,
          501,
          502,
          503,
          504,
        ),
        type: type("'status'"),
      }),
    )
    .output(HttpErrorRuleSchema),
  putServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_error_rules/{index}',
      tags: ['HTTPErrorRule'],
      summary: 'Replace a HTTP Error Rule',
      description:
        'Replaces a HTTP Error Rule configuration by its index in the specified Frontend.',
      successDescription: 'HTTP Error Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metadata?': type({ '[string]': type({}) }),
        'return_content?': type('string'),
        'return_content_format?': type(
          "'default-errorfiles' | 'errorfile' | 'errorfiles' | 'file' | 'lf-file' | 'string' | 'lf-string'",
        ),
        'return_content_type?': type('string | null'),
        'return_hdrs?': type(ReturnHeaderSchema).array(),
        status: type.enumerated(
          200,
          400,
          401,
          403,
          404,
          405,
          407,
          408,
          410,
          413,
          425,
          429,
          500,
          501,
          502,
          503,
          504,
        ),
        type: type("'status'"),
      }),
    )
    .output(HttpErrorRuleSchema),
  deleteServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_error_rules/{index}',
      tags: ['HTTPErrorRule'],
      summary: 'Delete a HTTP Error Rule',
      description:
        'Deletes a HTTP Error Rule configuration by its index from the specified Frontend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationFrontendsParentNameHttpRequestRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_request_rules',
      tags: ['HTTPRequestRule'],
      summary: 'Return an array of all HTTP Request Rules',
      description: 'Returns all HTTP Request Rules that are configured in specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpRequestRulesSchema),
  putServicesHaproxyConfigurationFrontendsParentNameHttpRequestRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_request_rules',
      tags: ['HTTPRequestRule'],
      summary: 'Replace an HTTP Request Rule list',
      description:
        'Replaces a whole list of HTTP Request Rules with the list given in parameter for the specified Frontend.',
      successDescription: 'All HTTP Request Rules replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(HttpRequestRulesSchema),
  getServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_request_rules/{index}',
      tags: ['HTTPRequestRule'],
      summary: 'Return one HTTP Request Rule',
      description:
        'Returns one HTTP Request Rule configuration by its index in the specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpRequestRuleSchema),
  postServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_request_rules/{index}',
      tags: ['HTTPRequestRule'],
      summary: 'Add a new HTTP Request Rule',
      description: 'Adds a new HTTP Request Rule of the specified type in the specified Frontend.',
      successStatus: 201,
      successDescription: 'HTTP Request Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acl_file?': type('string').and(/^[^\s]+$/),
        'acl_keyfmt?': type('string').and(/^[^\s]+$/),
        'auth_realm?': type('string').and(/^[^\s]+$/),
        'bandwidth_limit_limit?': type('string'),
        'bandwidth_limit_name?': type('string'),
        'bandwidth_limit_period?': type('string'),
        'cache_name?': type('string').and(/^[^\s]+$/),
        'capture_id?': type('number.integer | null'),
        'capture_len?': type('number.integer'),
        'capture_sample?': type('string').and(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'deny_status?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'expr?': type('string'),
        'hdr_expr?': type('string'),
        'hdr_format?': type('string'),
        'hdr_match?': type('string'),
        'hdr_method?': type('string'),
        'hdr_name?': type('string'),
        'hdr_prefix?': type('string'),
        'hint_format?': type('string').and(/^[^\s]+$/),
        'hint_name?': type('string').and(/^[^\s]+$/),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'lua_action?': type('string').and(/^[^\s]+$/),
        'lua_params?': type('string'),
        'map_file?': type('string').and(/^[^\s]+$/),
        'map_keyfmt?': type('string').and(/^[^\s]+$/),
        'map_valuefmt?': type('string').and(/^[^\s]+$/),
        'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'metadata?': type({ '[string]': type({}) }),
        'method_fmt?': type('string').and(/^[^\s]+$/),
        'nice_value?': type('number.integer >= -1024 & number.integer <= 1024'),
        'no_early_hints?': type('boolean'),
        'normalizer?': type(
          "'fragment-encode' | 'fragment-strip' | 'path-merge-slashes' | 'path-strip-dot' | 'path-strip-dotdot' | 'percent-decode-unreserved' | 'percent-to-uppercase' | 'query-sort-by-name'",
        ),
        'normalizer_full?': type('boolean'),
        'normalizer_strict?': type('boolean'),
        'path_fmt?': type('string').and(/^[^\s]+$/),
        'path_match?': type('string').and(/^[^\s]+$/),
        'protocol?': type("'ipv4' | 'ipv6'"),
        'query-fmt?': type('string'),
        'redir_code?': type('301 | 302 | 303 | 307 | 308 | null'),
        'redir_option?': type('string'),
        'redir_type?': type("'location' | 'prefix' | 'scheme'"),
        'redir_value?': type('string').and(/^[^\s]+$/),
        'resolvers?': type('string'),
        'return_content?': type('string'),
        'return_content_format?': type(
          "'default-errorfiles' | 'errorfile' | 'errorfiles' | 'file' | 'lf-file' | 'string' | 'lf-string'",
        ),
        'return_content_type?': type('string | null'),
        'return_hdrs?': type(ReturnHeaderSchema).array(),
        'return_status_code?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'rst_ttl?': type('number.integer'),
        'sc_expr?': type('string'),
        'sc_id?': type('number.integer'),
        'sc_idx?': type('number.integer'),
        'sc_int?': type('number.integer | null'),
        'service_name?': type('string'),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'spoe_group?': type('string').and(/^[^\s]+$/),
        'strict_mode?': type("'on' | 'off'"),
        'timeout?': type('string'),
        'timeout_type?': type("'client' | 'connect' | 'queue' | 'server' | 'tarpit' | 'tunnel'"),
        'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'track_sc_key?': type('string').and(/^[^\s]+$/),
        'track_sc_stick_counter?': type('number.integer | null'),
        'track_sc_table?': type('string').and(/^[^\s]+$/),
        type: type.enumerated(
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
        ),
        'uri-fmt?': type('string'),
        'uri-match?': type('string'),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'wait_at_least?': type('number.integer | null'),
        'wait_time?': type('number.integer >= 0 | null'),
      }),
    )
    .output(HttpRequestRuleSchema),
  putServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_request_rules/{index}',
      tags: ['HTTPRequestRule'],
      summary: 'Replace a HTTP Request Rule',
      description:
        'Replaces a HTTP Request Rule configuration by its index in the specified Frontend.',
      successDescription: 'HTTP Request Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acl_file?': type('string').and(/^[^\s]+$/),
        'acl_keyfmt?': type('string').and(/^[^\s]+$/),
        'auth_realm?': type('string').and(/^[^\s]+$/),
        'bandwidth_limit_limit?': type('string'),
        'bandwidth_limit_name?': type('string'),
        'bandwidth_limit_period?': type('string'),
        'cache_name?': type('string').and(/^[^\s]+$/),
        'capture_id?': type('number.integer | null'),
        'capture_len?': type('number.integer'),
        'capture_sample?': type('string').and(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'deny_status?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'expr?': type('string'),
        'hdr_expr?': type('string'),
        'hdr_format?': type('string'),
        'hdr_match?': type('string'),
        'hdr_method?': type('string'),
        'hdr_name?': type('string'),
        'hdr_prefix?': type('string'),
        'hint_format?': type('string').and(/^[^\s]+$/),
        'hint_name?': type('string').and(/^[^\s]+$/),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'lua_action?': type('string').and(/^[^\s]+$/),
        'lua_params?': type('string'),
        'map_file?': type('string').and(/^[^\s]+$/),
        'map_keyfmt?': type('string').and(/^[^\s]+$/),
        'map_valuefmt?': type('string').and(/^[^\s]+$/),
        'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'metadata?': type({ '[string]': type({}) }),
        'method_fmt?': type('string').and(/^[^\s]+$/),
        'nice_value?': type('number.integer >= -1024 & number.integer <= 1024'),
        'no_early_hints?': type('boolean'),
        'normalizer?': type(
          "'fragment-encode' | 'fragment-strip' | 'path-merge-slashes' | 'path-strip-dot' | 'path-strip-dotdot' | 'percent-decode-unreserved' | 'percent-to-uppercase' | 'query-sort-by-name'",
        ),
        'normalizer_full?': type('boolean'),
        'normalizer_strict?': type('boolean'),
        'path_fmt?': type('string').and(/^[^\s]+$/),
        'path_match?': type('string').and(/^[^\s]+$/),
        'protocol?': type("'ipv4' | 'ipv6'"),
        'query-fmt?': type('string'),
        'redir_code?': type('301 | 302 | 303 | 307 | 308 | null'),
        'redir_option?': type('string'),
        'redir_type?': type("'location' | 'prefix' | 'scheme'"),
        'redir_value?': type('string').and(/^[^\s]+$/),
        'resolvers?': type('string'),
        'return_content?': type('string'),
        'return_content_format?': type(
          "'default-errorfiles' | 'errorfile' | 'errorfiles' | 'file' | 'lf-file' | 'string' | 'lf-string'",
        ),
        'return_content_type?': type('string | null'),
        'return_hdrs?': type(ReturnHeaderSchema).array(),
        'return_status_code?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'rst_ttl?': type('number.integer'),
        'sc_expr?': type('string'),
        'sc_id?': type('number.integer'),
        'sc_idx?': type('number.integer'),
        'sc_int?': type('number.integer | null'),
        'service_name?': type('string'),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'spoe_group?': type('string').and(/^[^\s]+$/),
        'strict_mode?': type("'on' | 'off'"),
        'timeout?': type('string'),
        'timeout_type?': type("'client' | 'connect' | 'queue' | 'server' | 'tarpit' | 'tunnel'"),
        'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'track_sc_key?': type('string').and(/^[^\s]+$/),
        'track_sc_stick_counter?': type('number.integer | null'),
        'track_sc_table?': type('string').and(/^[^\s]+$/),
        type: type.enumerated(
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
        ),
        'uri-fmt?': type('string'),
        'uri-match?': type('string'),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'wait_at_least?': type('number.integer | null'),
        'wait_time?': type('number.integer >= 0 | null'),
      }),
    )
    .output(HttpRequestRuleSchema),
  deleteServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_request_rules/{index}',
      tags: ['HTTPRequestRule'],
      summary: 'Delete a HTTP Request Rule',
      description:
        'Deletes a HTTP Request Rule configuration by its index from the specified Frontend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationFrontendsParentNameHttpResponseRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_response_rules',
      tags: ['HTTPResponseRule'],
      summary: 'Return an array of all HTTP Response Rules',
      description: 'Returns all HTTP Response Rules that are configured in specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpResponseRulesSchema),
  putServicesHaproxyConfigurationFrontendsParentNameHttpResponseRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_response_rules',
      tags: ['HTTPResponseRule'],
      summary: 'Replace an HTTP Response Rule list',
      description:
        'Replaces a whole list of HTTP Response Rules with the list given in parameter for the specified Frontend.',
      successDescription: 'All HTTP Response Rules replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(HttpResponseRulesSchema),
  getServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_response_rules/{index}',
      tags: ['HTTPResponseRule'],
      summary: 'Return one HTTP Response Rule',
      description:
        'Returns one HTTP Response Rule configuration by its index in the specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpResponseRuleSchema),
  postServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_response_rules/{index}',
      tags: ['HTTPResponseRule'],
      summary: 'Add a new HTTP Response Rule',
      description: 'Adds a new HTTP Response Rule of the specified type in the specified Frontend.',
      successStatus: 201,
      successDescription: 'HTTP Response Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acl_file?': type('string').and(/^[^\s]+$/),
        'acl_keyfmt?': type('string').and(/^[^\s]+$/),
        'bandwidth_limit_limit?': type('string'),
        'bandwidth_limit_name?': type('string'),
        'bandwidth_limit_period?': type('string'),
        'cache_name?': type('string').and(/^[^\s]+$/),
        'capture_id?': type('number.integer | null'),
        'capture_sample?': type('string').and(/^[^\s]+$/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'deny_status?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'expr?': type('string'),
        'hdr_expr?': type('string'),
        'hdr_format?': type('string'),
        'hdr_match?': type('string'),
        'hdr_method?': type('string'),
        'hdr_name?': type('string'),
        'hdr_prefix?': type('string'),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'lua_action?': type('string').and(/^[^\s]+$/),
        'lua_params?': type('string'),
        'map_file?': type('string').and(/^[^\s]+$/),
        'map_keyfmt?': type('string').and(/^[^\s]+$/),
        'map_valuefmt?': type('string').and(/^[^\s]+$/),
        'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'metadata?': type({ '[string]': type({}) }),
        'nice_value?': type('number.integer >= -1024 & number.integer <= 1024'),
        'redir_code?': type('301 | 302 | 303 | 307 | 308 | null'),
        'redir_option?': type('string'),
        'redir_type?': type("'location' | 'prefix' | 'scheme'"),
        'redir_value?': type('string').and(/^[^\s]+$/),
        'return_content?': type('string'),
        'return_content_format?': type(
          "'default-errorfiles' | 'errorfile' | 'errorfiles' | 'file' | 'lf-file' | 'string' | 'lf-string'",
        ),
        'return_content_type?': type('string | null'),
        'return_hdrs?': type(ReturnHeaderSchema).array(),
        'return_status_code?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'rst_ttl?': type('number.integer'),
        'sc_expr?': type('string'),
        'sc_id?': type('number.integer'),
        'sc_idx?': type('number.integer'),
        'sc_int?': type('number.integer | null'),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'spoe_group?': type('string').and(/^[^\s]+$/),
        'status?': type('number.integer >= 100 & number.integer <= 999'),
        'status_reason?': type('string'),
        'strict_mode?': type("'on' | 'off'"),
        'timeout?': type('string'),
        'timeout_type?': type("'client' | 'connect' | 'queue' | 'server' | 'tarpit' | 'tunnel'"),
        'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'track_sc_key?': type('string').and(/^[^\s]+$/),
        'track_sc_stick_counter?': type('number.integer | null'),
        'track_sc_table?': type('string').and(/^[^\s]+$/),
        type: type.enumerated(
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
        ),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'wait_at_least?': type('number.integer | null'),
        'wait_time?': type('number.integer >= 0 | null'),
      }),
    )
    .output(HttpResponseRuleSchema),
  putServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_response_rules/{index}',
      tags: ['HTTPResponseRule'],
      summary: 'Replace a HTTP Response Rule',
      description:
        'Replaces a HTTP Response Rule configuration by its index in the specified Frontend.',
      successDescription: 'HTTP Response Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acl_file?': type('string').and(/^[^\s]+$/),
        'acl_keyfmt?': type('string').and(/^[^\s]+$/),
        'bandwidth_limit_limit?': type('string'),
        'bandwidth_limit_name?': type('string'),
        'bandwidth_limit_period?': type('string'),
        'cache_name?': type('string').and(/^[^\s]+$/),
        'capture_id?': type('number.integer | null'),
        'capture_sample?': type('string').and(/^[^\s]+$/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'deny_status?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'expr?': type('string'),
        'hdr_expr?': type('string'),
        'hdr_format?': type('string'),
        'hdr_match?': type('string'),
        'hdr_method?': type('string'),
        'hdr_name?': type('string'),
        'hdr_prefix?': type('string'),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'lua_action?': type('string').and(/^[^\s]+$/),
        'lua_params?': type('string'),
        'map_file?': type('string').and(/^[^\s]+$/),
        'map_keyfmt?': type('string').and(/^[^\s]+$/),
        'map_valuefmt?': type('string').and(/^[^\s]+$/),
        'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'metadata?': type({ '[string]': type({}) }),
        'nice_value?': type('number.integer >= -1024 & number.integer <= 1024'),
        'redir_code?': type('301 | 302 | 303 | 307 | 308 | null'),
        'redir_option?': type('string'),
        'redir_type?': type("'location' | 'prefix' | 'scheme'"),
        'redir_value?': type('string').and(/^[^\s]+$/),
        'return_content?': type('string'),
        'return_content_format?': type(
          "'default-errorfiles' | 'errorfile' | 'errorfiles' | 'file' | 'lf-file' | 'string' | 'lf-string'",
        ),
        'return_content_type?': type('string | null'),
        'return_hdrs?': type(ReturnHeaderSchema).array(),
        'return_status_code?': type('number.integer >= 200 & number.integer <= 599 | null'),
        'rst_ttl?': type('number.integer'),
        'sc_expr?': type('string'),
        'sc_id?': type('number.integer'),
        'sc_idx?': type('number.integer'),
        'sc_int?': type('number.integer | null'),
        'spoe_engine?': type('string').and(/^[^\s]+$/),
        'spoe_group?': type('string').and(/^[^\s]+$/),
        'status?': type('number.integer >= 100 & number.integer <= 999'),
        'status_reason?': type('string'),
        'strict_mode?': type("'on' | 'off'"),
        'timeout?': type('string'),
        'timeout_type?': type("'client' | 'connect' | 'queue' | 'server' | 'tarpit' | 'tunnel'"),
        'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'track_sc_key?': type('string').and(/^[^\s]+$/),
        'track_sc_stick_counter?': type('number.integer | null'),
        'track_sc_table?': type('string').and(/^[^\s]+$/),
        type: type.enumerated(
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
        ),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'wait_at_least?': type('number.integer | null'),
        'wait_time?': type('number.integer >= 0 | null'),
      }),
    )
    .output(HttpResponseRuleSchema),
  deleteServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/frontends/{parent_name}/http_response_rules/{index}',
      tags: ['HTTPResponseRule'],
      summary: 'Delete a HTTP Response Rule',
      description:
        'Deletes a HTTP Response Rule configuration by its index from the specified Frontend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationFrontendsParentNameLogTargets: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/log_targets',
      tags: ['LogTarget'],
      summary: 'Return an array of all Log Targets',
      description: 'Returns all Log Targets that are configured in specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(LogTargetsSchema),
  putServicesHaproxyConfigurationFrontendsParentNameLogTargets: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/log_targets',
      tags: ['LogTarget'],
      summary: 'Replace a Log Target list',
      description:
        'Replaces a whole list of Log Targets with the list given in parameter for the specified Frontend.',
      successDescription: 'All Log Targets replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(LogTargetsSchema),
  getServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Return one Log Target',
      description: 'Returns one Log Target configuration by its index in the specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(LogTargetSchema),
  postServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/frontends/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Add a new Log Target',
      description: 'Adds a new Log Target of the specified type in the specified Frontend.',
      successStatus: 201,
      successDescription: 'Log Target created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address?': type('string').and(/^[^\s]+$/),
        'facility?': type.enumerated(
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
        ),
        'format?': type(
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
        ),
        'global?': type('boolean'),
        'length?': type('number.integer'),
        'level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe(
            'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          ),
        'metadata?': type({ '[string]': type({}) }),
        'minlevel?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'nolog?': type('boolean'),
        'profile?': type('string'),
        'sample_range?': type('string'),
        'sample_size?': type('number.integer'),
      }),
    )
    .output(LogTargetSchema),
  putServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Replace a Log Target',
      description: 'Replaces a Log Target configuration by its index in the specified Frontend.',
      successDescription: 'Log Target replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address?': type('string').and(/^[^\s]+$/),
        'facility?': type.enumerated(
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
        ),
        'format?': type(
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
        ),
        'global?': type('boolean'),
        'length?': type('number.integer'),
        'level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe(
            'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          ),
        'metadata?': type({ '[string]': type({}) }),
        'minlevel?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'nolog?': type('boolean'),
        'profile?': type('string'),
        'sample_range?': type('string'),
        'sample_size?': type('number.integer'),
      }),
    )
    .output(LogTargetSchema),
  deleteServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/frontends/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Delete a Log Target',
      description: 'Deletes a Log Target configuration by its index from the specified Frontend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationFrontendsParentNameQuicInitialRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/quic_initial_rules',
      tags: ['QUICInitialRule'],
      summary: 'Return an array of all QUIC Initial Rules',
      description: 'Returns all QUIC Initial Rules that are configured in specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(QuicInitialRulesSchema),
  putServicesHaproxyConfigurationFrontendsParentNameQuicInitialRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/quic_initial_rules',
      tags: ['QUICInitialRule'],
      summary: 'Replace a QUIC Initial Rule list',
      description:
        'Replaces a whole list of QUIC Initial Rules with the list given in parameter for the specified Frontend.',
      successDescription: 'All QUIC Initial Rules replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(QuicInitialRulesSchema),
  getServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/quic_initial_rules/{index}',
      tags: ['QUICInitialRule'],
      summary: 'Return one QUIC Initial Rule',
      description:
        'Returns one QUIC Initial Rule configuration by its index in the specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(QuicInitialRuleSchema),
  postServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/frontends/{parent_name}/quic_initial_rules/{index}',
      tags: ['QUICInitialRule'],
      summary: 'Add a new QUIC Initial Rule',
      description: 'Adds a new QUIC Initial Rule of the specified type in the specified Frontend.',
      successStatus: 201,
      successDescription: 'QUIC Initial Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'metadata?': type({ '[string]': type({}) }),
        type: type("'reject' | 'accept' | 'send-retry' | 'dgram-drop' | 'do-log'"),
      }),
    )
    .output(QuicInitialRuleSchema),
  putServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/quic_initial_rules/{index}',
      tags: ['QUICInitialRule'],
      summary: 'Replace a QUIC Initial Rule',
      description:
        'Replaces a QUIC Initial Rule configuration by its index in the specified Frontend.',
      successDescription: 'QUIC Initial Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'metadata?': type({ '[string]': type({}) }),
        type: type("'reject' | 'accept' | 'send-retry' | 'dgram-drop' | 'do-log'"),
      }),
    )
    .output(QuicInitialRuleSchema),
  deleteServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/frontends/{parent_name}/quic_initial_rules/{index}',
      tags: ['QUICInitialRule'],
      summary: 'Delete a QUIC Initial Rule',
      description:
        'Deletes a QUIC Initial Rule configuration by its index from the specified Frontend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationFrontendsParentNameSslFrontUses: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/ssl_front_uses',
      tags: ['SSLFrontUse'],
      summary: 'Return an array of all SSL Front Uses',
      description: 'Returns all SSL Front Uses that are configured in specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(SslFrontUsesSchema),
  postServicesHaproxyConfigurationFrontendsParentNameSslFrontUses: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/frontends/{parent_name}/ssl_front_uses',
      tags: ['SSLFrontUse'],
      summary: 'Add a new SSL Front Use',
      description: 'Adds a new SSL Front Use in the specified Frontend.',
      successStatus: 201,
      successDescription: 'SSL Front Use created',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'allow_0rtt?': type('boolean'),
        'alpn?': type('string'),
        'ca_file?': type('string'),
        certificate: type('string')
          .and(/^[^\s]+$/)
          .describe('Certificate filename'),
        'ciphers?': type('string'),
        'ciphersuites?': type('string'),
        'client_sigalgs?': type('string'),
        'crl_file?': type('string'),
        'curves?': type('string'),
        'ecdhe?': type('string'),
        'issuer?': type('string').describe('OCSP issuer filename'),
        'key?': type('string').describe('Private key filename'),
        'metadata?': type({ '[string]': type({}) }),
        'no_alpn?': type('boolean'),
        'no_ca_names?': type('boolean'),
        'npn?': type('string'),
        'ocsp?': type('string').describe('OCSP response filename'),
        'ocsp_update?': type("'enabled' | 'disabled'").describe('Automatic OCSP response update'),
        'sctl?': type('string').describe('Signed Certificate Timestamp List filename'),
        'sigalgs?': type('string'),
        'ssl_max_ver?': type("'SSLv3' | 'TLSv1.0' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'"),
        'ssl_min_ver?': type("'SSLv3' | 'TLSv1.0' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'"),
        'verify?': type("'none' | 'optional' | 'required'"),
      }),
    )
    .output(SslFrontUseSchema),
  getServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/ssl_front_uses/{index}',
      tags: ['SSLFrontUse'],
      summary: 'Return one SSL Front Use',
      description:
        'Returns one SSL Front Use configuration by its index in the specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(SslFrontUseSchema),
  putServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/ssl_front_uses/{index}',
      tags: ['SSLFrontUse'],
      summary: 'Replace a SSL Front Use',
      description: 'Replaces a SSL Front Use configuration by its index in the specified Frontend.',
      successDescription: 'SSL Front Use replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'allow_0rtt?': type('boolean'),
        'alpn?': type('string'),
        'ca_file?': type('string'),
        certificate: type('string')
          .and(/^[^\s]+$/)
          .describe('Certificate filename'),
        'ciphers?': type('string'),
        'ciphersuites?': type('string'),
        'client_sigalgs?': type('string'),
        'crl_file?': type('string'),
        'curves?': type('string'),
        'ecdhe?': type('string'),
        'issuer?': type('string').describe('OCSP issuer filename'),
        'key?': type('string').describe('Private key filename'),
        'metadata?': type({ '[string]': type({}) }),
        'no_alpn?': type('boolean'),
        'no_ca_names?': type('boolean'),
        'npn?': type('string'),
        'ocsp?': type('string').describe('OCSP response filename'),
        'ocsp_update?': type("'enabled' | 'disabled'").describe('Automatic OCSP response update'),
        'sctl?': type('string').describe('Signed Certificate Timestamp List filename'),
        'sigalgs?': type('string'),
        'ssl_max_ver?': type("'SSLv3' | 'TLSv1.0' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'"),
        'ssl_min_ver?': type("'SSLv3' | 'TLSv1.0' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'"),
        'verify?': type("'none' | 'optional' | 'required'"),
      }),
    )
    .output(SslFrontUseSchema),
  deleteServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/frontends/{parent_name}/ssl_front_uses/{index}',
      tags: ['SSLFrontUse'],
      summary: 'Delete a SSL Front Use',
      description:
        'Deletes a SSL Front Use configuration by its index from the specified Frontend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationFrontendsParentNameTcpRequestRules: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/tcp_request_rules',
      tags: ['TCPRequestRule'],
      summary: 'Return an array of all TCP Request Rules',
      description: 'Returns all TCP Request Rules that are configured in specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(TcpRequestRulesSchema),
  putServicesHaproxyConfigurationFrontendsParentNameTcpRequestRules: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/tcp_request_rules',
      tags: ['TCPRequestRule'],
      summary: 'Replace a TCP Request Rule list',
      description:
        'Replaces a whole list of TCP Request Rules with the list given in parameter for the specified Frontend.',
      successDescription: 'All TCP Request Rules replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(TcpRequestRulesSchema),
  getServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/frontends/{parent_name}/tcp_request_rules/{index}',
      tags: ['TCPRequestRule'],
      summary: 'Return one TCP Request Rule',
      description:
        'Returns one TCP Request Rule configuration by its index in the specified Frontend.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(TcpRequestRuleSchema),
  postServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/frontends/{parent_name}/tcp_request_rules/{index}',
      tags: ['TCPRequestRule'],
      summary: 'Add a new TCP Request Rule',
      description: 'Adds a new TCP Request Rule of the specified type in the specified Frontend.',
      successStatus: 201,
      successDescription: 'TCP Request Rule created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'action?': type.enumerated(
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
        ),
        'bandwidth_limit_limit?': type('string'),
        'bandwidth_limit_name?': type('string'),
        'bandwidth_limit_period?': type('string'),
        'capture_len?': type('number.integer'),
        'capture_sample?': type('string').and(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'expr?': type('string'),
        'gpt_value?': type('string'),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'lua_action?': type('string').and(/^[^\s]+$/),
        'lua_params?': type('string'),
        'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'metadata?': type({ '[string]': type({}) }),
        'nice_value?': type('number.integer >= -1024 & number.integer <= 1024'),
        'resolve_protocol?': type("'ipv4' | 'ipv6'"),
        'resolve_resolvers?': type('string'),
        'resolve_var?': type('string'),
        'rst_ttl?': type('number.integer'),
        'sc_idx?': type('string'),
        'sc_inc_id?': type('string'),
        'sc_int?': type('number.integer | null'),
        'server_name?': type('string'),
        'service_name?': type('string'),
        'spoe_engine_name?': type('string'),
        'spoe_group_name?': type('string'),
        'switch_mode_proto?': type('string'),
        'timeout?': type('number.integer | null'),
        'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'track_key?': type('string'),
        'track_stick_counter?': type('number.integer | null'),
        'track_table?': type('string'),
        type: type("'connection' | 'content' | 'inspect-delay' | 'session'"),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
      }),
    )
    .output(TcpRequestRuleSchema),
  putServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/frontends/{parent_name}/tcp_request_rules/{index}',
      tags: ['TCPRequestRule'],
      summary: 'Replace a TCP Request Rule',
      description:
        'Replaces a TCP Request Rule configuration by its index in the specified Frontend.',
      successDescription: 'TCP Request Rule replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'action?': type.enumerated(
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
        ),
        'bandwidth_limit_limit?': type('string'),
        'bandwidth_limit_name?': type('string'),
        'bandwidth_limit_period?': type('string'),
        'capture_len?': type('number.integer'),
        'capture_sample?': type('string').and(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/),
        'cond?': type("'if' | 'unless'"),
        'cond_test?': type('string'),
        'expr?': type('string'),
        'gpt_value?': type('string'),
        'log_level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
        ),
        'log_profile?': type('string'),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'lua_action?': type('string').and(/^[^\s]+$/),
        'lua_params?': type('string'),
        'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'metadata?': type({ '[string]': type({}) }),
        'nice_value?': type('number.integer >= -1024 & number.integer <= 1024'),
        'resolve_protocol?': type("'ipv4' | 'ipv6'"),
        'resolve_resolvers?': type('string'),
        'resolve_var?': type('string'),
        'rst_ttl?': type('number.integer'),
        'sc_idx?': type('string'),
        'sc_inc_id?': type('string'),
        'sc_int?': type('number.integer | null'),
        'server_name?': type('string'),
        'service_name?': type('string'),
        'spoe_engine_name?': type('string'),
        'spoe_group_name?': type('string'),
        'switch_mode_proto?': type('string'),
        'timeout?': type('number.integer | null'),
        'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
        'track_key?': type('string'),
        'track_stick_counter?': type('number.integer | null'),
        'track_table?': type('string'),
        type: type("'connection' | 'content' | 'inspect-delay' | 'session'"),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
      }),
    )
    .output(TcpRequestRuleSchema),
  deleteServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/frontends/{parent_name}/tcp_request_rules/{index}',
      tags: ['TCPRequestRule'],
      summary: 'Delete a TCP Request Rule',
      description:
        'Deletes a TCP Request Rule configuration by its index from the specified Frontend.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationGlobal: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/global',
      tags: ['Global'],
      summary: 'Return a global part of configuration',
      description: 'Returns global part of configuration.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(GlobalSchema),
  putServicesHaproxyConfigurationGlobal: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/global',
      tags: ['Global'],
      summary: 'Replace global',
      description: 'Replace global part of config.',
      successDescription: 'Global replaced',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(GlobalSchema),
  getServicesHaproxyConfigurationGlobalLogTargets: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/global/log_targets',
      tags: ['LogTarget'],
      summary: 'Return an array of all global Log Targets',
      description: 'Returns all Log Targets that are configured in the global section.',
      successDescription: 'Successful operation',
    })
    .input(type({ 'transaction_id?': type('string') }))
    .output(LogTargetsSchema),
  putServicesHaproxyConfigurationGlobalLogTargets: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/global/log_targets',
      tags: ['LogTarget'],
      summary: 'Replace a global Log Target list',
      description: 'Replaces a whole list of global Log Targets with the list given in parameter.',
      successDescription: 'All global Log Targets replaced',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(LogTargetsSchema),
  getServicesHaproxyConfigurationGlobalLogTargetsIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/global/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Return one global Log Target',
      description: 'Returns one global Log Target configuration by its index.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transaction_id?': type('string'),
      }),
    )
    .output(LogTargetSchema),
  postServicesHaproxyConfigurationGlobalLogTargetsIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/global/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Add a new global Log Target',
      description: 'Adds a new global Log Target.',
      successStatus: 201,
      successDescription: 'Global Log Target created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address?': type('string').and(/^[^\s]+$/),
        'facility?': type.enumerated(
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
        ),
        'format?': type(
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
        ),
        'global?': type('boolean'),
        'length?': type('number.integer'),
        'level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe(
            'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          ),
        'metadata?': type({ '[string]': type({}) }),
        'minlevel?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'nolog?': type('boolean'),
        'profile?': type('string'),
        'sample_range?': type('string'),
        'sample_size?': type('number.integer'),
      }),
    )
    .output(LogTargetSchema),
  putServicesHaproxyConfigurationGlobalLogTargetsIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/global/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Replace a global Log Target',
      description: 'Replaces a global Log Target configuration by its index.',
      successDescription: 'Global Log Target replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address?': type('string').and(/^[^\s]+$/),
        'facility?': type.enumerated(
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
        ),
        'format?': type(
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
        ),
        'global?': type('boolean'),
        'length?': type('number.integer'),
        'level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe(
            'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          ),
        'metadata?': type({ '[string]': type({}) }),
        'minlevel?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'nolog?': type('boolean'),
        'profile?': type('string'),
        'sample_range?': type('string'),
        'sample_size?': type('number.integer'),
      }),
    )
    .output(LogTargetSchema),
  deleteServicesHaproxyConfigurationGlobalLogTargetsIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/global/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Delete a global Log Target',
      description: 'Deletes a global Log Target configuration by its index.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationGroups: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/groups',
      tags: ['Group'],
      summary: 'Return an array of groups',
      description: 'Returns an array of all groups belonging to the specified userlist.',
      successDescription: 'Successful operation',
    })
    .input(type({ userlist: type('string'), 'transaction_id?': type('string') }))
    .output(GroupsSchema),
  postServicesHaproxyConfigurationGroups: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/groups',
      tags: ['Group'],
      summary: 'Add a group',
      description: 'Adds a new group to the specified userlist.',
      successStatus: 201,
      successDescription: 'Group created',
    })
    .input(
      type({
        userlist: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metadata?': type({ '[string]': type({}) }),
        name: type('string').and(/^[A-Za-z0-9-_.:${}"]+$/),
        'users?': type('string'),
      }),
    )
    .output(GroupSchema),
  getServicesHaproxyConfigurationGroupsName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/groups/{name}',
      tags: ['Group'],
      summary: 'Return a group',
      description: 'Returns one group from the specified userlist by name.',
      successDescription: 'Successful operation',
    })
    .input(
      type({ name: type('string'), userlist: type('string'), 'transaction_id?': type('string') }),
    )
    .output(GroupSchema),
  putServicesHaproxyConfigurationGroupsName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/groups/{name}',
      tags: ['Group'],
      summary: 'Replace a group',
      description: 'Replaces a group in the specified userlist by name.',
      successDescription: 'Group replaced',
    })
    .input(
      type({
        name: type('string'),
        userlist: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metadata?': type({ '[string]': type({}) }),
        'users?': type('string'),
      }),
    )
    .output(GroupSchema),
  deleteServicesHaproxyConfigurationGroupsName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/groups/{name}',
      tags: ['Group'],
      summary: 'Delete a group',
      description: 'Deletes a group from the specified userlist by name.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        userlist: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationHealthchecks: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/healthchecks',
      tags: ['HealthCheck'],
      summary: 'Return an array of health checks',
      description: 'Returns an array of all configured health checks.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(HealthChecksSchema),
  postServicesHaproxyConfigurationHealthchecks: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/healthchecks',
      tags: ['HealthCheck'],
      summary: 'Add a health check',
      description: 'Adds a new health check to the configuration file.',
      successStatus: 201,
      successDescription: 'Health check created',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(HealthCheckSchema),
  getServicesHaproxyConfigurationHealthchecksName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/healthchecks/{name}',
      tags: ['HealthCheck'],
      summary: 'Return a health check',
      description: 'Returns one health check configuration by its name.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(HealthCheckSchema),
  putServicesHaproxyConfigurationHealthchecksName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/healthchecks/{name}',
      tags: ['HealthCheck'],
      summary: 'Replace a health check',
      description: 'Replaces a health check configuration by its name.',
      successDescription: 'Health check replaced',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(HealthCheckSchema),
  deleteServicesHaproxyConfigurationHealthchecksName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/healthchecks/{name}',
      tags: ['HealthCheck'],
      summary: 'Delete a health check',
      description: 'Deletes a health check from the configuration by its name.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationHealthchecksParentNameHttpChecks: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/healthchecks/{parent_name}/http_checks',
      tags: ['HTTPCheck'],
      summary: 'Return an array of all HTTP Checks',
      description: 'Returns all HTTP Checks that are configured in specified Healthcheck.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpChecksSchema),
  putServicesHaproxyConfigurationHealthchecksParentNameHttpChecks: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/healthchecks/{parent_name}/http_checks',
      tags: ['HTTPCheck'],
      summary: 'Replace an HTTP Check list',
      description:
        'Replaces a whole list of HTTP Checks with the list given in parameter for the specified Healthcheck.',
      successDescription: 'All HTTP Checks replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(HttpChecksSchema),
  getServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/healthchecks/{parent_name}/http_checks/{index}',
      tags: ['HTTPCheck'],
      summary: 'Return one HTTP Check',
      description:
        'Returns one HTTP Check configuration by its index in the specified Healthcheck.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(HttpCheckSchema),
  postServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/healthchecks/{parent_name}/http_checks/{index}',
      tags: ['HTTPCheck'],
      summary: 'Add a new HTTP Check',
      description: 'Adds a new HTTP Check of the specified type in the specified Healthcheck.',
      successStatus: 201,
      successDescription: 'HTTP Check created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'addr?': type('string').and(/^[^\s]+$/),
        'alpn?': type('string').and(/^[^\s]+$/),
        'body?': type('string'),
        'body_log_format?': type('string'),
        'check_comment?': type('string'),
        'default?': type('boolean'),
        'error_status?': type("'L7OKC' | 'L7RSP' | 'L7STS' | 'L6RSP' | 'L4CON'"),
        'exclamation_mark?': type('boolean'),
        'headers?': type(ReturnHeaderSchema).array(),
        'linger?': type('boolean'),
        'match?': type("'status' | 'rstatus' | 'hdr' | 'fhdr' | 'string' | 'rstring'"),
        'metadata?': type({ '[string]': type({}) }),
        'method?': type(
          "'HEAD' | 'PUT' | 'POST' | 'GET' | 'TRACE' | 'PATCH' | 'DELETE' | 'CONNECT' | 'OPTIONS'",
        ),
        'min_recv?': type('number.integer | null'),
        'ok_status?': type("'L7OK' | 'L7OKC' | 'L6OK' | 'L4OK'"),
        'on_error?': type('string'),
        'on_success?': type('string'),
        'pattern?': type('string'),
        'port?': type('number.integer >= 1 & number.integer <= 65535 | null'),
        'port_string?': type('string'),
        'proto?': type('string'),
        'send_proxy?': type('boolean'),
        'sni?': type('string'),
        'ssl?': type('boolean'),
        'status-code?': type('string'),
        'tout_status?': type("'L7TOUT' | 'L6TOUT' | 'L4TOUT'"),
        type: type(
          "'comment' | 'connect' | 'disable-on-404' | 'expect' | 'send' | 'send-state' | 'set-var' | 'set-var-fmt' | 'unset-var'",
        ),
        'uri?': type('string'),
        'uri_log_format?': type('string'),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'via_socks4?': type('boolean'),
      }),
    )
    .output(HttpCheckSchema),
  putServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/healthchecks/{parent_name}/http_checks/{index}',
      tags: ['HTTPCheck'],
      summary: 'Replace a HTTP Check',
      description: 'Replaces a HTTP Check configuration by its index in the specified Healthcheck.',
      successDescription: 'HTTP Check replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'addr?': type('string').and(/^[^\s]+$/),
        'alpn?': type('string').and(/^[^\s]+$/),
        'body?': type('string'),
        'body_log_format?': type('string'),
        'check_comment?': type('string'),
        'default?': type('boolean'),
        'error_status?': type("'L7OKC' | 'L7RSP' | 'L7STS' | 'L6RSP' | 'L4CON'"),
        'exclamation_mark?': type('boolean'),
        'headers?': type(ReturnHeaderSchema).array(),
        'linger?': type('boolean'),
        'match?': type("'status' | 'rstatus' | 'hdr' | 'fhdr' | 'string' | 'rstring'"),
        'metadata?': type({ '[string]': type({}) }),
        'method?': type(
          "'HEAD' | 'PUT' | 'POST' | 'GET' | 'TRACE' | 'PATCH' | 'DELETE' | 'CONNECT' | 'OPTIONS'",
        ),
        'min_recv?': type('number.integer | null'),
        'ok_status?': type("'L7OK' | 'L7OKC' | 'L6OK' | 'L4OK'"),
        'on_error?': type('string'),
        'on_success?': type('string'),
        'pattern?': type('string'),
        'port?': type('number.integer >= 1 & number.integer <= 65535 | null'),
        'port_string?': type('string'),
        'proto?': type('string'),
        'send_proxy?': type('boolean'),
        'sni?': type('string'),
        'ssl?': type('boolean'),
        'status-code?': type('string'),
        'tout_status?': type("'L7TOUT' | 'L6TOUT' | 'L4TOUT'"),
        type: type(
          "'comment' | 'connect' | 'disable-on-404' | 'expect' | 'send' | 'send-state' | 'set-var' | 'set-var-fmt' | 'unset-var'",
        ),
        'uri?': type('string'),
        'uri_log_format?': type('string'),
        'var_expr?': type('string'),
        'var_format?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'via_socks4?': type('boolean'),
      }),
    )
    .output(HttpCheckSchema),
  deleteServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/healthchecks/{parent_name}/http_checks/{index}',
      tags: ['HTTPCheck'],
      summary: 'Delete a HTTP Check',
      description:
        'Deletes a HTTP Check configuration by its index from the specified Healthcheck.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationHealthchecksParentNameTcpChecks: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/healthchecks/{parent_name}/tcp_checks',
      tags: ['TCPCheck'],
      summary: 'Return an array of all TCP Checks',
      description: 'Returns all TCP Checks that are configured in specified Healthcheck.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(TcpChecksSchema),
  putServicesHaproxyConfigurationHealthchecksParentNameTcpChecks: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/healthchecks/{parent_name}/tcp_checks',
      tags: ['TCPCheck'],
      summary: 'Replace a TCP Check list',
      description:
        'Replaces a whole list of TCP Checks with the list given in parameter for the specified Healthcheck.',
      successDescription: 'All TCP Checks replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(TcpChecksSchema),
  getServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/healthchecks/{parent_name}/tcp_checks/{index}',
      tags: ['TCPCheck'],
      summary: 'Return one TCP Check',
      description: 'Returns one TCP Check configuration by its index in the specified Healthcheck.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(TcpCheckSchema),
  postServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/healthchecks/{parent_name}/tcp_checks/{index}',
      tags: ['TCPCheck'],
      summary: 'Add a new TCP Check',
      description: 'Adds a new TCP Check of the specified type in the specified Healthcheck.',
      successStatus: 201,
      successDescription: 'TCP Check created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        action: type(
          "'comment' | 'connect' | 'expect' | 'send' | 'send-lf' | 'send-binary' | 'send-binary-lf' | 'set-var' | 'set-var-fmt' | 'unset-var'",
        ),
        'addr?': type('string').and(/^[^\s]+$/),
        'alpn?': type('string').and(/^[^\s]+$/),
        'check_comment?': type('string'),
        'data?': type('string'),
        'default?': type('boolean'),
        'error_status?': type("'L7OKC' | 'L7RSP' | 'L7STS' | 'L6RSP' | 'L4CON'"),
        'exclamation_mark?': type('boolean'),
        'fmt?': type('string'),
        'hex_fmt?': type('string'),
        'hex_string?': type('string'),
        'linger?': type('boolean'),
        'match?': type("'string' | 'rstring' | 'string-lf' | 'binary' | 'rbinary' | 'binary-lf'"),
        'metadata?': type({ '[string]': type({}) }),
        'min_recv?': type('number.integer'),
        'ok_status?': type("'L7OK' | 'L7OKC' | 'L6OK' | 'L4OK'"),
        'on_error?': type('string'),
        'on_success?': type('string'),
        'pattern?': type('string'),
        'port?': type('number.integer >= 1 & number.integer <= 65535 | null'),
        'port_string?': type('string'),
        'proto?': type('string'),
        'send_proxy?': type('boolean'),
        'sni?': type('string'),
        'ssl?': type('boolean'),
        'status-code?': type('string'),
        'tout_status?': type("'L7TOUT' | 'L6TOUT' | 'L4TOUT'"),
        'var_expr?': type('string'),
        'var_fmt?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'via_socks4?': type('boolean'),
      }),
    )
    .output(TcpCheckSchema),
  putServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/healthchecks/{parent_name}/tcp_checks/{index}',
      tags: ['TCPCheck'],
      summary: 'Replace a TCP Check',
      description: 'Replaces a TCP Check configuration by its index in the specified Healthcheck.',
      successDescription: 'TCP Check replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        action: type(
          "'comment' | 'connect' | 'expect' | 'send' | 'send-lf' | 'send-binary' | 'send-binary-lf' | 'set-var' | 'set-var-fmt' | 'unset-var'",
        ),
        'addr?': type('string').and(/^[^\s]+$/),
        'alpn?': type('string').and(/^[^\s]+$/),
        'check_comment?': type('string'),
        'data?': type('string'),
        'default?': type('boolean'),
        'error_status?': type("'L7OKC' | 'L7RSP' | 'L7STS' | 'L6RSP' | 'L4CON'"),
        'exclamation_mark?': type('boolean'),
        'fmt?': type('string'),
        'hex_fmt?': type('string'),
        'hex_string?': type('string'),
        'linger?': type('boolean'),
        'match?': type("'string' | 'rstring' | 'string-lf' | 'binary' | 'rbinary' | 'binary-lf'"),
        'metadata?': type({ '[string]': type({}) }),
        'min_recv?': type('number.integer'),
        'ok_status?': type("'L7OK' | 'L7OKC' | 'L6OK' | 'L4OK'"),
        'on_error?': type('string'),
        'on_success?': type('string'),
        'pattern?': type('string'),
        'port?': type('number.integer >= 1 & number.integer <= 65535 | null'),
        'port_string?': type('string'),
        'proto?': type('string'),
        'send_proxy?': type('boolean'),
        'sni?': type('string'),
        'ssl?': type('boolean'),
        'status-code?': type('string'),
        'tout_status?': type("'L7TOUT' | 'L6TOUT' | 'L4TOUT'"),
        'var_expr?': type('string'),
        'var_fmt?': type('string'),
        'var_name?': type('string').and(/^[^\s]+$/),
        'var_scope?': type('string').and(/^[^\s]+$/),
        'via_socks4?': type('boolean'),
      }),
    )
    .output(TcpCheckSchema),
  deleteServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/healthchecks/{parent_name}/tcp_checks/{index}',
      tags: ['TCPCheck'],
      summary: 'Delete a TCP Check',
      description: 'Deletes a TCP Check configuration by its index from the specified Healthcheck.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationHttpErrorsSections: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/http_errors_sections',
      tags: ['HTTPErrors'],
      summary: 'Return an array of HTTP errors sections',
      description: 'Returns an array of all configured HTTP errors sections.',
      successDescription: 'Successful operation',
    })
    .input(type({ 'transaction_id?': type('string') }))
    .output(HttpErrorsSectionsSchema),
  postServicesHaproxyConfigurationHttpErrorsSections: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/http_errors_sections',
      tags: ['HTTPErrors'],
      summary: 'Add a HTTP errors section',
      description: 'Adds a new HTTP errors section to the configuration file.',
      successStatus: 201,
      successDescription: 'HTTP errors section created',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        error_files: type(ErrorfileSchema).array(),
        'metadata?': type({ '[string]': type({}) }),
        name: type('string').and(/^[A-Za-z0-9-_]+$/),
      }),
    )
    .output(HttpErrorsSectionSchema),
  getServicesHaproxyConfigurationHttpErrorsSectionsName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/http_errors_sections/{name}',
      tags: ['HTTPErrors'],
      summary: 'Return a HTTP errors section',
      description: 'Returns one HTTP errors section configuration by its name.',
      successDescription: 'Successful operation',
    })
    .input(type({ name: type('string'), 'transaction_id?': type('string') }))
    .output(HttpErrorsSectionSchema),
  putServicesHaproxyConfigurationHttpErrorsSectionsName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/http_errors_sections/{name}',
      tags: ['HTTPErrors'],
      summary: 'Replace a HTTP errors section',
      description: 'Replaces a HTTP errors section configuration by its name.',
      successDescription: 'HTTP errors section replaced',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        error_files: type(ErrorfileSchema).array(),
        'metadata?': type({ '[string]': type({}) }),
      }),
    )
    .output(HttpErrorsSectionSchema),
  deleteServicesHaproxyConfigurationHttpErrorsSectionsName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/http_errors_sections/{name}',
      tags: ['HTTPErrors'],
      summary: 'Delete a HTTP errors section',
      description: 'Deletes a HTTP errors section from the configuration by its name.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationHttpHardenings: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/http_hardenings',
      tags: ['HTTPHardening'],
      summary: 'Return all the HTTP Hardening profiles',
      description: 'Returns an array of all the configured http_hardening sections in HAProxy',
      successDescription: 'Successful operation',
    })
    .input(type({ 'transaction_id?': type('string') }))
    .output(HttpHardeningsSchema),
  postServicesHaproxyConfigurationHttpHardenings: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/http_hardenings',
      tags: ['HTTPHardening'],
      summary: 'Add a new HTTP Hardening profile',
      description: 'Creates a new http_hardening section',
      successStatus: 201,
      successDescription: 'HTTP Hardening profile created',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'all?': type("'on' | 'off'").describe('Enables or disables every hardening check.'),
        'all_delete?': type("'on' | 'off'").describe('Enables or disables every delete check.'),
        'all_reject?': type("'on' | 'off'").describe('Enables or disables every reject check.'),
        'delete_all_trailer_fields?': type("'on' | 'off'").describe('Deletes all trailer fields.'),
        'delete_underscore_in_header_name?': type("'on' | 'off'").describe(
          'Deletes header fields whose name contains an underscore.',
        ),
        'delete_underscore_in_trailer_name?': type("'on' | 'off'").describe(
          'Deletes trailer fields whose name contains an underscore.',
        ),
        'delete_unregistered_header_fields?': type("'on' | 'off'").describe(
          'Deletes unregistered header fields.',
        ),
        'delete_unregistered_trailer_fields?': type("'on' | 'off'").describe(
          'Deletes unregistered trailer fields.',
        ),
        'from?': type('string')
          .and(/^[A-Za-z0-9-_.:]+$/)
          .describe('Profile whose settings are copied when this profile is declared.'),
        'metadata?': type({ '[string]': type({}) }),
        name: type('string')
          .and(/^[A-Za-z0-9-_.:]+$/)
          .describe(
            'Name of the HTTP hardening profile. The reserved name "auto" cannot be declared.',
          ),
        'reject_content_length_leading_zero?': type("'on' | 'off'").describe(
          'Rejects a Content-Length value with a leading zero.',
        ),
        'reject_content_length_with_te?': type("'on' | 'off'").describe(
          'Rejects a message carrying both Content-Length and Transfer-Encoding.',
        ),
        'reject_ctl_in_header_trailer?': type("'on' | 'off'").describe(
          'Rejects control characters in header or trailer values.',
        ),
        'reject_duplicate_host_header?': type("'on' | 'off'").describe(
          'Rejects duplicate Host headers.',
        ),
        'reject_header_trailer_folding?': type("'on' | 'off'").describe(
          'Rejects folded header or trailer lines.',
        ),
        'reject_lowercase_method?': type("'on' | 'off'").describe(
          'Rejects methods containing lowercase characters.',
        ),
        'reject_underscore_in_header_name?': type("'on' | 'off'").describe(
          'Rejects header names containing an underscore.',
        ),
        'reject_underscore_in_trailer_name?': type("'on' | 'off'").describe(
          'Rejects trailer names containing an underscore.',
        ),
      }),
    )
    .output(HttpHardeningSchema),
  getServicesHaproxyConfigurationHttpHardeningsName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/http_hardenings/{name}',
      tags: ['HTTPHardening'],
      summary: 'Return an HTTP Hardening profile',
      description: 'Find an http_hardening section by its name',
      successDescription: 'Successful operation',
    })
    .input(type({ name: type('string'), 'transaction_id?': type('string') }))
    .output(HttpHardeningSchema),
  putServicesHaproxyConfigurationHttpHardeningsName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/http_hardenings/{name}',
      tags: ['HTTPHardening'],
      summary: 'Modify an HTTP Hardening profile',
      description: "Modifies an http_hardening's configuration by its name",
      successDescription: 'http_hardening configuration updated',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'all?': type("'on' | 'off'").describe('Enables or disables every hardening check.'),
        'all_delete?': type("'on' | 'off'").describe('Enables or disables every delete check.'),
        'all_reject?': type("'on' | 'off'").describe('Enables or disables every reject check.'),
        'delete_all_trailer_fields?': type("'on' | 'off'").describe('Deletes all trailer fields.'),
        'delete_underscore_in_header_name?': type("'on' | 'off'").describe(
          'Deletes header fields whose name contains an underscore.',
        ),
        'delete_underscore_in_trailer_name?': type("'on' | 'off'").describe(
          'Deletes trailer fields whose name contains an underscore.',
        ),
        'delete_unregistered_header_fields?': type("'on' | 'off'").describe(
          'Deletes unregistered header fields.',
        ),
        'delete_unregistered_trailer_fields?': type("'on' | 'off'").describe(
          'Deletes unregistered trailer fields.',
        ),
        'from?': type('string')
          .and(/^[A-Za-z0-9-_.:]+$/)
          .describe('Profile whose settings are copied when this profile is declared.'),
        'metadata?': type({ '[string]': type({}) }),
        'reject_content_length_leading_zero?': type("'on' | 'off'").describe(
          'Rejects a Content-Length value with a leading zero.',
        ),
        'reject_content_length_with_te?': type("'on' | 'off'").describe(
          'Rejects a message carrying both Content-Length and Transfer-Encoding.',
        ),
        'reject_ctl_in_header_trailer?': type("'on' | 'off'").describe(
          'Rejects control characters in header or trailer values.',
        ),
        'reject_duplicate_host_header?': type("'on' | 'off'").describe(
          'Rejects duplicate Host headers.',
        ),
        'reject_header_trailer_folding?': type("'on' | 'off'").describe(
          'Rejects folded header or trailer lines.',
        ),
        'reject_lowercase_method?': type("'on' | 'off'").describe(
          'Rejects methods containing lowercase characters.',
        ),
        'reject_underscore_in_header_name?': type("'on' | 'off'").describe(
          'Rejects header names containing an underscore.',
        ),
        'reject_underscore_in_trailer_name?': type("'on' | 'off'").describe(
          'Rejects trailer names containing an underscore.',
        ),
      }),
    )
    .output(HttpHardeningSchema),
  deleteServicesHaproxyConfigurationHttpHardeningsName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/http_hardenings/{name}',
      tags: ['HTTPHardening'],
      summary: 'Delete an HTTP Hardening profile',
      description: 'Deletes an http_hardening section from the configuration',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationLogForwards: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/log_forwards',
      tags: ['LogForward'],
      summary: 'Return an array of log forwards',
      description: 'Returns an array of all configured log forwards.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(LogForwardsSchema),
  postServicesHaproxyConfigurationLogForwards: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/log_forwards',
      tags: ['LogForward'],
      summary: 'Add a log forward',
      description: 'Adds a new log forward to the configuration file.',
      successStatus: 201,
      successDescription: 'Log forward created',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(LogForwardSchema),
  getServicesHaproxyConfigurationLogForwardsName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/log_forwards/{name}',
      tags: ['LogForward'],
      summary: 'Return a log forward',
      description: 'Returns one log forward configuration by its name.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(LogForwardSchema),
  putServicesHaproxyConfigurationLogForwardsName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/log_forwards/{name}',
      tags: ['LogForward'],
      summary: 'Replace a log forward',
      description: 'Replaces a log forward configuration by its name.',
      successDescription: 'Log forward replaced',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(LogForwardSchema),
  deleteServicesHaproxyConfigurationLogForwardsName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/log_forwards/{name}',
      tags: ['LogForward'],
      summary: 'Delete a log forward',
      description: 'Deletes a log forward from the configuration by its name.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationLogForwardsParentNameBinds: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/log_forwards/{parent_name}/binds',
      tags: ['Bind'],
      summary: 'Return an array of binds',
      description: 'Returns all binds that are configured in specified LogForward.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(BindsSchema),
  postServicesHaproxyConfigurationLogForwardsParentNameBinds: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/log_forwards/{parent_name}/binds',
      tags: ['Bind'],
      summary: 'Add a new bind',
      description: 'Adds a new bind in the specified LogForward.',
      successStatus: 201,
      successDescription: 'Bind created',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(BindSchema),
  getServicesHaproxyConfigurationLogForwardsParentNameBindsName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/log_forwards/{parent_name}/binds/{name}',
      tags: ['Bind'],
      summary: 'Return one bind',
      description: 'Returns one bind configuration by its name in the specified LogForward.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(BindSchema),
  putServicesHaproxyConfigurationLogForwardsParentNameBindsName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/log_forwards/{parent_name}/binds/{name}',
      tags: ['Bind'],
      summary: 'Replace a bind',
      description: 'Replaces a bind configuration by its name in the specified LogForward.',
      successDescription: 'Bind replaced',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(BindSchema),
  deleteServicesHaproxyConfigurationLogForwardsParentNameBindsName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/log_forwards/{parent_name}/binds/{name}',
      tags: ['Bind'],
      summary: 'Delete a bind',
      description: 'Deletes a bind configuration by its name from the specified LogForward.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationLogForwardsParentNameDgramBinds: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/log_forwards/{parent_name}/dgram_binds',
      tags: ['DgramBind'],
      summary: 'Return an array of dgram binds',
      description: 'Returns all dgram binds that are configured in specified log forward.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(DgramBindsSchema),
  postServicesHaproxyConfigurationLogForwardsParentNameDgramBinds: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/log_forwards/{parent_name}/dgram_binds',
      tags: ['DgramBind'],
      summary: 'Add a new dgram bind',
      description: 'Adds a new dgram bind in the specified log forward.',
      successStatus: 201,
      successDescription: 'Dgram Bind created',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address?': type('string').and(/^[^\s]+$/),
        'interface?': type('string'),
        'metadata?': type({ '[string]': type({}) }),
        name: type('string').and(/^[^\s]+$/),
        'namespace?': type('string'),
        'port?': type('number.integer >= 1 & number.integer <= 65535 | null'),
        'port-range-end?': type('number.integer >= 1 & number.integer <= 65535 | null'),
        'transparent?': type('boolean'),
      }),
    )
    .output(DgramBindSchema),
  getServicesHaproxyConfigurationLogForwardsParentNameDgramBindsName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/log_forwards/{parent_name}/dgram_binds/{name}',
      tags: ['DgramBind'],
      summary: 'Return one dgram bind',
      description: 'Returns one dgram bind configuration by its name in the specified log forward.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(DgramBindSchema),
  putServicesHaproxyConfigurationLogForwardsParentNameDgramBindsName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/log_forwards/{parent_name}/dgram_binds/{name}',
      tags: ['DgramBind'],
      summary: 'Replace a dgram bind',
      description: 'Replaces a dgram bind configuration by its name in the specified log forward.',
      successDescription: 'Dgram Bind replaced',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address?': type('string').and(/^[^\s]+$/),
        'interface?': type('string'),
        'metadata?': type({ '[string]': type({}) }),
        'namespace?': type('string'),
        'port?': type('number.integer >= 1 & number.integer <= 65535 | null'),
        'port-range-end?': type('number.integer >= 1 & number.integer <= 65535 | null'),
        'transparent?': type('boolean'),
      }),
    )
    .output(DgramBindSchema),
  deleteServicesHaproxyConfigurationLogForwardsParentNameDgramBindsName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/log_forwards/{parent_name}/dgram_binds/{name}',
      tags: ['DgramBind'],
      summary: 'Delete a dgram bind',
      description: 'Deletes a dgram bind configuration by its name from the specified log forward.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationLogForwardsParentNameLogTargets: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/log_forwards/{parent_name}/log_targets',
      tags: ['LogTarget'],
      summary: 'Return an array of all Log Targets',
      description: 'Returns all Log Targets that are configured in specified LogForward.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(LogTargetsSchema),
  putServicesHaproxyConfigurationLogForwardsParentNameLogTargets: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/log_forwards/{parent_name}/log_targets',
      tags: ['LogTarget'],
      summary: 'Replace a Log Target list',
      description:
        'Replaces a whole list of Log Targets with the list given in parameter for the specified LogForward.',
      successDescription: 'All Log Targets replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(LogTargetsSchema),
  getServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/log_forwards/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Return one Log Target',
      description: 'Returns one Log Target configuration by its index in the specified LogForward.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(LogTargetSchema),
  postServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/log_forwards/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Add a new Log Target',
      description: 'Adds a new Log Target of the specified type in the specified LogForward.',
      successStatus: 201,
      successDescription: 'Log Target created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address?': type('string').and(/^[^\s]+$/),
        'facility?': type.enumerated(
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
        ),
        'format?': type(
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
        ),
        'global?': type('boolean'),
        'length?': type('number.integer'),
        'level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe(
            'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          ),
        'metadata?': type({ '[string]': type({}) }),
        'minlevel?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'nolog?': type('boolean'),
        'profile?': type('string'),
        'sample_range?': type('string'),
        'sample_size?': type('number.integer'),
      }),
    )
    .output(LogTargetSchema),
  putServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/log_forwards/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Replace a Log Target',
      description: 'Replaces a Log Target configuration by its index in the specified LogForward.',
      successDescription: 'Log Target replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address?': type('string').and(/^[^\s]+$/),
        'facility?': type.enumerated(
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
        ),
        'format?': type(
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
        ),
        'global?': type('boolean'),
        'length?': type('number.integer'),
        'level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe(
            'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          ),
        'metadata?': type({ '[string]': type({}) }),
        'minlevel?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'nolog?': type('boolean'),
        'profile?': type('string'),
        'sample_range?': type('string'),
        'sample_size?': type('number.integer'),
      }),
    )
    .output(LogTargetSchema),
  deleteServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/log_forwards/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Delete a Log Target',
      description: 'Deletes a Log Target configuration by its index from the specified LogForward.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationLogProfiles: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/log_profiles',
      tags: ['LogProfile'],
      summary: 'Return an array of log profiles',
      description: 'Returns an array of all configured log profiles.',
      successDescription: 'Successful operation',
    })
    .input(type({ 'transaction_id?': type('string') }))
    .output(LogProfilesSchema),
  postServicesHaproxyConfigurationLogProfiles: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/log_profiles',
      tags: ['LogProfile'],
      summary: 'Add a log profile',
      description: 'Adds a new log profile to the configuration file.',
      successStatus: 201,
      successDescription: 'Log profile created',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'log_tag?': type('string').describe(
          'Override syslog log tag set by other "log-tag" directives.',
        ),
        'metadata?': type({ '[string]': type({}) }),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Name of the logging profile.'),
        'steps?': LogProfileStepsSchema,
      }),
    )
    .output(LogProfileSchema),
  getServicesHaproxyConfigurationLogProfilesName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/log_profiles/{name}',
      tags: ['LogProfile'],
      summary: 'Return a log profile',
      description: 'Returns one log profile configuration by its name.',
      successDescription: 'Successful operation',
    })
    .input(type({ name: type('string'), 'transaction_id?': type('string') }))
    .output(LogProfileSchema),
  putServicesHaproxyConfigurationLogProfilesName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/log_profiles/{name}',
      tags: ['LogProfile'],
      summary: 'Replace a log profile',
      description: 'Replaces a log profile configuration by its name.',
      successDescription: 'Log profile replaced',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'log_tag?': type('string').describe(
          'Override syslog log tag set by other "log-tag" directives.',
        ),
        'metadata?': type({ '[string]': type({}) }),
        'steps?': LogProfileStepsSchema,
      }),
    )
    .output(LogProfileSchema),
  deleteServicesHaproxyConfigurationLogProfilesName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/log_profiles/{name}',
      tags: ['LogProfile'],
      summary: 'Delete a log profile',
      description: 'Deletes a log profile from the configuration by its name.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationLoggersSections: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/loggers_sections',
      tags: ['LoggersSection'],
      summary: 'Return an array of loggers sections',
      description: 'Returns an array of all configured loggers sections.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(LoggersSectionsSchema),
  postServicesHaproxyConfigurationLoggersSections: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/loggers_sections',
      tags: ['LoggersSection'],
      summary: 'Add a loggers section',
      description: 'Adds a new loggers section to the configuration file.',
      successStatus: 201,
      successDescription: 'Loggers section created',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(LoggersSectionSchema),
  getServicesHaproxyConfigurationLoggersSectionsName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/loggers_sections/{name}',
      tags: ['LoggersSection'],
      summary: 'Return a loggers section',
      description: 'Returns one loggers section configuration by its name.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(LoggersSectionSchema),
  putServicesHaproxyConfigurationLoggersSectionsName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/loggers_sections/{name}',
      tags: ['LoggersSection'],
      summary: 'Replace a loggers section',
      description: 'Replaces a loggers section configuration by its name.',
      successDescription: 'Loggers section replaced',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(LoggersSectionSchema),
  deleteServicesHaproxyConfigurationLoggersSectionsName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/loggers_sections/{name}',
      tags: ['LoggersSection'],
      summary: 'Delete a loggers section',
      description: 'Deletes a loggers section from the configuration by its name.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationLoggersSectionsParentNameLogTargets: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/loggers_sections/{parent_name}/log_targets',
      tags: ['LogTarget'],
      summary: 'Return an array of all Log Targets',
      description: 'Returns all Log Targets that are configured in specified LoggersSection.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(LogTargetsSchema),
  putServicesHaproxyConfigurationLoggersSectionsParentNameLogTargets: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/loggers_sections/{parent_name}/log_targets',
      tags: ['LogTarget'],
      summary: 'Replace a Log Target list',
      description:
        'Replaces a whole list of Log Targets with the list given in parameter for the specified LoggersSection.',
      successDescription: 'All Log Targets replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(LogTargetsSchema),
  getServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/loggers_sections/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Return one Log Target',
      description:
        'Returns one Log Target configuration by its index in the specified LoggersSection.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(LogTargetSchema),
  postServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/loggers_sections/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Add a new Log Target',
      description: 'Adds a new Log Target of the specified type in the specified LoggersSection.',
      successStatus: 201,
      successDescription: 'Log Target created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address?': type('string').and(/^[^\s]+$/),
        'facility?': type.enumerated(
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
        ),
        'format?': type(
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
        ),
        'global?': type('boolean'),
        'length?': type('number.integer'),
        'level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe(
            'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          ),
        'metadata?': type({ '[string]': type({}) }),
        'minlevel?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'nolog?': type('boolean'),
        'profile?': type('string'),
        'sample_range?': type('string'),
        'sample_size?': type('number.integer'),
      }),
    )
    .output(LogTargetSchema),
  putServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/loggers_sections/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Replace a Log Target',
      description:
        'Replaces a Log Target configuration by its index in the specified LoggersSection.',
      successDescription: 'Log Target replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address?': type('string').and(/^[^\s]+$/),
        'facility?': type.enumerated(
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
        ),
        'format?': type(
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
        ),
        'global?': type('boolean'),
        'length?': type('number.integer'),
        'level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe(
            'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          ),
        'metadata?': type({ '[string]': type({}) }),
        'minlevel?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'nolog?': type('boolean'),
        'profile?': type('string'),
        'sample_range?': type('string'),
        'sample_size?': type('number.integer'),
      }),
    )
    .output(LogTargetSchema),
  deleteServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/loggers_sections/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Delete a Log Target',
      description:
        'Deletes a Log Target configuration by its index from the specified LoggersSection.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationMailerEntries: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/mailer_entries',
      tags: ['MailerEntry'],
      summary: 'Return an array of mailer entries',
      description:
        'Returns an array of all mailer entries belonging to the specified mailers section.',
      deprecated: true,
      successDescription: 'Successful operation',
    })
    .input(type({ mailers_section: type('string'), 'transaction_id?': type('string') }))
    .output(MailerEntriesSchema),
  postServicesHaproxyConfigurationMailerEntries: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/mailer_entries',
      tags: ['MailerEntry'],
      summary: 'Add a mailer entry',
      description: 'Adds a new mailer entry to the specified mailers section.',
      deprecated: true,
      successStatus: 201,
      successDescription: 'Mailer entry created',
    })
    .input(
      type({
        mailers_section: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        address: type('string').and(/^\S+$/),
        'metadata?': type({ '[string]': type({}) }),
        name: type('string').and(/^[A-Za-z0-9-_${}"]+$/),
        port: type('number.integer >= 1 & number.integer <= 65535'),
      }),
    )
    .output(MailerEntrySchema),
  getServicesHaproxyConfigurationMailerEntriesName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/mailer_entries/{name}',
      tags: ['MailerEntry'],
      summary: 'Return a mailer entry',
      description: 'Returns one mailer entry from the specified mailers section by name.',
      deprecated: true,
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        mailers_section: type('string'),
        'transaction_id?': type('string'),
      }),
    )
    .output(MailerEntrySchema),
  putServicesHaproxyConfigurationMailerEntriesName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/mailer_entries/{name}',
      tags: ['MailerEntry'],
      summary: 'Replace a mailer entry',
      description: 'Replaces a mailer entry in the specified mailers section by name.',
      deprecated: true,
      successDescription: 'Mailer entry replaced',
    })
    .input(
      type({
        name: type('string'),
        mailers_section: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        address: type('string').and(/^\S+$/),
        'metadata?': type({ '[string]': type({}) }),
        port: type('number.integer >= 1 & number.integer <= 65535'),
      }),
    )
    .output(MailerEntrySchema),
  deleteServicesHaproxyConfigurationMailerEntriesName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/mailer_entries/{name}',
      tags: ['MailerEntry'],
      summary: 'Delete a mailer entry',
      description: 'Deletes a mailer entry from the specified mailers section by name.',
      deprecated: true,
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        mailers_section: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationMailersSection: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/mailers_section',
      tags: ['Mailers'],
      summary: 'Return an array of mailers sections',
      description: 'Returns an array of all configured mailers sections.',
      deprecated: true,
      successDescription: 'Successful operation',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(MailersSectionsSchema),
  postServicesHaproxyConfigurationMailersSection: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/mailers_section',
      tags: ['Mailers'],
      summary: 'Add a mailers section',
      description: 'Adds a new mailers section to the configuration file.',
      deprecated: true,
      successStatus: 201,
      successDescription: 'Mailers section created',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(MailersSectionSchema),
  getServicesHaproxyConfigurationMailersSectionName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/mailers_section/{name}',
      tags: ['Mailers'],
      summary: 'Return a mailers section',
      description: 'Returns one mailers section configuration by its name.',
      deprecated: true,
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(MailersSectionSchema),
  putServicesHaproxyConfigurationMailersSectionName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/mailers_section/{name}',
      tags: ['Mailers'],
      summary: 'Replace a mailers section',
      description: 'Replaces a mailers section configuration by its name.',
      deprecated: true,
      successDescription: 'Mailers section replaced',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(MailersSectionSchema),
  deleteServicesHaproxyConfigurationMailersSectionName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/mailers_section/{name}',
      tags: ['Mailers'],
      summary: 'Delete a mailers section',
      description: 'Deletes a mailers section from the configuration by its name.',
      deprecated: true,
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationNameservers: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/nameservers',
      tags: ['Nameserver'],
      summary: 'Return an array of nameservers',
      description: 'Returns an array of all nameservers belonging to the specified resolver.',
      successDescription: 'Successful operation',
    })
    .input(type({ resolver: type('string'), 'transaction_id?': type('string') }))
    .output(NameserversSchema),
  postServicesHaproxyConfigurationNameservers: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/nameservers',
      tags: ['Nameserver'],
      summary: 'Add a nameserver',
      description: 'Adds a new nameserver to the specified resolver.',
      successStatus: 201,
      successDescription: 'Nameserver created',
    })
    .input(
      type({
        resolver: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        address: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        name: type('string').and(/^[A-Za-z0-9-_.:${}"]+$/),
        'port?': type('number.integer >= 1 & number.integer <= 65535 | null'),
      }),
    )
    .output(NameserverSchema),
  getServicesHaproxyConfigurationNameserversName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/nameservers/{name}',
      tags: ['Nameserver'],
      summary: 'Return a nameserver',
      description: 'Returns one nameserver from the specified resolver by name.',
      successDescription: 'Successful operation',
    })
    .input(
      type({ name: type('string'), resolver: type('string'), 'transaction_id?': type('string') }),
    )
    .output(NameserverSchema),
  putServicesHaproxyConfigurationNameserversName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/nameservers/{name}',
      tags: ['Nameserver'],
      summary: 'Replace a nameserver',
      description: 'Replaces a nameserver in the specified resolver by name.',
      successDescription: 'Nameserver replaced',
    })
    .input(
      type({
        name: type('string'),
        resolver: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        address: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'port?': type('number.integer >= 1 & number.integer <= 65535 | null'),
      }),
    )
    .output(NameserverSchema),
  deleteServicesHaproxyConfigurationNameserversName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/nameservers/{name}',
      tags: ['Nameserver'],
      summary: 'Delete a nameserver',
      description: 'Deletes a nameserver from the specified resolver by name.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        resolver: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationPeerEntries: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/peer_entries',
      tags: ['PeerEntry'],
      summary: 'Return an array of peer entries',
      description: 'Returns an array of all peer entries belonging to the specified peer section.',
      successDescription: 'Successful operation',
    })
    .input(type({ peer_section: type('string'), 'transaction_id?': type('string') }))
    .output(PeerEntriesSchema),
  postServicesHaproxyConfigurationPeerEntries: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/peer_entries',
      tags: ['PeerEntry'],
      summary: 'Add a peer entry',
      description: 'Adds a new peer entry to the specified peer section.',
      successStatus: 201,
      successDescription: 'Peer entry created',
    })
    .input(
      type({
        peer_section: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        address: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        name: type('string').and(/^[A-Za-z0-9-_.:${}"]+$/),
        port: type('number.integer >= 1 & number.integer <= 65535 | null'),
        'shard?': type('number.integer'),
      }),
    )
    .output(PeerEntrySchema),
  getServicesHaproxyConfigurationPeerEntriesName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/peer_entries/{name}',
      tags: ['PeerEntry'],
      summary: 'Return a peer entry',
      description: 'Returns one peer entry from the specified peer section by name.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        peer_section: type('string'),
        'transaction_id?': type('string'),
      }),
    )
    .output(PeerEntrySchema),
  putServicesHaproxyConfigurationPeerEntriesName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/peer_entries/{name}',
      tags: ['PeerEntry'],
      summary: 'Replace a peer entry',
      description: 'Replaces a peer entry in the specified peer section by name.',
      successDescription: 'Peer entry replaced',
    })
    .input(
      type({
        name: type('string'),
        peer_section: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        address: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        port: type('number.integer >= 1 & number.integer <= 65535 | null'),
        'shard?': type('number.integer'),
      }),
    )
    .output(PeerEntrySchema),
  deleteServicesHaproxyConfigurationPeerEntriesName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/peer_entries/{name}',
      tags: ['PeerEntry'],
      summary: 'Delete a peer entry',
      description: 'Deletes a peer entry from the specified peer section by name.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        peer_section: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationPeerSection: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/peer_section',
      tags: ['Peer'],
      summary: 'Return an array of peer sections',
      description: 'Returns an array of all configured peer sections.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(PeerSectionsSchema),
  postServicesHaproxyConfigurationPeerSection: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/peer_section',
      tags: ['Peer'],
      summary: 'Add a peer section',
      description: 'Adds a new peer section to the configuration file.',
      successStatus: 201,
      successDescription: 'Peer section created',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(PeerSectionSchema),
  getServicesHaproxyConfigurationPeerSectionName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/peer_section/{name}',
      tags: ['Peer'],
      summary: 'Return a peer section',
      description: 'Returns one peer section configuration by its name.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(PeerSectionSchema),
  deleteServicesHaproxyConfigurationPeerSectionName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/peer_section/{name}',
      tags: ['Peer'],
      summary: 'Delete a peer section',
      description: 'Deletes a peer section from the configuration by its name.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationPeersParentNameBinds: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/peers/{parent_name}/binds',
      tags: ['Bind'],
      summary: 'Return an array of binds',
      description: 'Returns all binds that are configured in specified Peer.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(BindsSchema),
  postServicesHaproxyConfigurationPeersParentNameBinds: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/peers/{parent_name}/binds',
      tags: ['Bind'],
      summary: 'Add a new bind',
      description: 'Adds a new bind in the specified Peer.',
      successStatus: 201,
      successDescription: 'Bind created',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(BindSchema),
  getServicesHaproxyConfigurationPeersParentNameBindsName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/peers/{parent_name}/binds/{name}',
      tags: ['Bind'],
      summary: 'Return one bind',
      description: 'Returns one bind configuration by its name in the specified Peer.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(BindSchema),
  putServicesHaproxyConfigurationPeersParentNameBindsName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/peers/{parent_name}/binds/{name}',
      tags: ['Bind'],
      summary: 'Replace a bind',
      description: 'Replaces a bind configuration by its name in the specified Peer.',
      successDescription: 'Bind replaced',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(BindSchema),
  deleteServicesHaproxyConfigurationPeersParentNameBindsName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/peers/{parent_name}/binds/{name}',
      tags: ['Bind'],
      summary: 'Delete a bind',
      description: 'Deletes a bind configuration by its name from the specified Peer.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationPeersParentNameLogTargets: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/peers/{parent_name}/log_targets',
      tags: ['LogTarget'],
      summary: 'Return an array of all Log Targets',
      description: 'Returns all Log Targets that are configured in specified Peer.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(LogTargetsSchema),
  putServicesHaproxyConfigurationPeersParentNameLogTargets: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/peers/{parent_name}/log_targets',
      tags: ['LogTarget'],
      summary: 'Replace a Log Target list',
      description:
        'Replaces a whole list of Log Targets with the list given in parameter for the specified Peer.',
      successDescription: 'All Log Targets replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(LogTargetsSchema),
  getServicesHaproxyConfigurationPeersParentNameLogTargetsIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/peers/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Return one Log Target',
      description: 'Returns one Log Target configuration by its index in the specified Peer.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(LogTargetSchema),
  postServicesHaproxyConfigurationPeersParentNameLogTargetsIndex: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/peers/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Add a new Log Target',
      description: 'Adds a new Log Target of the specified type in the specified Peer.',
      successStatus: 201,
      successDescription: 'Log Target created',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address?': type('string').and(/^[^\s]+$/),
        'facility?': type.enumerated(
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
        ),
        'format?': type(
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
        ),
        'global?': type('boolean'),
        'length?': type('number.integer'),
        'level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe(
            'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          ),
        'metadata?': type({ '[string]': type({}) }),
        'minlevel?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'nolog?': type('boolean'),
        'profile?': type('string'),
        'sample_range?': type('string'),
        'sample_size?': type('number.integer'),
      }),
    )
    .output(LogTargetSchema),
  putServicesHaproxyConfigurationPeersParentNameLogTargetsIndex: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/peers/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Replace a Log Target',
      description: 'Replaces a Log Target configuration by its index in the specified Peer.',
      successDescription: 'Log Target replaced',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address?': type('string').and(/^[^\s]+$/),
        'facility?': type.enumerated(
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
        ),
        'format?': type(
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
        ),
        'global?': type('boolean'),
        'length?': type('number.integer'),
        'level?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe(
            'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
          ),
        'metadata?': type({ '[string]': type({}) }),
        'minlevel?': type(
          "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
        ),
        'nolog?': type('boolean'),
        'profile?': type('string'),
        'sample_range?': type('string'),
        'sample_size?': type('number.integer'),
      }),
    )
    .output(LogTargetSchema),
  deleteServicesHaproxyConfigurationPeersParentNameLogTargetsIndex: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/peers/{parent_name}/log_targets/{index}',
      tags: ['LogTarget'],
      summary: 'Delete a Log Target',
      description: 'Deletes a Log Target configuration by its index from the specified Peer.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationPeersParentNameServers: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/peers/{parent_name}/servers',
      tags: ['Server'],
      summary: 'Return an array of servers',
      description: 'Returns all servers that are configured in specified Peer.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(ServersSchema),
  postServicesHaproxyConfigurationPeersParentNameServers: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/peers/{parent_name}/servers',
      tags: ['Server'],
      summary: 'Add a new server',
      description: 'Adds a new server in the specified Peer.',
      successStatus: 201,
      successDescription: 'Server created',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ServerSchema),
  getServicesHaproxyConfigurationPeersParentNameServersName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/peers/{parent_name}/servers/{name}',
      tags: ['Server'],
      summary: 'Return one server',
      description: 'Returns one server configuration by its name in the specified Peer.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(ServerSchema),
  putServicesHaproxyConfigurationPeersParentNameServersName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/peers/{parent_name}/servers/{name}',
      tags: ['Server'],
      summary: 'Replace a server',
      description: 'Replaces a server configuration by its name in the specified Peer.',
      successDescription: 'Server replaced',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ServerSchema),
  deleteServicesHaproxyConfigurationPeersParentNameServersName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/peers/{parent_name}/servers/{name}',
      tags: ['Server'],
      summary: 'Delete a server',
      description: 'Deletes a server configuration by its name from the specified Peer.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationPeersParentNameTables: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/peers/{parent_name}/tables',
      tags: ['Table'],
      summary: 'Return an array of tables',
      description: 'Returns all tables that are configured in specified peers section.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(TablesSchema),
  postServicesHaproxyConfigurationPeersParentNameTables: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/peers/{parent_name}/tables',
      tags: ['Table'],
      summary: 'Add a new table',
      description: 'Adds a new table in the specified peers section.',
      successStatus: 201,
      successDescription: 'Table created',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expire?': type(type('string').and(/^\d+(ms|s|m|h|d)?$/)).or('null'),
        'metadata?': type({ '[string]': type({}) }),
        name: type('string'),
        'no_purge?': type('boolean'),
        'recv_only?': type('boolean'),
        'size?': type('string').and(/^\d+(k|K|m|M|g|G)?$/),
        'store?': type('string'),
        'type?': type("'ip' | 'integer' | 'string' | 'binary'"),
        'type_len?': type('number.integer | null'),
        'write_to?': type('string | null'),
      }),
    )
    .output(TableSchema),
  getServicesHaproxyConfigurationPeersParentNameTablesName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/peers/{parent_name}/tables/{name}',
      tags: ['Table'],
      summary: 'Return one table',
      description: 'Returns one table configuration by its name in the specified peers section.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(TableSchema),
  putServicesHaproxyConfigurationPeersParentNameTablesName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/peers/{parent_name}/tables/{name}',
      tags: ['Table'],
      summary: 'Replace a table',
      description: 'Replaces a table configuration by its name in the specified peers section.',
      successDescription: 'Table replaced',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expire?': type(type('string').and(/^\d+(ms|s|m|h|d)?$/)).or('null'),
        'metadata?': type({ '[string]': type({}) }),
        'no_purge?': type('boolean'),
        'recv_only?': type('boolean'),
        'size?': type('string').and(/^\d+(k|K|m|M|g|G)?$/),
        'store?': type('string'),
        'type?': type("'ip' | 'integer' | 'string' | 'binary'"),
        'type_len?': type('number.integer | null'),
        'write_to?': type('string | null'),
      }),
    )
    .output(TableSchema),
  deleteServicesHaproxyConfigurationPeersParentNameTablesName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/peers/{parent_name}/tables/{name}',
      tags: ['Table'],
      summary: 'Delete a table',
      description: 'Deletes a table configuration by its name from the specified peers section.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationRaw: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/raw',
      tags: ['Configuration'],
      summary: 'Return HAProxy configuration as a plain text',
      description: 'Returns HAProxy configuration file in plain text format.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  postServicesHaproxyConfigurationRaw: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/raw',
      tags: ['Configuration'],
      summary: 'Push new haproxy configuration',
      description: 'Push a new haproxy configuration file in plain text format.',
      successStatus: 201,
      successDescription: 'New HAProxy configuration pushed',
    })
    .input(
      type({
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'skip_version?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'skip_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'only_validate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationResolvers: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/resolvers',
      tags: ['Resolver'],
      summary: 'Return an array of resolvers',
      description: 'Returns an array of all configured resolvers.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ResolversSchema),
  postServicesHaproxyConfigurationResolvers: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/resolvers',
      tags: ['Resolver'],
      summary: 'Add a resolver',
      description: 'Adds a new resolver to the configuration file.',
      successStatus: 201,
      successDescription: 'Resolver created',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ResolverSchema),
  getServicesHaproxyConfigurationResolversName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/resolvers/{name}',
      tags: ['Resolver'],
      summary: 'Return a resolver',
      description: 'Returns one resolver configuration by its name.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ResolverSchema),
  putServicesHaproxyConfigurationResolversName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/resolvers/{name}',
      tags: ['Resolver'],
      summary: 'Replace a resolver',
      description: 'Replaces a resolver configuration by its name.',
      successDescription: 'Resolver replaced',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ResolverSchema),
  deleteServicesHaproxyConfigurationResolversName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/resolvers/{name}',
      tags: ['Resolver'],
      summary: 'Delete a resolver',
      description: 'Deletes a resolver from the configuration by its name.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationRings: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/rings',
      tags: ['Ring'],
      summary: 'Return an array of rings',
      description: 'Returns an array of all configured rings.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(RingsSchema),
  postServicesHaproxyConfigurationRings: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/rings',
      tags: ['Ring'],
      summary: 'Add a ring',
      description: 'Adds a new ring to the configuration file.',
      successStatus: 201,
      successDescription: 'Ring created',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(RingSchema),
  getServicesHaproxyConfigurationRingsName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/rings/{name}',
      tags: ['Ring'],
      summary: 'Return a ring',
      description: 'Returns one ring configuration by its name.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(RingSchema),
  putServicesHaproxyConfigurationRingsName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/rings/{name}',
      tags: ['Ring'],
      summary: 'Replace a ring',
      description: 'Replaces a ring configuration by its name.',
      successDescription: 'Ring replaced',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(RingSchema),
  deleteServicesHaproxyConfigurationRingsName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/rings/{name}',
      tags: ['Ring'],
      summary: 'Delete a ring',
      description: 'Deletes a ring from the configuration by its name.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationRingsParentNameServers: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/rings/{parent_name}/servers',
      tags: ['Server'],
      summary: 'Return an array of servers',
      description: 'Returns all servers that are configured in specified Ring.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(ServersSchema),
  postServicesHaproxyConfigurationRingsParentNameServers: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/rings/{parent_name}/servers',
      tags: ['Server'],
      summary: 'Add a new server',
      description: 'Adds a new server in the specified Ring.',
      successStatus: 201,
      successDescription: 'Server created',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ServerSchema),
  getServicesHaproxyConfigurationRingsParentNameServersName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/rings/{parent_name}/servers/{name}',
      tags: ['Server'],
      summary: 'Return one server',
      description: 'Returns one server configuration by its name in the specified Ring.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(ServerSchema),
  putServicesHaproxyConfigurationRingsParentNameServersName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/rings/{parent_name}/servers/{name}',
      tags: ['Server'],
      summary: 'Replace a server',
      description: 'Replaces a server configuration by its name in the specified Ring.',
      successDescription: 'Server replaced',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ServerSchema),
  deleteServicesHaproxyConfigurationRingsParentNameServersName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/rings/{parent_name}/servers/{name}',
      tags: ['Server'],
      summary: 'Delete a server',
      description: 'Deletes a server configuration by its name from the specified Ring.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationTraces: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/traces',
      tags: ['Traces'],
      summary: 'Return the traces configuration',
      description: 'Return the traces section contents.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(TracesSchema),
  postServicesHaproxyConfigurationTraces: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/traces',
      tags: ['Traces'],
      summary: 'Add a traces configuration',
      description: 'Create the traces section.',
      successStatus: 201,
      successDescription: 'Traces configuration created',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'entries?': TraceEntriesSchema,
        'metadata?': type({ '[string]': type({}) }),
      }),
    )
    .output(TracesSchema),
  putServicesHaproxyConfigurationTraces: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/traces',
      tags: ['Traces'],
      summary: 'Replace the traces configuration',
      description: 'Replace the traces section contents',
      successDescription: 'Traces configuration replaced',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'entries?': TraceEntriesSchema,
        'metadata?': type({ '[string]': type({}) }),
      }),
    )
    .output(TracesSchema),
  deleteServicesHaproxyConfigurationTraces: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/traces',
      tags: ['Traces'],
      summary: 'Delete the traces configuration',
      description: 'Delete the whole traces section.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  postServicesHaproxyConfigurationTracesEntries: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/traces/entries',
      tags: ['Traces'],
      summary: 'Add a new trace entry',
      description:
        'Adds a new trace entry into the traces section. The traces section will be created if needed.',
      successStatus: 201,
      successDescription: 'Trace entry created',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metadata?': type({ '[string]': type({}) }),
        trace: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Trace parameters'),
      }),
    )
    .output(TraceEntrySchema),
  deleteServicesHaproxyConfigurationTracesEntries: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/traces/entries',
      tags: ['Traces'],
      summary: 'Delete a trace entry',
      description: 'Deletes a trace entry from the traces section.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metadata?': type({ '[string]': type({}) }),
        trace: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Trace parameters'),
      }),
    ),
  getServicesHaproxyConfigurationUserlists: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/userlists',
      tags: ['Userlist'],
      summary: 'Return an array of userlists',
      description: 'Returns an array of all configured userlists.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(UserlistsSchema),
  postServicesHaproxyConfigurationUserlists: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/userlists',
      tags: ['Userlist'],
      summary: 'Add a userlist',
      description: 'Adds a new userlist to the configuration file.',
      successStatus: 201,
      successDescription: 'Userlist created',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(UserlistSchema),
  getServicesHaproxyConfigurationUserlistsName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/userlists/{name}',
      tags: ['Userlist'],
      summary: 'Return a userlist',
      description: 'Returns one userlist configuration by its name.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(UserlistSchema),
  deleteServicesHaproxyConfigurationUserlistsName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/userlists/{name}',
      tags: ['Userlist'],
      summary: 'Delete a userlist',
      description: 'Deletes a userlist from the configuration by its name.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationUsers: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/users',
      tags: ['User'],
      summary: 'Return an array of users',
      description: 'Returns an array of all users belonging to the specified userlist.',
      successDescription: 'Successful operation',
    })
    .input(type({ userlist: type('string'), 'transaction_id?': type('string') }))
    .output(UsersSchema),
  postServicesHaproxyConfigurationUsers: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/configuration/users',
      tags: ['User'],
      summary: 'Add a user',
      description: 'Adds a new user to the specified userlist.',
      successStatus: 201,
      successDescription: 'User created',
    })
    .input(
      type({
        userlist: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'groups?': type('string'),
        'metadata?': type({ '[string]': type({}) }),
        password: type('string'),
        secure_password: type('boolean'),
        username: type('string').and(/^[A-Za-z0-9-_.:${}"]+$/),
      }),
    )
    .output(UserSchema),
  getServicesHaproxyConfigurationUsersUsername: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/users/{username}',
      tags: ['User'],
      summary: 'Return a user',
      description: 'Returns one user from the specified userlist by username.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        username: type('string'),
        userlist: type('string'),
        'transaction_id?': type('string'),
      }),
    )
    .output(UserSchema),
  putServicesHaproxyConfigurationUsersUsername: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/configuration/users/{username}',
      tags: ['User'],
      summary: 'Replace a user',
      description: 'Replaces a user in the specified userlist by username.',
      successDescription: 'User replaced',
    })
    .input(
      type({
        username: type('string'),
        userlist: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'groups?': type('string'),
        'metadata?': type({ '[string]': type({}) }),
        password: type('string'),
        secure_password: type('boolean'),
      }),
    )
    .output(UserSchema),
  deleteServicesHaproxyConfigurationUsersUsername: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/configuration/users/{username}',
      tags: ['User'],
      summary: 'Delete a user',
      description: 'Deletes a user from the specified userlist by username.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        username: type('string'),
        userlist: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyConfigurationVersion: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/configuration/version',
      tags: ['Configuration'],
      summary: 'Return HAProxy configuration version',
      description: 'Returns the current HAProxy configuration file version.',
      successDescription: 'Successful operation',
    })
    .input(type({ 'transaction_id?': type('string') }))
    .output(type('number.integer')),
  getServicesHaproxyReloads: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/reloads',
      tags: ['Reloads'],
      summary: 'Return list of HAProxy Reloads.',
      description: 'Returns a list of HAProxy reloads.',
      successDescription: 'Success',
    })
    .output(ReloadsSchema),
  getServicesHaproxyReloadsId: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/reloads/{id}',
      tags: ['Reloads'],
      summary: 'Return one HAProxy reload status',
      description: 'Returns one HAProxy reload status.',
      successDescription: 'Successful operation',
    })
    .input(type({ id: type('string').and(/^\d{4}-\d{2}-\d{2}-\d+$/) }))
    .output(ReloadSchema),
  getServicesHaproxyRuntime: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime',
      tags: ['Discovery'],
      summary: 'Return list of HAProxy advanced runtime endpoints',
      description:
        'Returns a list of endpoints to be used for advanced runtime settings of HAProxy objects.',
      successDescription: 'Success',
    })
    .output(EndpointsSchema),
  getServicesHaproxyRuntimeAcls: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/acls',
      tags: ['ACL Runtime'],
      summary: 'Return an array of all ACL files',
      description: 'Returns all ACL files using the runtime socket.',
      successDescription: 'Successful operation',
    })
    .output(AclFilesSchema),
  getServicesHaproxyRuntimeAclsId: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/acls/{id}',
      tags: ['ACL Runtime'],
      summary: 'Return an ACL file',
      description: 'Returns an ACL file by id using the runtime socket.',
      successDescription: 'Successful operation',
    })
    .input(type({ id: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(AclFileSchema),
  getServicesHaproxyRuntimeAclsParentNameEntries: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/acls/{parent_name}/entries',
      tags: ['ACL Runtime'],
      summary: 'Return ACL entries',
      description: 'Returns an ACL runtime setting using the runtime socket.',
      successDescription: 'Successful operation',
    })
    .input(type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(AclFilesEntriesSchema),
  postServicesHaproxyRuntimeAclsParentNameEntries: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/runtime/acls/{parent_name}/entries',
      tags: ['ACL Runtime'],
      summary: 'Add entry to an ACL file',
      description: 'Adds an entry into the ACL file using the runtime socket.',
      successStatus: 201,
      successDescription: 'ACL entry created',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'id?': type('string'),
        'value?': type('string'),
      }),
    )
    .output(AclFileEntrySchema),
  putServicesHaproxyRuntimeAclsParentNameEntries: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/runtime/acls/{parent_name}/entries',
      tags: ['ACL Runtime'],
      summary: 'Add a new ACL payload',
      description: 'Adds a new ACL payload.',
      successStatus: 201,
      successDescription: 'ACL payload added',
    })
    .input(type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(AclFilesEntriesSchema),
  getServicesHaproxyRuntimeAclsParentNameEntriesId: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/acls/{parent_name}/entries/{id}',
      tags: ['ACL Runtime'],
      summary: 'Return an ACL entry',
      description: 'Returns the ACL entry by its ID using the runtime socket.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        id: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    )
    .output(AclFileEntrySchema),
  deleteServicesHaproxyRuntimeAclsParentNameEntriesId: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/runtime/acls/{parent_name}/entries/{id}',
      tags: ['ACL Runtime'],
      summary: 'Delete an ACL entry',
      description: 'Deletes the entry from the ACL by its value using the runtime socket.',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        id: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
  getServicesHaproxyRuntimeAcme: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/acme',
      tags: ['AcmeRuntime'],
      summary: 'ACME Status',
      description: 'Returns the status of each managed ACME certificate.',
      successDescription: 'Successful operation',
    })
    .output(AcmeStatusSchema),
  putServicesHaproxyRuntimeAcme: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/runtime/acme',
      tags: ['AcmeRuntime'],
      summary: 'Renew ACME certificate',
      description: 'Force renewal of an ACME certificate.',
      successDescription: 'Operation started',
    })
    .input(type({ certificate: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
  getServicesHaproxyRuntimeBackendsParentNameServers: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/backends/{parent_name}/servers',
      tags: ['Server'],
      summary: "Return an array of runtime servers' settings",
      description: "Returns an array of all servers' runtime settings.",
      successDescription: 'Successful operation',
    })
    .input(type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(RuntimeServersSchema),
  postServicesHaproxyRuntimeBackendsParentNameServers: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/runtime/backends/{parent_name}/servers',
      tags: ['Server'],
      summary: 'Adds a new server to a backend',
      description: 'Adds a new server to the specified backend',
      successStatus: 201,
      successDescription: 'Server added',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'address?': type('string').and(/^[^\s]+$/),
        'agent-addr?': type('string').and(/^[^\s]+$/),
        'agent-check?': type("'enabled' | 'disabled'"),
        'agent-inter?': type('number.integer >= 0 | null'),
        'agent-port?': type('number.integer >= 1 & number.integer <= 65535 | null'),
        'agent-send?': type('string'),
        'allow_0rtt?': type('boolean'),
        'alpn?': type('string').and(/^[^\s]+$/),
        'backup?': type("'enabled' | 'disabled'"),
        'check?': type("'enabled' | 'disabled'"),
        'check-send-proxy?': type("'enabled' | 'disabled'"),
        'check-sni?': type('string').and(/^[^\s]+$/),
        'check-ssl?': type("'enabled' | 'disabled'"),
        'check_alpn?': type('string').and(/^[^\s]+$/),
        'check_proto?': type('string').and(/^[^\s]+$/),
        'check_via_socks4?': type("'enabled' | 'disabled'"),
        'ciphers?': type('string'),
        'ciphersuites?': type('string'),
        'crl_file?': type('string'),
        'downinter?': type('number.integer >= 0 | null'),
        'error_limit?': type('number.integer | null'),
        'fall?': type('number.integer | null'),
        'fastinter?': type('number.integer >= 0 | null'),
        'force_sslv3?': type("'enabled' | 'disabled'"),
        'force_tlsv10?': type("'enabled' | 'disabled'"),
        'force_tlsv11?': type("'enabled' | 'disabled'"),
        'force_tlsv12?': type("'enabled' | 'disabled'"),
        'force_tlsv13?': type("'enabled' | 'disabled'"),
        'health_check_address?': type('string').and(/^[^\s]+$/),
        'health_check_port?': type('number.integer >= 1 & number.integer <= 65535 | null'),
        'id?': type('string'),
        'inter?': type('number.integer >= 0 | null'),
        'maintenance?': type("'enabled' | 'disabled'"),
        'maxconn?': type('number.integer | null'),
        'maxqueue?': type('number.integer | null'),
        'minconn?': type('number.integer | null'),
        'name?': type('string'),
        'no_sslv3?': type("'enabled' | 'disabled'"),
        'no_tlsv10?': type("'enabled' | 'disabled'"),
        'no_tlsv11?': type("'enabled' | 'disabled'"),
        'no_tlsv12?': type("'enabled' | 'disabled'"),
        'no_tlsv13?': type("'enabled' | 'disabled'"),
        'npn?': type('string'),
        'observe?': type("'layer4' | 'layer7'"),
        'on-error?': type("'fastinter' | 'fail-check' | 'sudden-death' | 'mark-down'"),
        'on-marked-down?': type("'shutdown-sessions'"),
        'on-marked-up?': type("'shutdown-backup-sessions'"),
        'pool_low_conn?': type('number.integer | null'),
        'pool_max_conn?': type('number.integer | null'),
        'pool_purge_delay?': type('number.integer >= 0 | null'),
        'port?': type('number.integer >= 1 & number.integer <= 65535 | null'),
        'proto?': type('string').and(/^[^\s]+$/),
        'proxy-v2-options?': type(
          "'authority' | 'cert-cn' | 'cert-key' | 'cert-sig' | 'crc32c' | 'ssl' | 'ssl-cipher' | 'unique-id'",
        ).array(),
        'rise?': type('number.integer | null'),
        'send-proxy?': type("'enabled' | 'disabled'"),
        'send-proxy-v2?': type("'enabled' | 'disabled'"),
        'send_proxy_v2_ssl?': type("'enabled' | 'disabled'"),
        'send_proxy_v2_ssl_cn?': type("'enabled' | 'disabled'"),
        'slowstart?': type('number.integer >= 0 | null'),
        'sni?': type('string').and(/^[^\s]+$/),
        'source?': type('string'),
        'ssl?': type("'enabled' | 'disabled'"),
        'ssl_cafile?': type('string').and(/^[^\s]+$/),
        'ssl_certificate?': type('string').and(/^[^\s]+$/),
        'ssl_max_ver?': type("'SSLv3' | 'TLSv1.0' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'"),
        'ssl_min_ver?': type("'SSLv3' | 'TLSv1.0' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'"),
        'ssl_reuse?': type("'enabled' | 'disabled'"),
        'tfo?': type("'enabled' | 'disabled'"),
        'tls_tickets?': type("'enabled' | 'disabled'"),
        'track?': type('string'),
        'verify?': type("'none' | 'required'"),
        'verifyhost?': type('string'),
        'weight?': type('number.integer | null'),
        'ws?': type("'auto' | 'h1' | 'h2'"),
      }),
    )
    .output(RuntimeAddServerSchema),
  getServicesHaproxyRuntimeBackendsParentNameServersName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/backends/{parent_name}/servers/{name}',
      tags: ['Server'],
      summary: 'Return one server runtime settings',
      description: "Returns one server runtime settings by it's name in the specified backend.",
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    )
    .output(RuntimeServerSchema),
  putServicesHaproxyRuntimeBackendsParentNameServersName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/runtime/backends/{parent_name}/servers/{name}',
      tags: ['Server'],
      summary: 'Replace server transient settings',
      description: "Replaces a server transient settings by it's name in the specified backend.",
      successDescription: 'Server transient settings replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'address?': type('string').and(/^[^\s]+$/),
        'admin_state?': type("'ready' | 'maint' | 'drain'"),
        'agent_addr?': type('string'),
        'agent_port?': type('number.integer >= 0 & number.integer <= 65535 | null'),
        'agent_state?': type('number.integer | null'),
        'backend_forced_id?': type('number.integer | null'),
        'backend_id?': type('number.integer | null'),
        'backend_name?': type('string'),
        'check_addr?': type('string'),
        'check_health?': type('number.integer | null'),
        'check_port?': type('number.integer >= 0 & number.integer <= 65535 | null'),
        'check_result?': type('number.integer | null'),
        'check_state?': type('number.integer | null'),
        'check_status?': type('number.integer | null'),
        'forced_id?': type('number.integer | null'),
        'fqdn?': type('string'),
        'id?': type('string'),
        'iweight?': type('number.integer | null'),
        'last_time_change?': type('number.integer | null'),
        'operational_state?': type("'up' | 'down' | 'stopping'"),
        'port?': type('number.integer >= 1 & number.integer <= 65535 | null'),
        'srvrecord?': type('string'),
        'use_ssl?': type('boolean'),
        'uweight?': type('number.integer | null'),
        'weight?': type('number.integer | null'),
      }),
    )
    .output(RuntimeServerSchema),
  deleteServicesHaproxyRuntimeBackendsParentNameServersName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/runtime/backends/{parent_name}/servers/{name}',
      tags: ['Server'],
      summary: 'Deletes a server from a backend',
      description: 'Deletes a server from the specified backend',
      successStatus: 204,
      successDescription: 'Server deleted',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
  getServicesHaproxyRuntimeInfo: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/info',
      tags: ['Information'],
      summary: 'Return HAProxy process information',
      description: 'Return HAProxy process information',
      successDescription: 'Success',
    })
    .output(ProcessInfoSchema),
  getServicesHaproxyRuntimeMaps: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/maps',
      tags: ['Maps'],
      summary: 'Return runtime map files',
      description: 'Returns runtime map files.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        'include_unmanaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(MapsSchema),
  getServicesHaproxyRuntimeMapsName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/maps/{name}',
      tags: ['Maps'],
      summary: 'Return one runtime map file',
      description: 'Returns one runtime map file.',
      successDescription: 'Successful operation',
    })
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(MapSchema),
  putServicesHaproxyRuntimeMapsName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/runtime/maps/{name}',
      tags: ['Maps'],
      summary: 'Add a new map payload',
      description: 'Adds a new map payload.',
      successStatus: 201,
      successDescription: 'Map payload added',
    })
    .input(
      type({
        name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'force_sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(MapEntriesSchema),
  deleteServicesHaproxyRuntimeMapsName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/runtime/maps/{name}',
      tags: ['Maps'],
      summary: 'Remove all map entries from the map file',
      description: 'Remove all map entries from the map file.',
      successStatus: 204,
      successDescription: 'All map entries deleted',
    })
    .input(
      type({
        name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'forceDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force_sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyRuntimeMapsParentNameEntries: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/maps/{parent_name}/entries',
      tags: ['Maps'],
      summary: 'Return one map runtime entries',
      description: 'Returns an array of all entries in a given runtime map file.',
      successDescription: 'Successful operation',
    })
    .input(type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(MapEntriesSchema),
  postServicesHaproxyRuntimeMapsParentNameEntries: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/runtime/maps/{parent_name}/entries',
      tags: ['Maps'],
      summary: 'Adds an entry into the map file',
      description: 'Adds an entry into the map file.',
      successStatus: 201,
      successDescription: 'Map entry created',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'force_sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': type('string'),
        'key?': type('string'),
        'value?': type('string'),
      }),
    )
    .output(MapEntrySchema),
  putServicesHaproxyRuntimeMapsParentNameEntries: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/runtime/maps/{parent_name}/entries',
      tags: ['Maps'],
      summary: 'Replace all entries in a runtime map',
      description: 'Atomically replaces all entries in a runtime map.',
      successDescription: 'Runtime map entries replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'force_sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(MapEntriesSchema),
  getServicesHaproxyRuntimeMapsParentNameEntriesId: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/maps/{parent_name}/entries/{id}',
      tags: ['Maps'],
      summary: 'Return one map runtime setting',
      description: "Returns one map runtime setting by it's id.",
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        id: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    )
    .output(MapEntrySchema),
  putServicesHaproxyRuntimeMapsParentNameEntriesId: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/runtime/maps/{parent_name}/entries/{id}',
      tags: ['Maps'],
      summary: 'Replace the value corresponding to each id in a map',
      description: 'Replaces the value corresponding to each id in a map.',
      successDescription: 'Map value replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        id: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'force_sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        value: type('string').describe('Map value'),
      }),
    )
    .output(MapEntrySchema),
  deleteServicesHaproxyRuntimeMapsParentNameEntriesId: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/runtime/maps/{parent_name}/entries/{id}',
      tags: ['Maps'],
      summary: 'Deletes all the map entries from the map by its id',
      description: 'Delete all the map entries from the map by its id.',
      successStatus: 204,
      successDescription: 'Map key/value deleted',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        id: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'force_sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyRuntimeSslCaFiles: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/ssl_ca_files',
      tags: ['SSLRuntime'],
      summary: 'Return an array of all SSL CA files',
      description: 'Returns all SSL CA files using the runtime socket.',
      successDescription: 'Successful operation',
    })
    .output(SslCaFilesSchema),
  postServicesHaproxyRuntimeSslCaFiles: oc.route({
    method: 'POST',
    path: '/services/haproxy/runtime/ssl_ca_files',
    tags: ['SSLRuntime'],
    summary: 'Creates a new SSL CA file',
    description: 'Creates a new SSL CA file using the runtime socket.',
    successStatus: 201,
    successDescription: 'SSL CA file created',
  }),
  getServicesHaproxyRuntimeSslCaFilesName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/ssl_ca_files/{name}',
      tags: ['SSLRuntime'],
      summary: 'Return an SSL CA file',
      description: 'Returns an SSL CA file by name using the runtime socket.',
      successDescription: 'Successful operation',
    })
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(SslCaFileSchema),
  putServicesHaproxyRuntimeSslCaFilesName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/runtime/ssl_ca_files/{name}',
      tags: ['SSLRuntime'],
      summary: 'Update the contents of a CA file',
      description: 'Replace the contents of a CA file using the runtime socket.',
      successDescription: 'SSL CA payload added',
    })
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
  deleteServicesHaproxyRuntimeSslCaFilesName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/runtime/ssl_ca_files/{name}',
      tags: ['SSLRuntime'],
      summary: 'Deletes a CA file',
      description: 'Deletes a CA file',
      successStatus: 204,
      successDescription: 'SSL CA deleted',
    })
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
  postServicesHaproxyRuntimeSslCaFilesNameEntries: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/runtime/ssl_ca_files/{name}/entries',
      tags: ['SSLRuntime'],
      summary: 'Add a certificate to a CA file',
      description: 'Adds an entry to an existing CA file using the runtime socket.',
      successStatus: 201,
      successDescription: 'Successful operation',
    })
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(SslCertificateSchema),
  getServicesHaproxyRuntimeSslCaFilesNameEntriesIndex: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/ssl_ca_files/{name}/entries/{index}',
      tags: ['SSLRuntime'],
      summary: 'Return an SSL CA file cert entry',
      description: 'Returns an SSL CA file cert entry.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        index: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(SslCertificateSchema),
  getServicesHaproxyRuntimeSslCerts: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/ssl_certs',
      tags: ['SSLRuntime'],
      summary: 'Return a list of SSL certificate files',
      description: 'Returns certificate files descriptions from runtime.',
      successDescription: 'Successful operation',
    })
    .output(SslCertificatesSchema),
  postServicesHaproxyRuntimeSslCerts: oc.route({
    method: 'POST',
    path: '/services/haproxy/runtime/ssl_certs',
    tags: ['SSLRuntime'],
    summary: 'Create a new SSL certificate file',
    description: 'Creates a new SSL certificate file using the runtime socket.',
    successStatus: 201,
    successDescription: 'Certificate created',
  }),
  getServicesHaproxyRuntimeSslCertsName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/ssl_certs/{name}',
      tags: ['SSLRuntime'],
      summary: 'Return one structured certificate',
      description: 'Returns one structured certificate using the runtime socket.',
      successDescription: 'Successful operation',
    })
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(SslCertificateSchema),
  putServicesHaproxyRuntimeSslCertsName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/runtime/ssl_certs/{name}',
      tags: ['SSLRuntime'],
      summary: 'Replace the contents of a certificate',
      description: 'Sets a certificate payload using the runtime socket.',
      successDescription: 'File updated',
    })
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
  deleteServicesHaproxyRuntimeSslCertsName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/runtime/ssl_certs/{name}',
      tags: ['SSLRuntime'],
      summary: 'Delete a certificate',
      description: 'Deletes a certificate using the runtime socket.',
      successStatus: 204,
      successDescription: 'File deleted',
    })
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
  getServicesHaproxyRuntimeSslCrlFiles: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/ssl_crl_files',
      tags: ['SSLRuntime'],
      summary: 'Return an array of all the CRL files',
      description: 'Returns all the certificate revocation list files using the runtime socket.',
      successDescription: 'Successful operation',
    })
    .output(SslCrlsSchema),
  postServicesHaproxyRuntimeSslCrlFiles: oc.route({
    method: 'POST',
    path: '/services/haproxy/runtime/ssl_crl_files',
    tags: ['SSLRuntime'],
    summary: 'Create a new CRL file',
    description: 'Creates a new CRL file with its contents using the runtime socket.',
    successStatus: 201,
    successDescription: 'CRL file created',
  }),
  getServicesHaproxyRuntimeSslCrlFilesName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/ssl_crl_files/{name}',
      tags: ['SSLRuntime'],
      summary: 'Get the contents of a CRL file',
      description: 'Returns one or all entries in a CRL file using the runtime socket.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
          ).or('null'),
        ),
      }),
    )
    .output(SslCrlEntriesSchema),
  putServicesHaproxyRuntimeSslCrlFilesName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/runtime/ssl_crl_files/{name}',
      tags: ['SSLRuntime'],
      summary: 'Replace the contents of a CRL file',
      description: 'Replaces the contents of a CRL file using the runtime socket.',
      successDescription: 'File modified',
    })
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
  deleteServicesHaproxyRuntimeSslCrlFilesName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/runtime/ssl_crl_files/{name}',
      tags: ['SSLRuntime'],
      summary: 'Delete a CRL file',
      description: 'Deletes a CRL file using the runtime socket.',
      successStatus: 204,
      successDescription: 'File deleted',
    })
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
  getServicesHaproxyRuntimeSslCrtLists: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/ssl_crt_lists',
      tags: ['SSLRuntime'],
      summary: 'Get the list of all crt-list files',
      description: 'Returns an array of crt-list file descriptions from runtime.',
      successDescription: 'Successful operation',
    })
    .output(SslCrtListsSchema),
  getServicesHaproxyRuntimeSslCrtListsEntries: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/ssl_crt_lists/entries',
      tags: ['SSLRuntime'],
      summary: 'Get all the entries inside a crt-list',
      description:
        'Returns an array of entries present inside the given crt-list file. Their index can be used to delete them.',
      successDescription: 'Successful operation',
    })
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(SslCrtListEntriesSchema),
  postServicesHaproxyRuntimeSslCrtListsEntries: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/runtime/ssl_crt_lists/entries',
      tags: ['SSLRuntime'],
      summary: 'Add an entry into a crt-list',
      description: 'Appends an entry to the given crt-list using the runtime socket.',
      successStatus: 201,
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'file?': type('string'),
        'line_number?': type('number.integer >= 0'),
        'sni_filter?': type('string[]'),
        'ssl_bind_config?': type('string'),
      }),
    ),
  deleteServicesHaproxyRuntimeSslCrtListsEntries: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/runtime/ssl_crt_lists/entries',
      tags: ['SSLRuntime'],
      summary: 'Delete an entry from a crt-list',
      description: 'Deletes a single entry from the given crt-list using the runtime socket.',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(
      type({
        name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        cert_file: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'line_number?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
          ).or('null'),
        ),
      }),
    ),
  getServicesHaproxyRuntimeStickTables: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/stick_tables',
      tags: ['StickTable'],
      summary: 'Return Stick Tables',
      description: 'Returns an array of all stick tables.',
      successDescription: 'Successful operation',
    })
    .output(StickTablesSchema),
  getServicesHaproxyRuntimeStickTablesName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/stick_tables/{name}',
      tags: ['StickTable'],
      summary: 'Return Stick Table',
      description: 'Returns one stick table from runtime.',
      successDescription: 'Successful operation',
    })
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(StickTableSchema),
  getServicesHaproxyRuntimeStickTablesParentNameEntries: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/stick_tables/{parent_name}/entries',
      tags: ['StickTable'],
      summary: 'Return Stick Table Entries',
      description: 'Returns an array of all entries in a given stick tables.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'filter?': type('string').and(/^[^\r\n;#]+$/),
        'key?': type('string').and(/^[^\r\n;#]+$/),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(StickTableEntriesSchema),
  postServicesHaproxyRuntimeStickTablesParentNameEntries: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/runtime/stick_tables/{parent_name}/entries',
      tags: ['StickTable'],
      summary: 'Set Entry to Stick Table',
      description: 'Create or update a stick-table entry in the table.',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        data_type: StickTableEntrySchema,
        key: type('string').and(/^[^\r\n;#]+$/),
      }),
    ),
  getServicesHaproxySites: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/sites',
      tags: ['Sites'],
      summary: 'Return an array of sites',
      description: 'Returns an array of all configured sites.',
      successDescription: 'Successful operation',
    })
    .input(type({ 'transaction_id?': type('string') }))
    .output(SitesSchema),
  postServicesHaproxySites: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/sites',
      tags: ['Sites'],
      summary: 'Add a site',
      description: 'Adds a new site to the configuration file.',
      successStatus: 201,
      successDescription: 'Site created',
    })
    .input(
      type({
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'farms?': type(
          type({
            'balance?': BalanceSchema,
            'cond?': "'if' | 'unless'",
            'cond_test?': 'string',
            'forwardfor?': ForwardforSchema,
            'mode?': "'http' | 'tcp'",
            name: type('string').and(/^[A-Za-z0-9-_.:]+$/),
            'servers?': type(ServerSchema).array(),
            use_as: "'default' | 'conditional'",
          }),
        ).array(),
        name: type('string').and(/^[A-Za-z0-9-_.:]+$/),
        'service?': type({
          'http_connection_mode?':
            "'http-tunnel' | 'httpclose' | 'forced-close' | 'http-server-close' | 'http-keep-alive'",
          'listeners?': type(BindSchema).array(),
          'maxconn?': 'number.integer | null',
          'mode?': "'http' | 'tcp'",
        }),
      }),
    )
    .output(SiteSchema),
  getServicesHaproxySitesName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/sites/{name}',
      tags: ['Sites'],
      summary: 'Return a site',
      description: "Returns one site configuration by it's name.",
      successDescription: 'Successful operation',
    })
    .input(type({ name: type('string'), 'transaction_id?': type('string') }))
    .output(SiteSchema),
  putServicesHaproxySitesName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/sites/{name}',
      tags: ['Sites'],
      summary: 'Replace a site',
      description: "Replaces a site configuration by it's name.",
      successDescription: 'Site replaced',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'farms?': type(
          type({
            'balance?': BalanceSchema,
            'cond?': "'if' | 'unless'",
            'cond_test?': 'string',
            'forwardfor?': ForwardforSchema,
            'mode?': "'http' | 'tcp'",
            name: type('string').and(/^[A-Za-z0-9-_.:]+$/),
            'servers?': type(ServerSchema).array(),
            use_as: "'default' | 'conditional'",
          }),
        ).array(),
        'service?': type({
          'http_connection_mode?':
            "'http-tunnel' | 'httpclose' | 'forced-close' | 'http-server-close' | 'http-keep-alive'",
          'listeners?': type(BindSchema).array(),
          'maxconn?': 'number.integer | null',
          'mode?': "'http' | 'tcp'",
        }),
      }),
    )
    .output(SiteSchema),
  deleteServicesHaproxySitesName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/sites/{name}',
      tags: ['Sites'],
      summary: 'Delete a site',
      description: "Deletes a site from the configuration by it's name.",
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxySpoe: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/spoe',
      tags: ['Discovery'],
      summary: 'Return list of HAProxy SPOE endpoints',
      description: 'Returns a list of endpoints to be used for SPOE settings of HAProxy.',
      successDescription: 'Success',
    })
    .output(EndpointsSchema),
  getServicesHaproxySpoeParentNameVersion: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/spoe/{parent_name}/version',
      tags: ['Spoe'],
      summary: 'Return a SPOE configuration version',
      description: 'Returns SPOE configuration version.',
      successDescription: 'SPOE configuration version',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(type('number.integer')),
  getServicesHaproxySpoeSpoeFiles: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/spoe/spoe_files',
      tags: ['Spoe'],
      summary: 'Return all available SPOE files',
      description: 'Returns all available SPOE files.',
      successDescription: 'Successful operation',
    })
    .output(SpoeFilesSchema),
  postServicesHaproxySpoeSpoeFiles: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/spoe/spoe_files',
      tags: ['Spoe'],
      summary: 'Creates SPOE file with its entries',
      description: 'Creates SPOE file with its entries.',
      successStatus: 201,
      successDescription: 'SPOE file created with its entries',
    })
    .output(type('string')),
  getServicesHaproxySpoeSpoeFilesName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/spoe/spoe_files/{name}',
      tags: ['Spoe'],
      summary: 'Return one SPOE file',
      description: 'Returns one SPOE file.',
      successDescription: 'Successful operation',
    })
    .input(type({ name: type('string') }))
    .output(type({ 'data?': 'string' })),
  deleteServicesHaproxySpoeSpoeFilesName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/spoe/spoe_files/{name}',
      tags: ['Spoe'],
      summary: 'Delete SPOE file',
      description: 'Deletes SPOE file.',
      successStatus: 204,
      successDescription: 'SPOE file deleted',
    })
    .input(type({ name: type('string') })),
  getServicesHaproxySpoeSpoeFilesParentNameScopes: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/scopes',
      tags: ['Spoe'],
      summary: 'Return an array of spoe scopes',
      description: 'Returns an array of all configured spoe scopes.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
      }),
    )
    .output(SpoeScopesSchema),
  postServicesHaproxySpoeSpoeFilesParentNameScopes: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/scopes',
      tags: ['Spoe'],
      summary: 'Add a new spoe scope',
      description: 'Adds a new spoe scope.',
      successStatus: 201,
      successDescription: 'Spoe scope created',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SpoeScopeSchema),
  getServicesHaproxySpoeSpoeFilesParentNameScopesName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/scopes/{name}',
      tags: ['Spoe'],
      summary: 'Return one SPOE scope',
      description: 'Returns one SPOE scope in one SPOE file.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        name: type('string'),
        'transaction_id?': type('string'),
      }),
    )
    .output(SpoeScopeSchema),
  deleteServicesHaproxySpoeSpoeFilesParentNameScopesName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/scopes/{name}',
      tags: ['Spoe'],
      summary: 'Delete a SPOE scope',
      description: 'Deletes a SPOE scope from the configuration file.',
      successStatus: 204,
      successDescription: 'Spoe scope deleted',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgents: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/scopes/{scope_name}/agents',
      tags: ['Spoe'],
      summary: 'Return an array of spoe agents in one scope',
      description: 'Returns an array of all configured spoe agents in one scope.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: type('string'),
        'transaction_id?': type('string'),
      }),
    )
    .output(SpoeAgentsSchema),
  postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgents: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/scopes/{scope_name}/agents',
      tags: ['Spoe'],
      summary: 'Add a new spoe agent to scope',
      description: 'Adds a new spoe agent to the spoe scope.',
      successStatus: 201,
      successDescription: 'Spoe agent created',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'async?': type("'enabled' | 'disabled'"),
        'continue-on-error?': type("'enabled'"),
        'dontlog-normal?': type("'enabled' | 'disabled'"),
        'engine-name?': type('string'),
        'force-set-var?': type("'enabled'"),
        'groups?': type('string'),
        'hello_timeout?': type('number.integer'),
        'idle_timeout?': type('number.integer'),
        'log?': LogTargetsSchema,
        'max-frame-size?': type('number.integer'),
        'max-waiting-frames?': type('number.integer'),
        'maxconnrate?': type('number.integer'),
        'maxerrrate?': type('number.integer'),
        'messages?': type('string'),
        name: type('string'),
        'option_set-on-error?': type('string').and(/^[A-Za-z0-9-_.]+$/),
        'option_set-process-time?': type('string').and(/^[A-Za-z0-9-_.]+$/),
        'option_set-total-time?': type('string').and(/^[A-Za-z0-9-_.]+$/),
        'option_var-prefix?': type('string').and(/^[A-Za-z0-9-_.]+$/),
        'pipelining?': type("'enabled' | 'disabled'"),
        'processing_timeout?': type('number.integer'),
        'register-var-names?': type('string'),
        'send-frag-payload?': type("'enabled' | 'disabled'"),
        'use-backend?': type('string'),
      }),
    )
    .output(SpoeAgentSchema),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/scopes/{scope_name}/agents/{name}',
      tags: ['Spoe'],
      summary: 'Return a spoe agent',
      description: 'Returns one spoe agent configuration in one SPOE scope.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: type('string'),
        name: type('string'),
        'transaction_id?': type('string'),
      }),
    )
    .output(SpoeAgentSchema),
  putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/scopes/{scope_name}/agents/{name}',
      tags: ['Spoe'],
      summary: 'Replace a SPOE agent',
      description: 'Replaces a SPOE agent configuration in one SPOE scope.',
      successDescription: 'Spoe agent replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: type('string'),
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'async?': type("'enabled' | 'disabled'"),
        'continue-on-error?': type("'enabled'"),
        'dontlog-normal?': type("'enabled' | 'disabled'"),
        'engine-name?': type('string'),
        'force-set-var?': type("'enabled'"),
        'groups?': type('string'),
        'hello_timeout?': type('number.integer'),
        'idle_timeout?': type('number.integer'),
        'log?': LogTargetsSchema,
        'max-frame-size?': type('number.integer'),
        'max-waiting-frames?': type('number.integer'),
        'maxconnrate?': type('number.integer'),
        'maxerrrate?': type('number.integer'),
        'messages?': type('string'),
        'option_set-on-error?': type('string').and(/^[A-Za-z0-9-_.]+$/),
        'option_set-process-time?': type('string').and(/^[A-Za-z0-9-_.]+$/),
        'option_set-total-time?': type('string').and(/^[A-Za-z0-9-_.]+$/),
        'option_var-prefix?': type('string').and(/^[A-Za-z0-9-_.]+$/),
        'pipelining?': type("'enabled' | 'disabled'"),
        'processing_timeout?': type('number.integer'),
        'register-var-names?': type('string'),
        'send-frag-payload?': type("'enabled' | 'disabled'"),
        'use-backend?': type('string'),
      }),
    )
    .output(SpoeAgentSchema),
  deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/scopes/{scope_name}/agents/{name}',
      tags: ['Spoe'],
      summary: 'Delete a SPOE agent',
      description: 'Deletes a SPOE agent from the configuration in one SPOE scope.',
      successStatus: 204,
      successDescription: 'Spoe agent deleted',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: type('string'),
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroups: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/scopes/{scope_name}/groups',
      tags: ['Spoe'],
      summary: 'Return an array of SPOE groups',
      description: 'Returns an array of all configured SPOE groups in one SPOE scope.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: type('string'),
        'transaction_id?': type('string'),
      }),
    )
    .output(SpoeGroupsSchema),
  postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroups: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/scopes/{scope_name}/groups',
      tags: ['Spoe'],
      summary: 'Add a new SPOE groups',
      description: 'Adds a new SPOE groups to the SPOE scope.',
      successStatus: 201,
      successDescription: 'Spoe groups created',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'messages?': type('string'),
        name: type('string'),
      }),
    )
    .output(SpoeGroupSchema),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/scopes/{scope_name}/groups/{name}',
      tags: ['Spoe'],
      summary: 'Return a SPOE groups',
      description: 'Returns one SPOE groups configuration in one SPOE scope.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: type('string'),
        name: type('string'),
        'transaction_id?': type('string'),
      }),
    )
    .output(SpoeGroupSchema),
  putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/scopes/{scope_name}/groups/{name}',
      tags: ['Spoe'],
      summary: 'Replace a SPOE groups',
      description: 'Replaces a SPOE groups configuration in one SPOE scope.',
      successDescription: 'Spoe groups replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: type('string'),
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'messages?': type('string'),
      }),
    )
    .output(SpoeGroupSchema),
  deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/scopes/{scope_name}/groups/{name}',
      tags: ['Spoe'],
      summary: 'Delete a SPOE groups',
      description: 'Deletes a SPOE groups from the one SPOE scope.',
      successStatus: 204,
      successDescription: 'Spoe group deleted',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: type('string'),
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessages: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/scopes/{scope_name}/messages',
      tags: ['Spoe'],
      summary: 'Return an array of spoe messages in one scope',
      description: 'Returns an array of all configured spoe messages in one scope.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: type('string'),
        'transaction_id?': type('string'),
      }),
    )
    .output(SpoeMessagesSchema),
  postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessages: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/scopes/{scope_name}/messages',
      tags: ['Spoe'],
      summary: 'Add a new spoe message to scope',
      description: 'Adds a new spoe message to the spoe scope.',
      successStatus: 201,
      successDescription: 'Spoe message created',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'acl?': AclsSchema,
        'args?': type('string'),
        'event?': type({
          'cond?': "'if' | 'unless'",
          'cond_test?': 'string',
          name: "'on-backend-http-request' | 'on-backend-tcp-request' | 'on-client-session' | 'on-frontend-http-request' | 'on-frontend-tcp-request' | 'on-http-response' | 'on-server-session' | 'on-tcp-response'",
        }),
        name: type('string'),
      }),
    )
    .output(SpoeMessageSchema),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/scopes/{scope_name}/messages/{name}',
      tags: ['Spoe'],
      summary: 'Return a spoe message',
      description: 'Returns one spoe message configuration in SPOE scope.',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: type('string'),
        name: type('string'),
        'transaction_id?': type('string'),
      }),
    )
    .output(SpoeMessageSchema),
  putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/scopes/{scope_name}/messages/{name}',
      tags: ['Spoe'],
      summary: 'Replace a spoe message',
      description: 'Replaces a spoe message configuration in one SPOE scope.',
      successDescription: 'Spoe message replaced',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: type('string'),
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'acl?': AclsSchema,
        'args?': type('string'),
        'event?': type({
          'cond?': "'if' | 'unless'",
          'cond_test?': 'string',
          name: "'on-backend-http-request' | 'on-backend-tcp-request' | 'on-client-session' | 'on-frontend-http-request' | 'on-frontend-tcp-request' | 'on-http-response' | 'on-server-session' | 'on-tcp-response'",
        }),
      }),
    )
    .output(SpoeMessageSchema),
  deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/scopes/{scope_name}/messages/{name}',
      tags: ['Spoe'],
      summary: 'Delete a spoe message',
      description: 'Deletes a spoe message from the SPOE scope.',
      successStatus: 204,
      successDescription: 'Spoe message deleted',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: type('string'),
        name: type('string'),
        'transaction_id?': type('string'),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getServicesHaproxySpoeSpoeFilesParentNameTransactions: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/transactions',
      tags: ['SpoeTransactions'],
      summary: 'Return list of SPOE configuration transactions.',
      description:
        'Returns a list of SPOE configuration transactions. Transactions can be filtered by their status.',
      successDescription: 'Success',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'status?': type("'failed' | 'in_progress'"),
      }),
    )
    .output(SpoeTransactionsSchema),
  postServicesHaproxySpoeSpoeFilesParentNameTransactions: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/transactions',
      tags: ['SpoeTransactions'],
      summary: 'Start a new transaction',
      description: "Starts a new transaction and returns it's id",
      successStatus: 201,
      successDescription: 'Transaction started',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SpoeTransactionSchema),
  getServicesHaproxySpoeSpoeFilesParentNameTransactionsId: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/transactions/{id}',
      tags: ['SpoeTransactions'],
      summary: 'Return one SPOE configuration transactions',
      description: 'Returns one SPOE configuration transactions.',
      successDescription: 'Successful operation',
    })
    .input(type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/), id: type('string') }))
    .output(SpoeTransactionSchema),
  putServicesHaproxySpoeSpoeFilesParentNameTransactionsId: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/transactions/{id}',
      tags: ['SpoeTransactions'],
      summary: 'Commit transaction',
      description: 'Commit transaction, execute all operations in transaction and return msg',
      successDescription: 'Transaction successfully committed',
    })
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        id: type('string'),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(SpoeTransactionSchema),
  deleteServicesHaproxySpoeSpoeFilesParentNameTransactionsId: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/spoe/spoe_files/{parent_name}/transactions/{id}',
      tags: ['SpoeTransactions'],
      summary: 'Delete a transaction',
      description: 'Deletes a transaction.',
      successStatus: 204,
      successDescription: 'Transaction deleted',
    })
    .input(type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/), id: type('string') })),
  getServicesHaproxyStats: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/stats',
      tags: ['Discovery'],
      summary: 'Return list of HAProxy stats endpoints',
      description: 'Returns a list of HAProxy stats endpoints.',
      successDescription: 'Success',
    })
    .output(EndpointsSchema),
  getServicesHaproxyStatsNative: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/stats/native',
      tags: ['Stats'],
      summary: 'Gets stats',
      description: 'Getting stats from the HAProxy.',
      successDescription: 'Success',
    })
    .input(
      type({
        'type?': type("'frontend' | 'backend' | 'server'"),
        'name?': type('string'),
        'parent?': type('string'),
      }),
    )
    .output(NativeStatsSchema),
  getServicesHaproxyStorage: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/storage',
      tags: ['Discovery'],
      summary: 'Return list of HAProxy storage endpoints',
      description:
        'Returns a list of endpoints that use HAProxy storage for persistency, e.g. maps, ssl certificates...',
      successDescription: 'Success',
    })
    .output(EndpointsSchema),
  getServicesHaproxyStorageGeneral: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/storage/general',
      tags: ['Storage'],
      summary: 'Return a list of all managed general use files',
      description: 'Returns a list of all managed general use files',
      successDescription: 'Successful operation',
    })
    .output(GeneralFilesSchema),
  postServicesHaproxyStorageGeneral: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/storage/general',
      tags: ['Storage'],
      summary: 'Creates a managed storage general use file with contents',
      description: 'Creates a managed storage general use file with contents.',
      successStatus: 201,
      successDescription: 'General use file created with its contents',
    })
    .output(GeneralFileSchema),
  getServicesHaproxyStorageGeneralName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/storage/general/{name}',
      tags: ['Storage'],
      summary: 'Return the contents of one managed general use file from disk',
      description: 'Returns the contents of one managed general use file from disk',
      successDescription: 'Successful operation',
    })
    .input(type({ name: type('string') })),
  putServicesHaproxyStorageGeneralName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/storage/general/{name}',
      tags: ['Storage'],
      summary: 'Replace contents of a managed general use file on disk',
      description: 'Replaces the contents of a managed general use file on disk',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'skip_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  deleteServicesHaproxyStorageGeneralName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/storage/general/{name}',
      tags: ['Storage'],
      summary: 'Deletes a managed general use file from disk',
      description: 'Deletes a managed general use file from disk.',
      successStatus: 204,
      successDescription: 'General use file deleted',
    })
    .input(type({ name: type('string') })),
  getServicesHaproxyStorageMaps: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/storage/maps',
      tags: ['Storage'],
      summary: 'Return a list of all managed map files',
      description: 'Returns a list of all managed map files',
      successDescription: 'Successful operation',
    })
    .output(MapsSchema),
  postServicesHaproxyStorageMaps: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/storage/maps',
      tags: ['Storage'],
      summary: 'Creates a managed storage map file with its entries',
      description: 'Creates a managed storage map file with its entries.',
      successStatus: 201,
      successDescription: 'Map file created with its entries',
    })
    .output(MapSchema),
  getServicesHaproxyStorageMapsName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/storage/maps/{name}',
      tags: ['Storage'],
      summary: 'Return the contents of one managed map file from disk',
      description: 'Returns the contents of one managed map file from disk',
      successDescription: 'Successful operation',
    })
    .input(type({ name: type('string') })),
  putServicesHaproxyStorageMapsName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/storage/maps/{name}',
      tags: ['Storage'],
      summary: 'Replace contents of a managed map file on disk',
      description: 'Replaces the contents of a managed map file on disk',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'skip_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  deleteServicesHaproxyStorageMapsName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/storage/maps/{name}',
      tags: ['Storage'],
      summary: 'Deletes a managed map file from disk',
      description: 'Deletes a managed map file from disk.',
      successStatus: 204,
      successDescription: 'Map file deleted',
    })
    .input(type({ name: type('string') })),
  getServicesHaproxyStorageSslCertificates: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/storage/ssl_certificates',
      tags: ['Storage'],
      summary: 'Return all available SSL certificates on disk',
      description: 'Returns all available SSL certificates on disk.',
      successDescription: 'Successful operation',
    })
    .output(SslCertificatesSchema),
  postServicesHaproxyStorageSslCertificates: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/storage/ssl_certificates',
      tags: ['Storage'],
      summary: 'Create SSL certificate',
      description: 'Creates SSL certificate.',
      successStatus: 201,
      successDescription: 'SSL certificate created',
    })
    .input(
      type({
        'skip_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(SslCertificateSchema),
  getServicesHaproxyStorageSslCertificatesName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/storage/ssl_certificates/{name}',
      tags: ['Storage'],
      summary: 'Return one SSL certificate from disk',
      description: 'Returns one SSL certificate from disk.',
      successDescription: 'Successful operation',
    })
    .input(type({ name: type('string') }))
    .output(SslCertificateSchema),
  putServicesHaproxyStorageSslCertificatesName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/storage/ssl_certificates/{name}',
      tags: ['Storage'],
      summary: 'Replace SSL certificates on disk',
      description: 'Replaces SSL certificate on disk.',
      successDescription: 'SSL certificate replaced',
    })
    .input(
      type({
        name: type('string'),
        'skip_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(SslCertificateSchema),
  deleteServicesHaproxyStorageSslCertificatesName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/storage/ssl_certificates/{name}',
      tags: ['Storage'],
      summary: 'Delete SSL certificate from disk',
      description: 'Deletes SSL certificate from disk.',
      successStatus: 202,
      successDescription: 'SSL certificate deleted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'skip_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyStorageSslCrtLists: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/storage/ssl_crt_lists',
      tags: ['Storage'],
      summary: 'Return all available certificate lists on disk',
      description: 'Returns all available certificate lists on disk.',
      successDescription: 'Successful operation',
    })
    .output(SslCrtListFilesSchema),
  postServicesHaproxyStorageSslCrtLists: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/storage/ssl_crt_lists',
      tags: ['Storage'],
      summary: 'Create a certificate list',
      description: 'Creates a certificate list.',
      successStatus: 201,
      successDescription: 'Certificate list created',
    })
    .input(
      type({
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(SslCrtListFileSchema),
  getServicesHaproxyStorageSslCrtListsName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/storage/ssl_crt_lists/{name}',
      tags: ['Storage'],
      summary: 'Return one certificate list from disk',
      description: 'Returns one certificate list from disk.',
      successDescription: 'Successful operation',
    })
    .input(type({ name: type('string') })),
  putServicesHaproxyStorageSslCrtListsName: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/storage/ssl_crt_lists/{name}',
      tags: ['Storage'],
      summary: 'Replace a certificate lists on disk',
      description: 'Replaces a certificate list on disk.',
      successDescription: 'Certificate list replaced',
    })
    .input(
      type({
        name: type('string'),
        'skip_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(SslCrtListFileSchema),
  deleteServicesHaproxyStorageSslCrtListsName: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/storage/ssl_crt_lists/{name}',
      tags: ['Storage'],
      summary: 'Delete a certificate list from disk',
      description: 'Deletes a certificate list from disk.',
      successStatus: 202,
      successDescription: 'Certificate list deleted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        'skip_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyStorageSslCrtListsNameEntries: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/storage/ssl_crt_lists/{name}/entries',
      tags: ['Storage'],
      summary: 'Returns all the entries in a CrtList',
      description: 'Returns all the entries in a certificate list.',
      successDescription: 'Successful operation',
    })
    .input(type({ name: type('string') }))
    .output(SslCrtListEntriesSchema),
  postServicesHaproxyStorageSslCrtListsNameEntries: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/storage/ssl_crt_lists/{name}/entries',
      tags: ['Storage'],
      summary: 'Creates a new entry in a CrtList',
      description: 'Creates a new entry in a certificate list.',
      successStatus: 201,
      successDescription: 'New entry added',
    })
    .input(
      type({
        name: type('string'),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'file?': type('string'),
        'line_number?': type('number.integer >= 0'),
        'sni_filter?': type('string[]'),
        'ssl_bind_config?': type('string'),
      }),
    )
    .output(SslCrtListEntrySchema),
  deleteServicesHaproxyStorageSslCrtListsNameEntries: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/storage/ssl_crt_lists/{name}/entries',
      tags: ['Storage'],
      summary: 'Deletes an entry from CrtList file',
      description: 'Deletes an entry from a certificate list.',
      successStatus: 202,
      successDescription: 'Configuration change accepted and reload requested',
    })
    .input(
      type({
        name: type('string'),
        certificate: type('string'),
        line_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getServicesHaproxyTransactions: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/transactions',
      tags: ['Transactions'],
      summary: 'Return list of HAProxy configuration transactions.',
      description:
        'Returns a list of HAProxy configuration transactions. Transactions can be filtered by their status.',
      successDescription: 'Success',
    })
    .input(type({ 'status?': type("'failed' | 'in_progress'") }))
    .output(TransactionsSchema),
  postServicesHaproxyTransactions: oc
    .route({
      method: 'POST',
      path: '/services/haproxy/transactions',
      tags: ['Transactions'],
      summary: 'Start a new transaction',
      description: "Starts a new transaction and returns it's id",
      successStatus: 201,
      successDescription: 'Transaction started',
    })
    .input(
      type({
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TransactionSchema),
  getServicesHaproxyTransactionsId: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/transactions/{id}',
      tags: ['Transactions'],
      summary: 'Return one HAProxy configuration transactions',
      description: 'Returns one HAProxy configuration transactions.',
      successDescription: 'Successful operation',
    })
    .input(type({ id: type('string') }))
    .output(TransactionSchema),
  putServicesHaproxyTransactionsId: oc
    .route({
      method: 'PUT',
      path: '/services/haproxy/transactions/{id}',
      tags: ['Transactions'],
      summary: 'Commit transaction',
      description: 'Commit transaction, execute all operations in transaction and return msg',
      successDescription: 'Transaction successfully committed',
    })
    .input(
      type({
        id: type('string'),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(TransactionSchema),
  deleteServicesHaproxyTransactionsId: oc
    .route({
      method: 'DELETE',
      path: '/services/haproxy/transactions/{id}',
      tags: ['Transactions'],
      summary: 'Delete a transaction',
      description: 'Deletes a transaction.',
      successStatus: 204,
      successDescription: 'Transaction deleted',
    })
    .input(type({ id: type('string') })),
  getSpecification: oc
    .route({
      method: 'GET',
      path: '/specification',
      tags: ['Specification'],
      summary: 'Data Plane API Specification',
      description: 'Return Data Plane API OpenAPI specification',
      successDescription: 'Success',
    })
    .output(type({})),
  getSpecificationOpenapiv3: oc
    .route({
      method: 'GET',
      path: '/specification_openapiv3',
      tags: ['SpecificationOpenapiv3'],
      summary: 'Data Plane API v3 Specification',
      description: 'Return Data Plane API OpenAPI v3 specification',
      successDescription: 'Success',
    })
    .output(type({})),
}
