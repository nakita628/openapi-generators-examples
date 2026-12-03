import { oc } from '@orpc/contract'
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
    .input(z.object({ id: z.string() }))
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
      z.object({
        id: z.string(),
        access_key_id: z.string().meta({ description: 'AWS Access Key ID.' }).exactOptional(),
        allowlist: z
          .array(AwsFiltersSchema)
          .meta({ description: 'Specify the AWS filters used to filter the EC2 instances to add' })
          .exactOptional(),
        denylist: z
          .array(AwsFiltersSchema)
          .meta({
            description: 'Specify the AWS filters used to filter the EC2 instances to ignore',
          })
          .exactOptional(),
        description: z.string().exactOptional(),
        enabled: z.boolean(),
        ipv4_address: z
          .enum(['private', 'public'])
          .meta({
            description:
              'Select which IPv4 address the Service Discovery has to use for the backend server entry',
          }),
        name: z.string(),
        region: z.string(),
        retry_timeout: z
          .int()
          .min(1)
          .meta({
            description: 'Duration in seconds in-between data pulling requests to the AWS region',
          }),
        secret_access_key: z
          .string()
          .meta({ description: 'AWS Secret Access Key.' })
          .exactOptional(),
        server_slots_base: z.int().default(10).exactOptional(),
        server_slots_growth_increment: z.int().exactOptional(),
        server_slots_growth_type: z
          .enum(['linear', 'exponential'])
          .default('exponential')
          .exactOptional(),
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
    .input(z.object({ id: z.string() })),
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
    .input(z.object({ id: z.string() }))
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
      z.object({
        id: z.string(),
        address: z.string().regex(/^[^\s]+$/),
        defaults: z
          .string()
          .meta({
            description:
              'Name of the defaults section to be used in backends created by this service',
          })
          .exactOptional(),
        description: z.string().exactOptional(),
        enabled: z.boolean(),
        health_check_policy: z
          .enum(['none', 'any', 'all', 'min'])
          .default('none')
          .meta({
            description:
              "Defines the health check conditions required for each node to be considered valid for the service.\n  none: all nodes are considered valid\n  any: a node is considered valid if any one health check is 'passing'\n  all: a node is considered valid if all health checks are 'passing'\n  min: a node is considered valid if the number of 'passing' checks is greater or equal to the 'health_check_policy_min' value.\n    If the node has less health checks configured then 'health_check_policy_min' it is considered invalid.",
          })
          .exactOptional(),
        health_check_policy_min: z.int().exactOptional(),
        mode: z.enum(['http', 'https']).default('http').exactOptional(),
        name: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        port: z.int().min(1).max(65535),
        retry_timeout: z
          .int()
          .min(1)
          .meta({
            description:
              'Duration in seconds in-between data pulling requests to the consul server',
          }),
        server_slots_base: z.int().default(10).exactOptional(),
        server_slots_growth_increment: z.int().exactOptional(),
        server_slots_growth_type: z
          .enum(['linear', 'exponential'])
          .default('exponential')
          .exactOptional(),
        service_allowlist: z.array(z.string().regex(/^[^\s]+$/)).exactOptional(),
        service_denylist: z.array(z.string().regex(/^[^\s]+$/)).exactOptional(),
        service_name_regexp: z
          .string()
          .meta({ description: 'Regular expression used to filter services by name.' })
          .exactOptional(),
        token: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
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
    .input(z.object({ id: z.string() })),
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
    .input(z.object({ transaction_id: z.string().exactOptional() }))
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ name: z.string(), transaction_id: z.string().exactOptional() }))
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        acl_name: z.string().exactOptional(),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        acl_name: z.string().regex(/^[^\s]+$/),
        criterion: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        value: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        acl_name: z.string().regex(/^[^\s]+$/),
        criterion: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        value: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        filters: z.array(FilterSelectorSchema).min(1),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        type: z.enum(['enable', 'disable']),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        filters: z.array(FilterSelectorSchema).min(1),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        type: z.enum(['enable', 'disable']),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        rules: z.array(FilterSequenceRuleSchema).min(1),
        side: z.enum(['global', 'request', 'response']),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        rules: z.array(FilterSequenceRuleSchema).min(1),
        side: z.enum(['global', 'request', 'response']),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        target_server: z.string().regex(/^[^\s]+$/),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        target_server: z.string().regex(/^[^\s]+$/),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        prefix: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        prefix: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        prefix: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ transaction_id: z.string().exactOptional() }))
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ name: z.string(), transaction_id: z.string().exactOptional() }))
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ crt_store: z.string(), transaction_id: z.string().exactOptional() }))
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
      z.object({
        crt_store: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        crt_store: z.string(),
        certificate: z.string(),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        crt_store: z.string(),
        certificate: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        crt_store: z.string(),
        certificate: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        acl_name: z.string().exactOptional(),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        acl_name: z.string().regex(/^[^\s]+$/),
        criterion: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        value: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        acl_name: z.string().regex(/^[^\s]+$/),
        criterion: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        value: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        filters: z.array(FilterSelectorSchema).min(1),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        type: z.enum(['enable', 'disable']),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        filters: z.array(FilterSelectorSchema).min(1),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        type: z.enum(['enable', 'disable']),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        rules: z.array(FilterSequenceRuleSchema).min(1),
        side: z.enum(['global', 'request', 'response']),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        rules: z.array(FilterSequenceRuleSchema).min(1),
        side: z.enum(['global', 'request', 'response']),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        acl_name: z.string().exactOptional(),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        acl_name: z.string().regex(/^[^\s]+$/),
        criterion: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        value: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        acl_name: z.string().regex(/^[^\s]+$/),
        criterion: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        value: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        acl_name: z.string().exactOptional(),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        acl_name: z.string().regex(/^[^\s]+$/),
        criterion: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        value: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        acl_name: z.string().regex(/^[^\s]+$/),
        criterion: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        value: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        name: z.string().regex(/^[^\s]+$/),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        name: z.string().regex(/^[^\s]+$/),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        length: z.int(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        type: z.enum(['request', 'response']),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        length: z.int(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        type: z.enum(['request', 'response']),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        filters: z.array(FilterSelectorSchema).min(1),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        type: z.enum(['enable', 'disable']),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        filters: z.array(FilterSelectorSchema).min(1),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        type: z.enum(['enable', 'disable']),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        rules: z.array(FilterSequenceRuleSchema).min(1),
        side: z.enum(['global', 'request', 'response']),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        rules: z.array(FilterSequenceRuleSchema).min(1),
        side: z.enum(['global', 'request', 'response']),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        cond: z.enum(['if', 'unless']),
        cond_test: z.string(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        cond: z.enum(['if', 'unless']),
        cond_test: z.string(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ transaction_id: z.string().exactOptional() }))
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ userlist: z.string(), transaction_id: z.string().exactOptional() }))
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
      z.object({
        userlist: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        name: z.string().regex(/^[A-Za-z0-9-_.:${}"]+$/),
        users: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        userlist: z.string(),
        transaction_id: z.string().exactOptional(),
      }),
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
      z.object({
        name: z.string(),
        userlist: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        users: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        userlist: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ transaction_id: z.string().exactOptional() }))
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        error_files: z.array(ErrorfileSchema),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        name: z.string().regex(/^[A-Za-z0-9-_]+$/),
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
    .input(z.object({ name: z.string(), transaction_id: z.string().exactOptional() }))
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        error_files: z.array(ErrorfileSchema),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ transaction_id: z.string().exactOptional() }))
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ name: z.string(), transaction_id: z.string().exactOptional() }))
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ transaction_id: z.string().exactOptional() }))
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        log_tag: z
          .string()
          .meta({ description: 'Override syslog log tag set by other "log-tag" directives.' })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        name: z.string().min(1).meta({ description: 'Name of the logging profile.' }),
        steps: LogProfileStepsSchema.exactOptional(),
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
    .input(z.object({ name: z.string(), transaction_id: z.string().exactOptional() }))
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        log_tag: z
          .string()
          .meta({ description: 'Override syslog log tag set by other "log-tag" directives.' })
          .exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        steps: LogProfileStepsSchema.exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ mailers_section: z.string(), transaction_id: z.string().exactOptional() }))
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
      z.object({
        mailers_section: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        address: z.string().regex(/^\S+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        name: z.string().regex(/^[A-Za-z0-9-_${}"]+$/),
        port: z.int().min(1).max(65535),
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
      z.object({
        name: z.string(),
        mailers_section: z.string(),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        mailers_section: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        address: z.string().regex(/^\S+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        port: z.int().min(1).max(65535),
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
      z.object({
        name: z.string(),
        mailers_section: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ resolver: z.string(), transaction_id: z.string().exactOptional() }))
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
      z.object({
        resolver: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        address: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        name: z.string().regex(/^[A-Za-z0-9-_.:${}"]+$/),
        port: z.int().min(1).max(65535).nullable().exactOptional(),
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
      z.object({
        name: z.string(),
        resolver: z.string(),
        transaction_id: z.string().exactOptional(),
      }),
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
      z.object({
        name: z.string(),
        resolver: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        address: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        port: z.int().min(1).max(65535).nullable().exactOptional(),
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
      z.object({
        name: z.string(),
        resolver: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ peer_section: z.string(), transaction_id: z.string().exactOptional() }))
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
      z.object({
        peer_section: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        address: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        name: z.string().regex(/^[A-Za-z0-9-_.:${}"]+$/),
        port: z.int().min(1).max(65535).nullable(),
        shard: z.int().exactOptional(),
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
      z.object({
        name: z.string(),
        peer_section: z.string(),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        peer_section: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        address: z.string().regex(/^[^\s]+$/),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        port: z.int().min(1).max(65535).nullable(),
        shard: z.int().exactOptional(),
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
      z.object({
        name: z.string(),
        peer_section: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        skip_version: z.stringbool().default(false).exactOptional(),
        skip_reload: z.stringbool().default(false).exactOptional(),
        only_validate: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        entries: TraceEntriesSchema.exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
        entries: TraceEntriesSchema.exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        trace: z.string().min(1).meta({ description: 'Trace parameters' }),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        trace: z.string().min(1).meta({ description: 'Trace parameters' }),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ userlist: z.string(), transaction_id: z.string().exactOptional() }))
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
      z.object({
        userlist: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        groups: z.string().exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        password: z.string(),
        secure_password: z.boolean(),
        username: z.string().regex(/^[A-Za-z0-9-_.:${}"]+$/),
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
      z.object({
        username: z.string(),
        userlist: z.string(),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        username: z.string(),
        userlist: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        groups: z.string().exactOptional(),
        metadata: z.record(z.string(), z.object({})).exactOptional(),
        password: z.string(),
        secure_password: z.boolean(),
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
      z.object({
        username: z.string(),
        userlist: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ transaction_id: z.string().exactOptional() }))
    .output(z.int()),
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
    .input(z.object({ id: z.string().regex(/^\d{4}-\d{2}-\d{2}-\d+$/) }))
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
    .input(z.object({ id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
    .input(z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        value: z.string().exactOptional(),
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
    .input(z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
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
    .input(z.object({ certificate: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
  getServicesHaproxyRuntimeBackendsParentNameServers: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/runtime/backends/{parent_name}/servers',
      tags: ['Server'],
      summary: "Return an array of runtime servers' settings",
      description: "Returns an array of all servers' runtime settings.",
      successDescription: 'Successful operation',
    })
    .input(z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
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
    .input(z.object({ include_unmanaged: z.stringbool().default(false).exactOptional() }))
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
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
      z.object({
        name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        force_sync: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        forceDelete: z.stringbool().exactOptional(),
        force_sync: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        force_sync: z.stringbool().default(false).exactOptional(),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        key: z.string().exactOptional(),
        value: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        force_sync: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        force_sync: z.stringbool().default(false).exactOptional(),
        value: z.string().meta({ description: 'Map value' }),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        force_sync: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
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
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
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
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
      z.object({
        name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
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
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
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
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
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
      z.object({
        name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .nullable(),
          )
          .exactOptional(),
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
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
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
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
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
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
      z.object({
        name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        file: z.string().exactOptional(),
        line_number: z.int().min(0).exactOptional(),
        sni_filter: z.array(z.string()).exactOptional(),
        ssl_bind_config: z.string().exactOptional(),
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
      z.object({
        name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        cert_file: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        line_number: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .nullable(),
          )
          .exactOptional(),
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
    .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        data_type: StickTableEntrySchema,
        key: z.string().regex(/^[^\r\n;#]+$/),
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
    .input(z.object({ transaction_id: z.string().exactOptional() }))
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
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ name: z.string(), transaction_id: z.string().exactOptional() }))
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
      }),
    )
    .output(z.int()),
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
    .output(z.string()),
  getServicesHaproxySpoeSpoeFilesName: oc
    .route({
      method: 'GET',
      path: '/services/haproxy/spoe/spoe_files/{name}',
      tags: ['Spoe'],
      summary: 'Return one SPOE file',
      description: 'Returns one SPOE file.',
      successDescription: 'Successful operation',
    })
    .input(z.object({ name: z.string() }))
    .output(z.object({ data: z.string().exactOptional() })),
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
    .input(z.object({ name: z.string() })),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        name: z.string(),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        messages: z.string().exactOptional(),
        name: z.string(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        messages: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
        transaction_id: z.string().exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        status: z.enum(['failed', 'in_progress']).exactOptional(),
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
    .input(z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), id: z.string() }))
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
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        id: z.string(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), id: z.string() })),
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
      z.object({
        type: z.enum(['frontend', 'backend', 'server']).exactOptional(),
        name: z.string().exactOptional(),
        parent: z.string().exactOptional(),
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
    .input(z.object({ name: z.string() })),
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
      z.object({
        name: z.string(),
        skip_reload: z.stringbool().default(false).exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ name: z.string() })),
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
    .input(z.object({ name: z.string() })),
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
      z.object({
        name: z.string(),
        skip_reload: z.stringbool().default(false).exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ name: z.string() })),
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
      z.object({
        skip_reload: z.stringbool().default(false).exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ name: z.string() }))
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
      z.object({
        name: z.string(),
        skip_reload: z.stringbool().default(false).exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        skip_reload: z.stringbool().default(false).exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ force_reload: z.stringbool().default(false).exactOptional() }))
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
    .input(z.object({ name: z.string() })),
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
      z.object({
        name: z.string(),
        skip_reload: z.stringbool().default(false).exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
      z.object({
        name: z.string(),
        skip_reload: z.stringbool().default(false).exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ name: z.string() }))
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
      z.object({
        name: z.string(),
        force_reload: z.stringbool().default(false).exactOptional(),
        file: z.string().exactOptional(),
        line_number: z.int().min(0).exactOptional(),
        sni_filter: z.array(z.string()).exactOptional(),
        ssl_bind_config: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        certificate: z.string(),
        line_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        force_reload: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ status: z.enum(['failed', 'in_progress']).exactOptional() }))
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
      z.object({
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
    .input(z.object({ id: z.string() }))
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
      z.object({ id: z.string(), force_reload: z.stringbool().default(false).exactOptional() }),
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
    .input(z.object({ id: z.string() })),
  getSpecification: oc
    .route({
      method: 'GET',
      path: '/specification',
      tags: ['Specification'],
      summary: 'Data Plane API Specification',
      description: 'Return Data Plane API OpenAPI specification',
      successDescription: 'Success',
    })
    .output(z.object({})),
  getSpecificationOpenapiv3: oc
    .route({
      method: 'GET',
      path: '/specification_openapiv3',
      tags: ['SpecificationOpenapiv3'],
      summary: 'Data Plane API v3 Specification',
      description: 'Return Data Plane API OpenAPI v3 specification',
      successDescription: 'Success',
    })
    .output(z.object({})),
}
