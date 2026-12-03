import { oc } from '@orpc/contract'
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        id: v.string(),
        access_key_id: v.optional(v.pipe(v.string(), v.description('AWS Access Key ID.'))),
        allowlist: v.optional(
          v.pipe(
            v.array(AwsFiltersSchema),
            v.description('Specify the AWS filters used to filter the EC2 instances to add'),
          ),
        ),
        denylist: v.optional(
          v.pipe(
            v.array(AwsFiltersSchema),
            v.description('Specify the AWS filters used to filter the EC2 instances to ignore'),
          ),
        ),
        description: v.optional(v.string()),
        enabled: v.boolean(),
        ipv4_address: v.pipe(
          v.picklist(['private', 'public']),
          v.description(
            'Select which IPv4 address the Service Discovery has to use for the backend server entry',
          ),
        ),
        name: v.string(),
        region: v.string(),
        retry_timeout: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('Duration in seconds in-between data pulling requests to the AWS region'),
        ),
        secret_access_key: v.optional(v.pipe(v.string(), v.description('AWS Secret Access Key.'))),
        server_slots_base: v.optional(v.optional(v.pipe(v.number(), v.integer()), 10)),
        server_slots_growth_increment: v.optional(v.pipe(v.number(), v.integer())),
        server_slots_growth_type: v.optional(
          v.optional(v.picklist(['linear', 'exponential']), 'exponential'),
        ),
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
    .input(v.object({ id: v.string() })),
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        id: v.string(),
        address: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        defaults: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the defaults section to be used in backends created by this service',
            ),
          ),
        ),
        description: v.optional(v.string()),
        enabled: v.boolean(),
        health_check_policy: v.optional(
          v.pipe(
            v.optional(v.picklist(['none', 'any', 'all', 'min']), 'none'),
            v.description(
              "Defines the health check conditions required for each node to be considered valid for the service.\n  none: all nodes are considered valid\n  any: a node is considered valid if any one health check is 'passing'\n  all: a node is considered valid if all health checks are 'passing'\n  min: a node is considered valid if the number of 'passing' checks is greater or equal to the 'health_check_policy_min' value.\n    If the node has less health checks configured then 'health_check_policy_min' it is considered invalid.",
            ),
          ),
        ),
        health_check_policy_min: v.optional(v.pipe(v.number(), v.integer())),
        mode: v.optional(v.optional(v.picklist(['http', 'https']), 'http')),
        name: v.optional(v.string()),
        namespace: v.optional(v.string()),
        port: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
        retry_timeout: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Duration in seconds in-between data pulling requests to the consul server',
          ),
        ),
        server_slots_base: v.optional(v.optional(v.pipe(v.number(), v.integer()), 10)),
        server_slots_growth_increment: v.optional(v.pipe(v.number(), v.integer())),
        server_slots_growth_type: v.optional(
          v.optional(v.picklist(['linear', 'exponential']), 'exponential'),
        ),
        service_allowlist: v.optional(v.array(v.pipe(v.string(), v.regex(/^[^\s]+$/)))),
        service_denylist: v.optional(v.array(v.pipe(v.string(), v.regex(/^[^\s]+$/)))),
        service_name_regexp: v.optional(
          v.pipe(v.string(), v.description('Regular expression used to filter services by name.')),
        ),
        token: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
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
    .input(v.object({ id: v.string() })),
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
    .input(v.object({ transaction_id: v.optional(v.string()) }))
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .input(v.object({ name: v.string(), transaction_id: v.optional(v.string()) }))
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        acl_name: v.optional(v.string()),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        acl_name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        criterion: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        value: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        acl_name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        criterion: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        value: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        filters: v.pipe(v.array(FilterSelectorSchema), v.minLength(1)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        type: v.picklist(['enable', 'disable']),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        filters: v.pipe(v.array(FilterSelectorSchema), v.minLength(1)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        type: v.picklist(['enable', 'disable']),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        rules: v.pipe(v.array(FilterSequenceRuleSchema), v.minLength(1)),
        side: v.picklist(['global', 'request', 'response']),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        rules: v.pipe(v.array(FilterSequenceRuleSchema), v.minLength(1)),
        side: v.picklist(['global', 'request', 'response']),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        target_server: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        target_server: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        prefix: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        prefix: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        prefix: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        pattern: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        table: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        type: v.picklist(['match', 'on', 'store-request', 'store-response']),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        pattern: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        table: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        type: v.picklist(['match', 'on', 'store-request', 'store-response']),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ transaction_id: v.optional(v.string()) }))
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .input(v.object({ name: v.string(), transaction_id: v.optional(v.string()) }))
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ crt_store: v.string(), transaction_id: v.optional(v.string()) }))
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
      v.object({
        crt_store: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        crt_store: v.string(),
        certificate: v.string(),
        transaction_id: v.optional(v.string()),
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
      v.object({
        crt_store: v.string(),
        certificate: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        crt_store: v.string(),
        certificate: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        acl_name: v.optional(v.string()),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        acl_name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        criterion: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        value: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        acl_name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        criterion: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        value: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        filters: v.pipe(v.array(FilterSelectorSchema), v.minLength(1)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        type: v.picklist(['enable', 'disable']),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        filters: v.pipe(v.array(FilterSelectorSchema), v.minLength(1)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        type: v.picklist(['enable', 'disable']),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        rules: v.pipe(v.array(FilterSequenceRuleSchema), v.minLength(1)),
        side: v.picklist(['global', 'request', 'response']),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        rules: v.pipe(v.array(FilterSequenceRuleSchema), v.minLength(1)),
        side: v.picklist(['global', 'request', 'response']),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        acl_name: v.optional(v.string()),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        acl_name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        criterion: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        value: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        acl_name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        criterion: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        value: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        acl_name: v.optional(v.string()),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        acl_name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        criterion: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        value: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        acl_name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        criterion: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        value: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        length: v.pipe(v.number(), v.integer()),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        type: v.picklist(['request', 'response']),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        length: v.pipe(v.number(), v.integer()),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        type: v.picklist(['request', 'response']),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        filters: v.pipe(v.array(FilterSelectorSchema), v.minLength(1)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        type: v.picklist(['enable', 'disable']),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        filters: v.pipe(v.array(FilterSelectorSchema), v.minLength(1)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        type: v.picklist(['enable', 'disable']),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        rules: v.pipe(v.array(FilterSequenceRuleSchema), v.minLength(1)),
        side: v.picklist(['global', 'request', 'response']),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        rules: v.pipe(v.array(FilterSequenceRuleSchema), v.minLength(1)),
        side: v.picklist(['global', 'request', 'response']),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cond: v.picklist(['if', 'unless']),
        cond_test: v.string(),
        metadata: v.optional(v.record(v.string(), v.object({}))),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cond: v.picklist(['if', 'unless']),
        cond_test: v.string(),
        metadata: v.optional(v.record(v.string(), v.object({}))),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ transaction_id: v.optional(v.string()) }))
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ userlist: v.string(), transaction_id: v.optional(v.string()) }))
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
      v.object({
        userlist: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:${}"]+$/)),
        users: v.optional(v.string()),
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
      v.object({ name: v.string(), userlist: v.string(), transaction_id: v.optional(v.string()) }),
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
      v.object({
        name: v.string(),
        userlist: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        users: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        userlist: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ transaction_id: v.optional(v.string()) }))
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        error_files: v.array(ErrorfileSchema),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_]+$/)),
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
    .input(v.object({ name: v.string(), transaction_id: v.optional(v.string()) }))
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        error_files: v.array(ErrorfileSchema),
        metadata: v.optional(v.record(v.string(), v.object({}))),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ transaction_id: v.optional(v.string()) }))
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .input(v.object({ name: v.string(), transaction_id: v.optional(v.string()) }))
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ transaction_id: v.optional(v.string()) }))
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .input(v.object({ name: v.string(), transaction_id: v.optional(v.string()) }))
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ mailers_section: v.string(), transaction_id: v.optional(v.string()) }))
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
      v.object({
        mailers_section: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        address: v.pipe(v.string(), v.regex(/^\S+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_${}"]+$/)),
        port: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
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
      v.object({
        name: v.string(),
        mailers_section: v.string(),
        transaction_id: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        mailers_section: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        address: v.pipe(v.string(), v.regex(/^\S+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        port: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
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
      v.object({
        name: v.string(),
        mailers_section: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ resolver: v.string(), transaction_id: v.optional(v.string()) }))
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
      v.object({
        resolver: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        address: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:${}"]+$/)),
        port: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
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
      v.object({ name: v.string(), resolver: v.string(), transaction_id: v.optional(v.string()) }),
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
      v.object({
        name: v.string(),
        resolver: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        address: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        port: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        ),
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
      v.object({
        name: v.string(),
        resolver: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ peer_section: v.string(), transaction_id: v.optional(v.string()) }))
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
      v.object({
        peer_section: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        address: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:${}"]+$/)),
        port: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        shard: v.optional(v.pipe(v.number(), v.integer())),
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
      v.object({
        name: v.string(),
        peer_section: v.string(),
        transaction_id: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        peer_section: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        address: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        port: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        shard: v.optional(v.pipe(v.number(), v.integer())),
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
      v.object({
        name: v.string(),
        peer_section: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        skip_version: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        skip_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        only_validate: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        entries: v.optional(TraceEntriesSchema),
        metadata: v.optional(v.record(v.string(), v.object({}))),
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        entries: v.optional(TraceEntriesSchema),
        metadata: v.optional(v.record(v.string(), v.object({}))),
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        trace: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Trace parameters')),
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        trace: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Trace parameters')),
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
      v.object({
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        full_section: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ userlist: v.string(), transaction_id: v.optional(v.string()) }))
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
      v.object({
        userlist: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        groups: v.optional(v.string()),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        password: v.string(),
        secure_password: v.boolean(),
        username: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:${}"]+$/)),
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
      v.object({
        username: v.string(),
        userlist: v.string(),
        transaction_id: v.optional(v.string()),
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
      v.object({
        username: v.string(),
        userlist: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        groups: v.optional(v.string()),
        metadata: v.optional(v.record(v.string(), v.object({}))),
        password: v.string(),
        secure_password: v.boolean(),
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
      v.object({
        username: v.string(),
        userlist: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ transaction_id: v.optional(v.string()) }))
    .output(v.pipe(v.number(), v.integer())),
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
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}-\d+$/)) }))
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
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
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
    .input(v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        value: v.optional(v.string()),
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
    .input(v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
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
    .input(v.object({ certificate: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
  getServicesHaproxyRuntimeBackendsParentNameServers: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/backends/{parent_name}/servers',
      tags: ['Server'],
      summary: "Return an array of runtime servers' settings",
      description: "Returns an array of all servers' runtime settings.",
      successDescription: 'Successful operation',
    })
    .input(v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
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
      v.object({
        include_unmanaged: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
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
      v.object({
        name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        force_sync: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        forceDelete: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        force_sync: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        force_sync: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        key: v.optional(v.string()),
        value: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        force_sync: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        force_sync: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        value: v.pipe(v.string(), v.description('Map value')),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        force_sync: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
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
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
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
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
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
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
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
      v.object({
        name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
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
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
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
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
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
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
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
      v.object({
        name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        index: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
            ),
          ),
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
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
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
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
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
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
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
      v.object({
        name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        file: v.optional(v.string()),
        line_number: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        sni_filter: v.optional(v.array(v.string())),
        ssl_bind_config: v.optional(v.string()),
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
      v.object({
        name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        cert_file: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        line_number: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
            ),
          ),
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
    .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        filter: v.optional(v.pipe(v.string(), v.regex(/^[^\r\n;#]+$/))),
        key: v.optional(v.pipe(v.string(), v.regex(/^[^\r\n;#]+$/))),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        data_type: StickTableEntrySchema,
        key: v.pipe(v.string(), v.regex(/^[^\r\n;#]+$/)),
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
    .input(v.object({ transaction_id: v.optional(v.string()) }))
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
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .input(v.object({ name: v.string(), transaction_id: v.optional(v.string()) }))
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
      v.object({
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
      }),
    )
    .output(v.pipe(v.number(), v.integer())),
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
    .output(v.string()),
  getServicesHaproxySpoeSpoeFilesName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/spoe/spoe_files/{name}',
      tags: ['Spoe'],
      summary: 'Return one SPOE file',
      description: 'Returns one SPOE file.',
      successDescription: 'Successful operation',
    })
    .input(v.object({ name: v.string() }))
    .output(v.partial(v.object({ data: v.string() }))),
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
    .input(v.object({ name: v.string() })),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        name: v.string(),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        messages: v.optional(v.string()),
        name: v.string(),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        messages: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
        transaction_id: v.optional(v.string()),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        status: v.optional(v.picklist(['failed', 'in_progress'])),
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.string(),
      }),
    )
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
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.string(),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.string(),
      }),
    ),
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
      v.object({
        type: v.optional(v.picklist(['frontend', 'backend', 'server'])),
        name: v.optional(v.string()),
        parent: v.optional(v.string()),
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
    .input(v.object({ name: v.string() })),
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
      v.object({
        name: v.string(),
        skip_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ name: v.string() })),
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
    .input(v.object({ name: v.string() })),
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
      v.object({
        name: v.string(),
        skip_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ name: v.string() })),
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
      v.object({
        skip_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ name: v.string() }))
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
      v.object({
        name: v.string(),
        skip_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        skip_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ name: v.string() })),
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
      v.object({
        name: v.string(),
        skip_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        name: v.string(),
        skip_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ name: v.string() }))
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
      v.object({
        name: v.string(),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        file: v.optional(v.string()),
        line_number: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        sni_filter: v.optional(v.array(v.string())),
        ssl_bind_config: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        certificate: v.string(),
        line_number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ status: v.optional(v.picklist(['failed', 'in_progress'])) }))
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
      v.object({
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        id: v.string(),
        force_reload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ id: v.string() })),
  getSpecification: oc
    .route({
      method: 'GET',
      path: '/specification',
      tags: ['Specification'],
      summary: 'Data Plane API Specification',
      description: 'Return Data Plane API OpenAPI specification',
      successDescription: 'Success',
    })
    .output(v.object({})),
  getSpecificationOpenapiv3: oc
    .route({
      method: 'GET',
      path: '/specification_openapiv3',
      tags: ['SpecificationOpenapiv3'],
      summary: 'Data Plane API v3 Specification',
      description: 'Return Data Plane API OpenAPI v3 specification',
      successDescription: 'Success',
    })
    .output(v.object({})),
}
