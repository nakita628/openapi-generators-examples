import { os } from '@orpc/server'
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

export const getServices = os
  .route({
    method: 'GET',
    path: '/services',
    tags: ['Discovery'],
    summary: 'Return list of service endpoints',
    description: 'Returns a list of API managed services endpoints.',
    successDescription: 'Success',
  })
  .output(EndpointsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxy = os
  .route({
    method: 'GET',
    path: '/services/haproxy',
    tags: ['Discovery'],
    summary: 'Return list of HAProxy related endpoints',
    description: 'Returns a list of HAProxy related endpoints.',
    successDescription: 'Success',
  })
  .output(EndpointsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfiguration = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration',
    tags: ['Discovery'],
    summary: 'Return list of HAProxy advanced configuration endpoints',
    description:
      'Returns a list of endpoints to be used for advanced configuration of HAProxy objects.',
    successDescription: 'Success',
  })
  .output(EndpointsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationAcme = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/acme',
    tags: ['Acme'],
    summary: 'Return an array of ACME providers',
    description: 'Returns an array of all configured ACME providers.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ transaction_id: v.optional(v.string()) }))
  .output(AcmeProvidersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationAcme = os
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
      contact: v.optional(v.pipe(v.string(), v.description('Contact email for the ACME account'))),
      curves: v.optional(v.pipe(v.string(), v.description('Curves used with the ECDSA key type'))),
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
          v.description('The map which will be used to store the ACME token (key) and thumbprint'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationAcmeName = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/acme/{name}',
    tags: ['Acme'],
    summary: 'Return an ACME provider',
    description: 'Returns one ACME provider configuration by its name.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ name: v.string(), transaction_id: v.optional(v.string()) }))
  .output(AcmeProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationAcmeName = os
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
      contact: v.optional(v.pipe(v.string(), v.description('Contact email for the ACME account'))),
      curves: v.optional(v.pipe(v.string(), v.description('Curves used with the ECDSA key type'))),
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
          v.description('The map which will be used to store the ACME token (key) and thumbprint'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationAcmeName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackends = os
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
  .output(BackendsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationBackends = os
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
  .output(BackendSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsName = os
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
  .output(BackendSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsName = os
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
  .output(BackendSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationBackendsName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameAcls = os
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
  .output(AclsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameAcls = os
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
  .output(AclsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameAclsIndex = os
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
  .output(AclSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationBackendsParentNameAclsIndex = os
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
  .output(AclSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameAclsIndex = os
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
  .output(AclSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationBackendsParentNameAclsIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameFilterConfigs = os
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
  .output(FilterConfigsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameFilterConfigs = os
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
  .output(FilterConfigsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/backends/{parent_name}/filter_configs/{index}',
    tags: ['FilterConfig'],
    summary: 'Return one Filter Config',
    description: "Returns one Filter Config configuration by it's index in the specified Backend.",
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
  .output(FilterConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex = os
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
  .output(FilterConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex = os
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
  .output(FilterConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex = os
  .route({
    method: 'DELETE',
    path: '/services/haproxy/configuration/backends/{parent_name}/filter_configs/{index}',
    tags: ['FilterConfig'],
    summary: 'Delete a Filter Config',
    description: "Deletes a Filter Config configuration by it's index from the specified Backend.",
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameFilterRules = os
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
  .output(FilterRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameFilterRules = os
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
  .output(FilterRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex = os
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
  .output(FilterRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex = os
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
  .output(FilterRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex = os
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
  .output(FilterRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameFilterSequences = os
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
  .output(FilterSequencesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameFilterSequences = os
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
  .output(FilterSequencesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex = os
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
  .output(FilterSequenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex = os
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
  .output(FilterSequenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex = os
  .route({
    method: 'PUT',
    path: '/services/haproxy/configuration/backends/{parent_name}/filter_sequences/{index}',
    tags: ['FilterSequence'],
    summary: 'Replace a Filter Sequence',
    description: "Replaces a Filter Sequence configuration by it's index in the specified Backend.",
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
  .output(FilterSequenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameFilters = os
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
  .output(FiltersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameFilters = os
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
  .output(FiltersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameFiltersIndex = os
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
  .output(FilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationBackendsParentNameFiltersIndex = os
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
  .output(FilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameFiltersIndex = os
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
  .output(FilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationBackendsParentNameFiltersIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRules = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/backends/{parent_name}/http_after_response_rules',
    tags: ['HTTPAfterResponseRule'],
    summary: 'Return an array of all HTTP After Response Rules',
    description: 'Returns all HTTP After Response Rules that are configured in specified Backend.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      transaction_id: v.optional(v.string()),
    }),
  )
  .output(HttpAfterResponseRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRules = os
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
  .output(HttpAfterResponseRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex = os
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
  .output(HttpAfterResponseRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex = os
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
  .output(HttpAfterResponseRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex = os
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
  .output(HttpAfterResponseRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameHttpChecks = os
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
  .output(HttpChecksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameHttpChecks = os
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
  .output(HttpChecksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex = os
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
  .output(HttpCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex = os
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
  .output(HttpCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex = os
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
  .output(HttpCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameHttpErrorRules = os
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
  .output(HttpErrorRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameHttpErrorRules = os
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
  .output(HttpErrorRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/backends/{parent_name}/http_error_rules/{index}',
    tags: ['HTTPErrorRule'],
    summary: 'Return one HTTP Error Rule',
    description: 'Returns one HTTP Error Rule configuration by its index in the specified Backend.',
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
  .output(HttpErrorRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex = os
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
  .output(HttpErrorRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex = os
  .route({
    method: 'PUT',
    path: '/services/haproxy/configuration/backends/{parent_name}/http_error_rules/{index}',
    tags: ['HTTPErrorRule'],
    summary: 'Replace a HTTP Error Rule',
    description: 'Replaces a HTTP Error Rule configuration by its index in the specified Backend.',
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
  .output(HttpErrorRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex = os
  .route({
    method: 'DELETE',
    path: '/services/haproxy/configuration/backends/{parent_name}/http_error_rules/{index}',
    tags: ['HTTPErrorRule'],
    summary: 'Delete a HTTP Error Rule',
    description: 'Deletes a HTTP Error Rule configuration by its index from the specified Backend.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameHttpRequestRules = os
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
  .output(HttpRequestRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameHttpRequestRules = os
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
  .output(HttpRequestRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex = os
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
  .output(HttpRequestRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex = os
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
      nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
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
          v.union([v.literal(301), v.literal(302), v.literal(303), v.literal(307), v.literal(308)]),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex = os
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
      nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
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
          v.union([v.literal(301), v.literal(302), v.literal(303), v.literal(307), v.literal(308)]),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameHttpResponseRules = os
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
  .output(HttpResponseRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameHttpResponseRules = os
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
  .output(HttpResponseRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex = os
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
  .output(HttpResponseRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex = os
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
      nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
      redir_code: v.optional(
        v.nullable(
          v.union([v.literal(301), v.literal(302), v.literal(303), v.literal(307), v.literal(308)]),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex = os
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
      nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
      redir_code: v.optional(
        v.nullable(
          v.union([v.literal(301), v.literal(302), v.literal(303), v.literal(307), v.literal(308)]),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameLogTargets = os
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
  .output(LogTargetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameLogTargets = os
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
  .output(LogTargetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex = os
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
  .output(LogTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex = os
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
  .output(LogTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex = os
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
  .output(LogTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameServerSwitchingRules = os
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
  .output(ServerSwitchingRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameServerSwitchingRules = os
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
  .output(ServerSwitchingRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex = os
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
  .output(ServerSwitchingRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex = os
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
  .output(ServerSwitchingRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex = os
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
  .output(ServerSwitchingRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameServerTemplates = os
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
  .output(ServerTemplatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationBackendsParentNameServerTemplates = os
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
  .output(ServerTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefix = os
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
  .output(ServerTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefix = os
  .route({
    method: 'PUT',
    path: '/services/haproxy/configuration/backends/{parent_name}/server_templates/{prefix}',
    tags: ['ServerTemplate'],
    summary: 'Replace a server template',
    description: 'Replaces a server template configuration by its prefix in the specified backend.',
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
  .output(ServerTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefix = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameServers = os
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
  .output(ServersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationBackendsParentNameServers = os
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
  .output(ServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameServersName = os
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
  .output(ServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameServersName = os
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
  .output(ServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationBackendsParentNameServersName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameStickRules = os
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
  .output(StickRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameStickRules = os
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
  .output(StickRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameStickRulesIndex = os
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
  .output(StickRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationBackendsParentNameStickRulesIndex = os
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
  .output(StickRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameStickRulesIndex = os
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
  .output(StickRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationBackendsParentNameStickRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameTcpChecks = os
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
  .output(TcpChecksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameTcpChecks = os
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
  .output(TcpChecksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex = os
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
  .output(TcpCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex = os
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
  .output(TcpCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex = os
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
  .output(TcpCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameTcpRequestRules = os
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
  .output(TcpRequestRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameTcpRequestRules = os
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
  .output(TcpRequestRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex = os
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
  .output(TcpRequestRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex = os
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
      nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex = os
  .route({
    method: 'PUT',
    path: '/services/haproxy/configuration/backends/{parent_name}/tcp_request_rules/{index}',
    tags: ['TCPRequestRule'],
    summary: 'Replace a TCP Request Rule',
    description: 'Replaces a TCP Request Rule configuration by its index in the specified Backend.',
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
      nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameTcpResponseRules = os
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
  .output(TcpResponseRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameTcpResponseRules = os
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
  .output(TcpResponseRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex = os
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
  .output(TcpResponseRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex = os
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
      nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex = os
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
      nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationCaches = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/caches',
    tags: ['Cache'],
    summary: 'Return an array of caches',
    description: 'Returns an array of all configured caches.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ transaction_id: v.optional(v.string()) }))
  .output(CachesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationCaches = os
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
      total_max_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4095))),
    }),
  )
  .output(CacheSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationCachesName = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/caches/{name}',
    tags: ['Cache'],
    summary: 'Return a cache',
    description: 'Returns one cache section configuration by its name.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ name: v.string(), transaction_id: v.optional(v.string()) }))
  .output(CacheSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationCachesName = os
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
      total_max_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4095))),
    }),
  )
  .output(CacheSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationCachesName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationCrtStores = os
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
  .output(CrtStoresSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationCrtStores = os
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
  .output(CrtStoreSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoads = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/crt_stores/{crt_store}/crt_loads',
    tags: ['CrtLoad'],
    summary: 'Return an array of crt loads',
    description: 'Returns all crt loads that are configured in the specified crt store.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ crt_store: v.string(), transaction_id: v.optional(v.string()) }))
  .output(CrtLoadsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoads = os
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
  .output(CrtLoadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificate = os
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
  .output(CrtLoadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificate = os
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
  .output(CrtLoadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificate = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationCrtStoresName = os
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
  .output(CrtStoreSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationCrtStoresName = os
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
  .output(CrtStoreSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationCrtStoresName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaults = os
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
  .output(DefaultsSectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationDefaults = os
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
  .output(DefaultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaults = os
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
  .output(DefaultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsName = os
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
  .output(DefaultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsName = os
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
  .output(DefaultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationDefaultsName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameAcls = os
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
  .output(AclsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameAcls = os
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
  .output(AclsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameAclsIndex = os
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
  .output(AclSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationDefaultsParentNameAclsIndex = os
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
  .output(AclSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameAclsIndex = os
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
  .output(AclSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationDefaultsParentNameAclsIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameFilterConfigs = os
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
  .output(FilterConfigsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameFilterConfigs = os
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
  .output(FilterConfigsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/defaults/{parent_name}/filter_configs/{index}',
    tags: ['FilterConfig'],
    summary: 'Return one Filter Config',
    description: "Returns one Filter Config configuration by it's index in the specified Defaults.",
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
  .output(FilterConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex = os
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
  .output(FilterConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex = os
  .route({
    method: 'PUT',
    path: '/services/haproxy/configuration/defaults/{parent_name}/filter_configs/{index}',
    tags: ['FilterConfig'],
    summary: 'Replace a Filter Config',
    description: "Replaces a Filter Config configuration by it's index in the specified Defaults.",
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
  .output(FilterConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex = os
  .route({
    method: 'DELETE',
    path: '/services/haproxy/configuration/defaults/{parent_name}/filter_configs/{index}',
    tags: ['FilterConfig'],
    summary: 'Delete a Filter Config',
    description: "Deletes a Filter Config configuration by it's index from the specified Defaults.",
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameFilterRules = os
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
  .output(FilterRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameFilterRules = os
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
  .output(FilterRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex = os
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
  .output(FilterRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex = os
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
  .output(FilterRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex = os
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
  .output(FilterRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameFilterSequences = os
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
  .output(FilterSequencesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameFilterSequences = os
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
  .output(FilterSequencesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex = os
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
  .output(FilterSequenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex = os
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
  .output(FilterSequenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex = os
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
  .output(FilterSequenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRules = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/defaults/{parent_name}/http_after_response_rules',
    tags: ['HTTPAfterResponseRule'],
    summary: 'Return an array of all HTTP After Response Rules',
    description: 'Returns all HTTP After Response Rules that are configured in specified Defaults.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      transaction_id: v.optional(v.string()),
    }),
  )
  .output(HttpAfterResponseRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRules = os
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
  .output(HttpAfterResponseRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex = os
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
  .output(HttpAfterResponseRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex = os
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
  .output(HttpAfterResponseRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex = os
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
  .output(HttpAfterResponseRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpChecks = os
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
  .output(HttpChecksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpChecks = os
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
  .output(HttpChecksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex = os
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
  .output(HttpCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex = os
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
  .output(HttpCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex = os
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
  .output(HttpCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpErrorRules = os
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
  .output(HttpErrorRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpErrorRules = os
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
  .output(HttpErrorRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex = os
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
  .output(HttpErrorRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex = os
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
  .output(HttpErrorRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex = os
  .route({
    method: 'PUT',
    path: '/services/haproxy/configuration/defaults/{parent_name}/http_error_rules/{index}',
    tags: ['HTTPErrorRule'],
    summary: 'Replace a HTTP Error Rule',
    description: 'Replaces a HTTP Error Rule configuration by its index in the specified Defaults.',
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
  .output(HttpErrorRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpRequestRules = os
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
  .output(HttpRequestRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpRequestRules = os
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
  .output(HttpRequestRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex = os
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
  .output(HttpRequestRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex = os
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
      nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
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
          v.union([v.literal(301), v.literal(302), v.literal(303), v.literal(307), v.literal(308)]),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex = os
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
      nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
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
          v.union([v.literal(301), v.literal(302), v.literal(303), v.literal(307), v.literal(308)]),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpResponseRules = os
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
  .output(HttpResponseRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpResponseRules = os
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
  .output(HttpResponseRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex = os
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
  .output(HttpResponseRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex = os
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
      nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
      redir_code: v.optional(
        v.nullable(
          v.union([v.literal(301), v.literal(302), v.literal(303), v.literal(307), v.literal(308)]),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex = os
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
      nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
      redir_code: v.optional(
        v.nullable(
          v.union([v.literal(301), v.literal(302), v.literal(303), v.literal(307), v.literal(308)]),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameLogTargets = os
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
  .output(LogTargetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameLogTargets = os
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
  .output(LogTargetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex = os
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
  .output(LogTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex = os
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
  .output(LogTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex = os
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
  .output(LogTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameQuicInitialRules = os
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
  .output(QuicInitialRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameQuicInitialRules = os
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
  .output(QuicInitialRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex = os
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
  .output(QuicInitialRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex = os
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
  .output(QuicInitialRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex = os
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
  .output(QuicInitialRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameTcpChecks = os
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
  .output(TcpChecksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameTcpChecks = os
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
  .output(TcpChecksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex = os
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
  .output(TcpCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex = os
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
  .output(TcpCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex = os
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
  .output(TcpCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameTcpRequestRules = os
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
  .output(TcpRequestRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameTcpRequestRules = os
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
  .output(TcpRequestRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex = os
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
  .output(TcpRequestRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex = os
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
      nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex = os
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
      nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameTcpResponseRules = os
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
  .output(TcpResponseRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameTcpResponseRules = os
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
  .output(TcpResponseRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex = os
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
  .output(TcpResponseRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex = os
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
      nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex = os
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
      nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFcgiApps = os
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
  .output(FcgiAppsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationFcgiApps = os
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
  .output(FcgiAppSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFcgiAppsName = os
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
  .output(FcgiAppSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFcgiAppsName = os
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
  .output(FcgiAppSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationFcgiAppsName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFcgiAppsParentNameAcls = os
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
  .output(AclsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFcgiAppsParentNameAcls = os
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
  .output(AclsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex = os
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
  .output(AclSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex = os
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
  .output(AclSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex = os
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
  .output(AclSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontends = os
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
  .output(FrontendsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationFrontends = os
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
  .output(FrontendSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsName = os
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
  .output(FrontendSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsName = os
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
  .output(FrontendSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationFrontendsName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameAcls = os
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
  .output(AclsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameAcls = os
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
  .output(AclsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameAclsIndex = os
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
  .output(AclSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationFrontendsParentNameAclsIndex = os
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
  .output(AclSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameAclsIndex = os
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
  .output(AclSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationFrontendsParentNameAclsIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRules = os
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
  .output(BackendSwitchingRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRules = os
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
  .output(BackendSwitchingRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex = os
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
  .output(BackendSwitchingRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex = os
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
  .output(BackendSwitchingRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex = os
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
  .output(BackendSwitchingRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameBinds = os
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
  .output(BindsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationFrontendsParentNameBinds = os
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
  .output(BindSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameBindsName = os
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
  .output(BindSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameBindsName = os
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
  .output(BindSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationFrontendsParentNameBindsName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameCaptures = os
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
  .output(CapturesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameCaptures = os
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
  .output(CapturesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameCapturesIndex = os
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
  .output(CaptureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationFrontendsParentNameCapturesIndex = os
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
  .output(CaptureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameCapturesIndex = os
  .route({
    method: 'PUT',
    path: '/services/haproxy/configuration/frontends/{parent_name}/captures/{index}',
    tags: ['DeclareCapture'],
    summary: 'Replace a Declare Capture',
    description: 'Replaces a Declare Capture configuration by its index in the specified frontend.',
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
  .output(CaptureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationFrontendsParentNameCapturesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameFilterConfigs = os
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
  .output(FilterConfigsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameFilterConfigs = os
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
  .output(FilterConfigsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/frontends/{parent_name}/filter_configs/{index}',
    tags: ['FilterConfig'],
    summary: 'Return one Filter Config',
    description: "Returns one Filter Config configuration by it's index in the specified Frontend.",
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
  .output(FilterConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex = os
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
  .output(FilterConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex = os
  .route({
    method: 'PUT',
    path: '/services/haproxy/configuration/frontends/{parent_name}/filter_configs/{index}',
    tags: ['FilterConfig'],
    summary: 'Replace a Filter Config',
    description: "Replaces a Filter Config configuration by it's index in the specified Frontend.",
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
  .output(FilterConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex = os
  .route({
    method: 'DELETE',
    path: '/services/haproxy/configuration/frontends/{parent_name}/filter_configs/{index}',
    tags: ['FilterConfig'],
    summary: 'Delete a Filter Config',
    description: "Deletes a Filter Config configuration by it's index from the specified Frontend.",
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameFilterRules = os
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
  .output(FilterRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameFilterRules = os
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
  .output(FilterRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex = os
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
  .output(FilterRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex = os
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
  .output(FilterRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex = os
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
  .output(FilterRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameFilterSequences = os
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
  .output(FilterSequencesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameFilterSequences = os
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
  .output(FilterSequencesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex = os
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
  .output(FilterSequenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex = os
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
  .output(FilterSequenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex = os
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
  .output(FilterSequenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameFilters = os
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
  .output(FiltersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameFilters = os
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
  .output(FiltersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameFiltersIndex = os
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
  .output(FilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationFrontendsParentNameFiltersIndex = os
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
  .output(FilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameFiltersIndex = os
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
  .output(FilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationFrontendsParentNameFiltersIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameForceBeSwitches = os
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
  .output(ForceBeSwitchesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationFrontendsParentNameForceBeSwitches = os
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
  .output(ForceBeSwitchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndex = os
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
  .output(ForceBeSwitchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndex = os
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
  .output(ForceBeSwitchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRules = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/frontends/{parent_name}/http_after_response_rules',
    tags: ['HTTPAfterResponseRule'],
    summary: 'Return an array of all HTTP After Response Rules',
    description: 'Returns all HTTP After Response Rules that are configured in specified Frontend.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      transaction_id: v.optional(v.string()),
    }),
  )
  .output(HttpAfterResponseRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRules = os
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
  .output(HttpAfterResponseRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex = os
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
  .output(HttpAfterResponseRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex = os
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
  .output(HttpAfterResponseRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex = os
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
  .output(HttpAfterResponseRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpErrorRules = os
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
  .output(HttpErrorRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpErrorRules = os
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
  .output(HttpErrorRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex = os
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
  .output(HttpErrorRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex = os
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
  .output(HttpErrorRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex = os
  .route({
    method: 'PUT',
    path: '/services/haproxy/configuration/frontends/{parent_name}/http_error_rules/{index}',
    tags: ['HTTPErrorRule'],
    summary: 'Replace a HTTP Error Rule',
    description: 'Replaces a HTTP Error Rule configuration by its index in the specified Frontend.',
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
  .output(HttpErrorRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpRequestRules = os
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
  .output(HttpRequestRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpRequestRules = os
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
  .output(HttpRequestRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex = os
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
  .output(HttpRequestRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex = os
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
      nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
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
          v.union([v.literal(301), v.literal(302), v.literal(303), v.literal(307), v.literal(308)]),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex = os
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
      nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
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
          v.union([v.literal(301), v.literal(302), v.literal(303), v.literal(307), v.literal(308)]),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpResponseRules = os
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
  .output(HttpResponseRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpResponseRules = os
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
  .output(HttpResponseRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex = os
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
  .output(HttpResponseRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex = os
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
      nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
      redir_code: v.optional(
        v.nullable(
          v.union([v.literal(301), v.literal(302), v.literal(303), v.literal(307), v.literal(308)]),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex = os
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
      nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
      redir_code: v.optional(
        v.nullable(
          v.union([v.literal(301), v.literal(302), v.literal(303), v.literal(307), v.literal(308)]),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameLogTargets = os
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
  .output(LogTargetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameLogTargets = os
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
  .output(LogTargetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex = os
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
  .output(LogTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex = os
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
  .output(LogTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex = os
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
  .output(LogTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameQuicInitialRules = os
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
  .output(QuicInitialRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameQuicInitialRules = os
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
  .output(QuicInitialRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex = os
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
  .output(QuicInitialRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex = os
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
  .output(QuicInitialRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex = os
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
  .output(QuicInitialRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameSslFrontUses = os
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
  .output(SslFrontUsesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationFrontendsParentNameSslFrontUses = os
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
  .output(SslFrontUseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndex = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/frontends/{parent_name}/ssl_front_uses/{index}',
    tags: ['SSLFrontUse'],
    summary: 'Return one SSL Front Use',
    description: 'Returns one SSL Front Use configuration by its index in the specified Frontend.',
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
  .output(SslFrontUseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndex = os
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
  .output(SslFrontUseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndex = os
  .route({
    method: 'DELETE',
    path: '/services/haproxy/configuration/frontends/{parent_name}/ssl_front_uses/{index}',
    tags: ['SSLFrontUse'],
    summary: 'Delete a SSL Front Use',
    description: 'Deletes a SSL Front Use configuration by its index from the specified Frontend.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameTcpRequestRules = os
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
  .output(TcpRequestRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameTcpRequestRules = os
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
  .output(TcpRequestRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex = os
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
  .output(TcpRequestRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex = os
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
      nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex = os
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
      nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationGlobal = os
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
  .output(GlobalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationGlobal = os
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
  .output(GlobalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationGlobalLogTargets = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/global/log_targets',
    tags: ['LogTarget'],
    summary: 'Return an array of all global Log Targets',
    description: 'Returns all Log Targets that are configured in the global section.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ transaction_id: v.optional(v.string()) }))
  .output(LogTargetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationGlobalLogTargets = os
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
  .output(LogTargetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationGlobalLogTargetsIndex = os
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
  .output(LogTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationGlobalLogTargetsIndex = os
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
  .output(LogTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationGlobalLogTargetsIndex = os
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
  .output(LogTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationGlobalLogTargetsIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationGroups = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/groups',
    tags: ['Group'],
    summary: 'Return an array of groups',
    description: 'Returns an array of all groups belonging to the specified userlist.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ userlist: v.string(), transaction_id: v.optional(v.string()) }))
  .output(GroupsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationGroups = os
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
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationGroupsName = os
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
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationGroupsName = os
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
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationGroupsName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationHealthchecks = os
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
  .output(HealthChecksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationHealthchecks = os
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
  .output(HealthCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationHealthchecksName = os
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
  .output(HealthCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationHealthchecksName = os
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
  .output(HealthCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationHealthchecksName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationHealthchecksParentNameHttpChecks = os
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
  .output(HttpChecksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationHealthchecksParentNameHttpChecks = os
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
  .output(HttpChecksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/healthchecks/{parent_name}/http_checks/{index}',
    tags: ['HTTPCheck'],
    summary: 'Return one HTTP Check',
    description: 'Returns one HTTP Check configuration by its index in the specified Healthcheck.',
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
  .output(HttpCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex = os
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
  .output(HttpCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex = os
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
  .output(HttpCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex = os
  .route({
    method: 'DELETE',
    path: '/services/haproxy/configuration/healthchecks/{parent_name}/http_checks/{index}',
    tags: ['HTTPCheck'],
    summary: 'Delete a HTTP Check',
    description: 'Deletes a HTTP Check configuration by its index from the specified Healthcheck.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationHealthchecksParentNameTcpChecks = os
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
  .output(TcpChecksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationHealthchecksParentNameTcpChecks = os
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
  .output(TcpChecksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex = os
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
  .output(TcpCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex = os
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
  .output(TcpCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex = os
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
  .output(TcpCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationHttpErrorsSections = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/http_errors_sections',
    tags: ['HTTPErrors'],
    summary: 'Return an array of HTTP errors sections',
    description: 'Returns an array of all configured HTTP errors sections.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ transaction_id: v.optional(v.string()) }))
  .output(HttpErrorsSectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationHttpErrorsSections = os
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
  .output(HttpErrorsSectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationHttpErrorsSectionsName = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/http_errors_sections/{name}',
    tags: ['HTTPErrors'],
    summary: 'Return a HTTP errors section',
    description: 'Returns one HTTP errors section configuration by its name.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ name: v.string(), transaction_id: v.optional(v.string()) }))
  .output(HttpErrorsSectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationHttpErrorsSectionsName = os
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
  .output(HttpErrorsSectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationHttpErrorsSectionsName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationHttpHardenings = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/http_hardenings',
    tags: ['HTTPHardening'],
    summary: 'Return all the HTTP Hardening profiles',
    description: 'Returns an array of all the configured http_hardening sections in HAProxy',
    successDescription: 'Successful operation',
  })
  .input(v.object({ transaction_id: v.optional(v.string()) }))
  .output(HttpHardeningsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationHttpHardenings = os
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
        v.pipe(v.picklist(['on', 'off']), v.description('Enables or disables every delete check.')),
      ),
      all_reject: v.optional(
        v.pipe(v.picklist(['on', 'off']), v.description('Enables or disables every reject check.')),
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
        v.pipe(v.picklist(['on', 'off']), v.description('Rejects folded header or trailer lines.')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationHttpHardeningsName = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/http_hardenings/{name}',
    tags: ['HTTPHardening'],
    summary: 'Return an HTTP Hardening profile',
    description: 'Find an http_hardening section by its name',
    successDescription: 'Successful operation',
  })
  .input(v.object({ name: v.string(), transaction_id: v.optional(v.string()) }))
  .output(HttpHardeningSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationHttpHardeningsName = os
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
        v.pipe(v.picklist(['on', 'off']), v.description('Enables or disables every delete check.')),
      ),
      all_reject: v.optional(
        v.pipe(v.picklist(['on', 'off']), v.description('Enables or disables every reject check.')),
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
        v.pipe(v.picklist(['on', 'off']), v.description('Rejects folded header or trailer lines.')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationHttpHardeningsName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationLogForwards = os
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
  .output(LogForwardsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationLogForwards = os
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
  .output(LogForwardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationLogForwardsName = os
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
  .output(LogForwardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationLogForwardsName = os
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
  .output(LogForwardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationLogForwardsName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationLogForwardsParentNameBinds = os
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
  .output(BindsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationLogForwardsParentNameBinds = os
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
  .output(BindSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationLogForwardsParentNameBindsName = os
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
  .output(BindSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationLogForwardsParentNameBindsName = os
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
  .output(BindSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationLogForwardsParentNameBindsName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationLogForwardsParentNameDgramBinds = os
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
  .output(DgramBindsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationLogForwardsParentNameDgramBinds = os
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
  .output(DgramBindSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationLogForwardsParentNameDgramBindsName = os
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
  .output(DgramBindSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationLogForwardsParentNameDgramBindsName = os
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
  .output(DgramBindSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationLogForwardsParentNameDgramBindsName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationLogForwardsParentNameLogTargets = os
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
  .output(LogTargetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationLogForwardsParentNameLogTargets = os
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
  .output(LogTargetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex = os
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
  .output(LogTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex = os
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
  .output(LogTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex = os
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
  .output(LogTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationLogProfiles = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/log_profiles',
    tags: ['LogProfile'],
    summary: 'Return an array of log profiles',
    description: 'Returns an array of all configured log profiles.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ transaction_id: v.optional(v.string()) }))
  .output(LogProfilesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationLogProfiles = os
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
  .output(LogProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationLogProfilesName = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/log_profiles/{name}',
    tags: ['LogProfile'],
    summary: 'Return a log profile',
    description: 'Returns one log profile configuration by its name.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ name: v.string(), transaction_id: v.optional(v.string()) }))
  .output(LogProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationLogProfilesName = os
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
  .output(LogProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationLogProfilesName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationLoggersSections = os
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
  .output(LoggersSectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationLoggersSections = os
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
  .output(LoggersSectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationLoggersSectionsName = os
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
  .output(LoggersSectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationLoggersSectionsName = os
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
  .output(LoggersSectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationLoggersSectionsName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationLoggersSectionsParentNameLogTargets = os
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
  .output(LogTargetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationLoggersSectionsParentNameLogTargets = os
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
  .output(LogTargetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex = os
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
  .output(LogTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex = os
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
  .output(LogTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex = os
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
  .output(LogTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationMailerEntries = os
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
  .output(MailerEntriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationMailerEntries = os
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
  .output(MailerEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationMailerEntriesName = os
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
  .output(MailerEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationMailerEntriesName = os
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
  .output(MailerEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationMailerEntriesName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationMailersSection = os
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
  .output(MailersSectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationMailersSection = os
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
  .output(MailersSectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationMailersSectionName = os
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
  .output(MailersSectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationMailersSectionName = os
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
  .output(MailersSectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationMailersSectionName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationNameservers = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/nameservers',
    tags: ['Nameserver'],
    summary: 'Return an array of nameservers',
    description: 'Returns an array of all nameservers belonging to the specified resolver.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ resolver: v.string(), transaction_id: v.optional(v.string()) }))
  .output(NameserversSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationNameservers = os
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
  .output(NameserverSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationNameserversName = os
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
  .output(NameserverSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationNameserversName = os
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
  .output(NameserverSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationNameserversName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationPeerEntries = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/peer_entries',
    tags: ['PeerEntry'],
    summary: 'Return an array of peer entries',
    description: 'Returns an array of all peer entries belonging to the specified peer section.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ peer_section: v.string(), transaction_id: v.optional(v.string()) }))
  .output(PeerEntriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationPeerEntries = os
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
  .output(PeerEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationPeerEntriesName = os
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
  .output(PeerEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationPeerEntriesName = os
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
  .output(PeerEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationPeerEntriesName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationPeerSection = os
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
  .output(PeerSectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationPeerSection = os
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
  .output(PeerSectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationPeerSectionName = os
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
  .output(PeerSectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationPeerSectionName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationPeersParentNameBinds = os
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
  .output(BindsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationPeersParentNameBinds = os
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
  .output(BindSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationPeersParentNameBindsName = os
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
  .output(BindSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationPeersParentNameBindsName = os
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
  .output(BindSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationPeersParentNameBindsName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationPeersParentNameLogTargets = os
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
  .output(LogTargetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationPeersParentNameLogTargets = os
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
  .output(LogTargetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationPeersParentNameLogTargetsIndex = os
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
  .output(LogTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationPeersParentNameLogTargetsIndex = os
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
  .output(LogTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationPeersParentNameLogTargetsIndex = os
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
  .output(LogTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationPeersParentNameLogTargetsIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationPeersParentNameServers = os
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
  .output(ServersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationPeersParentNameServers = os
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
  .output(ServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationPeersParentNameServersName = os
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
  .output(ServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationPeersParentNameServersName = os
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
  .output(ServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationPeersParentNameServersName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationPeersParentNameTables = os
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
  .output(TablesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationPeersParentNameTables = os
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
  .output(TableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationPeersParentNameTablesName = os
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
  .output(TableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationPeersParentNameTablesName = os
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
  .output(TableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationPeersParentNameTablesName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationRaw = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationRaw = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationResolvers = os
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
  .output(ResolversSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationResolvers = os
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
  .output(ResolverSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationResolversName = os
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
  .output(ResolverSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationResolversName = os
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
  .output(ResolverSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationResolversName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationRings = os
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
  .output(RingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationRings = os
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
  .output(RingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationRingsName = os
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
  .output(RingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationRingsName = os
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
  .output(RingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationRingsName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationRingsParentNameServers = os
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
  .output(ServersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationRingsParentNameServers = os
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
  .output(ServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationRingsParentNameServersName = os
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
  .output(ServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationRingsParentNameServersName = os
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
  .output(ServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationRingsParentNameServersName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationTraces = os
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
  .output(TracesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationTraces = os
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
  .output(TracesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationTraces = os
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
  .output(TracesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationTraces = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationTracesEntries = os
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
  .output(TraceEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationTracesEntries = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationUserlists = os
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
  .output(UserlistsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationUserlists = os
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
  .output(UserlistSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationUserlistsName = os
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
  .output(UserlistSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationUserlistsName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationUsers = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/users',
    tags: ['User'],
    summary: 'Return an array of users',
    description: 'Returns an array of all users belonging to the specified userlist.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ userlist: v.string(), transaction_id: v.optional(v.string()) }))
  .output(UsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyConfigurationUsers = os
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
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationUsersUsername = os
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
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyConfigurationUsersUsername = os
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
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyConfigurationUsersUsername = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyConfigurationVersion = os
  .route({
    method: 'GET',
    path: '/services/haproxy/configuration/version',
    tags: ['Configuration'],
    summary: 'Return HAProxy configuration version',
    description: 'Returns the current HAProxy configuration file version.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ transaction_id: v.optional(v.string()) }))
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyReloads = os
  .route({
    method: 'GET',
    path: '/services/haproxy/reloads',
    tags: ['Reloads'],
    summary: 'Return list of HAProxy Reloads.',
    description: 'Returns a list of HAProxy reloads.',
    successDescription: 'Success',
  })
  .output(ReloadsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyReloadsId = os
  .route({
    method: 'GET',
    path: '/services/haproxy/reloads/{id}',
    tags: ['Reloads'],
    summary: 'Return one HAProxy reload status',
    description: 'Returns one HAProxy reload status.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}-\d+$/)) }))
  .output(ReloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntime = os
  .route({
    method: 'GET',
    path: '/services/haproxy/runtime',
    tags: ['Discovery'],
    summary: 'Return list of HAProxy advanced runtime endpoints',
    description:
      'Returns a list of endpoints to be used for advanced runtime settings of HAProxy objects.',
    successDescription: 'Success',
  })
  .output(EndpointsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeAcls = os
  .route({
    method: 'GET',
    path: '/services/haproxy/runtime/acls',
    tags: ['ACL Runtime'],
    summary: 'Return an array of all ACL files',
    description: 'Returns all ACL files using the runtime socket.',
    successDescription: 'Successful operation',
  })
  .output(AclFilesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeAclsId = os
  .route({
    method: 'GET',
    path: '/services/haproxy/runtime/acls/{id}',
    tags: ['ACL Runtime'],
    summary: 'Return an ACL file',
    description: 'Returns an ACL file by id using the runtime socket.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
  .output(AclFileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeAclsParentNameEntries = os
  .route({
    method: 'GET',
    path: '/services/haproxy/runtime/acls/{parent_name}/entries',
    tags: ['ACL Runtime'],
    summary: 'Return ACL entries',
    description: 'Returns an ACL runtime setting using the runtime socket.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
  .output(AclFilesEntriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyRuntimeAclsParentNameEntries = os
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
  .output(AclFileEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyRuntimeAclsParentNameEntries = os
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
  .output(AclFilesEntriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeAclsParentNameEntriesId = os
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
  .output(AclFileEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyRuntimeAclsParentNameEntriesId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeAcme = os
  .route({
    method: 'GET',
    path: '/services/haproxy/runtime/acme',
    tags: ['AcmeRuntime'],
    summary: 'ACME Status',
    description: 'Returns the status of each managed ACME certificate.',
    successDescription: 'Successful operation',
  })
  .output(AcmeStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyRuntimeAcme = os
  .route({
    method: 'PUT',
    path: '/services/haproxy/runtime/acme',
    tags: ['AcmeRuntime'],
    summary: 'Renew ACME certificate',
    description: 'Force renewal of an ACME certificate.',
    successDescription: 'Operation started',
  })
  .input(v.object({ certificate: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeBackendsParentNameServers = os
  .route({
    method: 'GET',
    path: '/services/haproxy/runtime/backends/{parent_name}/servers',
    tags: ['Server'],
    summary: "Return an array of runtime servers' settings",
    description: "Returns an array of all servers' runtime settings.",
    successDescription: 'Successful operation',
  })
  .input(v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
  .output(RuntimeServersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyRuntimeBackendsParentNameServers = os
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
      'on-error': v.optional(v.picklist(['fastinter', 'fail-check', 'sudden-death', 'mark-down'])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeBackendsParentNameServersName = os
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
  .output(RuntimeServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyRuntimeBackendsParentNameServersName = os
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
  .output(RuntimeServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyRuntimeBackendsParentNameServersName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeInfo = os
  .route({
    method: 'GET',
    path: '/services/haproxy/runtime/info',
    tags: ['Information'],
    summary: 'Return HAProxy process information',
    description: 'Return HAProxy process information',
    successDescription: 'Success',
  })
  .output(ProcessInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeMaps = os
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
  .output(MapsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeMapsName = os
  .route({
    method: 'GET',
    path: '/services/haproxy/runtime/maps/{name}',
    tags: ['Maps'],
    summary: 'Return one runtime map file',
    description: 'Returns one runtime map file.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
  .output(MapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyRuntimeMapsName = os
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
  .output(MapEntriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyRuntimeMapsName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeMapsParentNameEntries = os
  .route({
    method: 'GET',
    path: '/services/haproxy/runtime/maps/{parent_name}/entries',
    tags: ['Maps'],
    summary: 'Return one map runtime entries',
    description: 'Returns an array of all entries in a given runtime map file.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
  .output(MapEntriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyRuntimeMapsParentNameEntries = os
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
  .output(MapEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyRuntimeMapsParentNameEntries = os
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
  .output(MapEntriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeMapsParentNameEntriesId = os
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
  .output(MapEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyRuntimeMapsParentNameEntriesId = os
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
  .output(MapEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyRuntimeMapsParentNameEntriesId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeSslCaFiles = os
  .route({
    method: 'GET',
    path: '/services/haproxy/runtime/ssl_ca_files',
    tags: ['SSLRuntime'],
    summary: 'Return an array of all SSL CA files',
    description: 'Returns all SSL CA files using the runtime socket.',
    successDescription: 'Successful operation',
  })
  .output(SslCaFilesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyRuntimeSslCaFiles = os
  .route({
    method: 'POST',
    path: '/services/haproxy/runtime/ssl_ca_files',
    tags: ['SSLRuntime'],
    summary: 'Creates a new SSL CA file',
    description: 'Creates a new SSL CA file using the runtime socket.',
    successStatus: 201,
    successDescription: 'SSL CA file created',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeSslCaFilesName = os
  .route({
    method: 'GET',
    path: '/services/haproxy/runtime/ssl_ca_files/{name}',
    tags: ['SSLRuntime'],
    summary: 'Return an SSL CA file',
    description: 'Returns an SSL CA file by name using the runtime socket.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
  .output(SslCaFileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyRuntimeSslCaFilesName = os
  .route({
    method: 'PUT',
    path: '/services/haproxy/runtime/ssl_ca_files/{name}',
    tags: ['SSLRuntime'],
    summary: 'Update the contents of a CA file',
    description: 'Replace the contents of a CA file using the runtime socket.',
    successDescription: 'SSL CA payload added',
  })
  .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyRuntimeSslCaFilesName = os
  .route({
    method: 'DELETE',
    path: '/services/haproxy/runtime/ssl_ca_files/{name}',
    tags: ['SSLRuntime'],
    summary: 'Deletes a CA file',
    description: 'Deletes a CA file',
    successStatus: 204,
    successDescription: 'SSL CA deleted',
  })
  .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyRuntimeSslCaFilesNameEntries = os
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
  .output(SslCertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeSslCaFilesNameEntriesIndex = os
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
  .output(SslCertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeSslCerts = os
  .route({
    method: 'GET',
    path: '/services/haproxy/runtime/ssl_certs',
    tags: ['SSLRuntime'],
    summary: 'Return a list of SSL certificate files',
    description: 'Returns certificate files descriptions from runtime.',
    successDescription: 'Successful operation',
  })
  .output(SslCertificatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyRuntimeSslCerts = os
  .route({
    method: 'POST',
    path: '/services/haproxy/runtime/ssl_certs',
    tags: ['SSLRuntime'],
    summary: 'Create a new SSL certificate file',
    description: 'Creates a new SSL certificate file using the runtime socket.',
    successStatus: 201,
    successDescription: 'Certificate created',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeSslCertsName = os
  .route({
    method: 'GET',
    path: '/services/haproxy/runtime/ssl_certs/{name}',
    tags: ['SSLRuntime'],
    summary: 'Return one structured certificate',
    description: 'Returns one structured certificate using the runtime socket.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
  .output(SslCertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyRuntimeSslCertsName = os
  .route({
    method: 'PUT',
    path: '/services/haproxy/runtime/ssl_certs/{name}',
    tags: ['SSLRuntime'],
    summary: 'Replace the contents of a certificate',
    description: 'Sets a certificate payload using the runtime socket.',
    successDescription: 'File updated',
  })
  .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyRuntimeSslCertsName = os
  .route({
    method: 'DELETE',
    path: '/services/haproxy/runtime/ssl_certs/{name}',
    tags: ['SSLRuntime'],
    summary: 'Delete a certificate',
    description: 'Deletes a certificate using the runtime socket.',
    successStatus: 204,
    successDescription: 'File deleted',
  })
  .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeSslCrlFiles = os
  .route({
    method: 'GET',
    path: '/services/haproxy/runtime/ssl_crl_files',
    tags: ['SSLRuntime'],
    summary: 'Return an array of all the CRL files',
    description: 'Returns all the certificate revocation list files using the runtime socket.',
    successDescription: 'Successful operation',
  })
  .output(SslCrlsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyRuntimeSslCrlFiles = os
  .route({
    method: 'POST',
    path: '/services/haproxy/runtime/ssl_crl_files',
    tags: ['SSLRuntime'],
    summary: 'Create a new CRL file',
    description: 'Creates a new CRL file with its contents using the runtime socket.',
    successStatus: 201,
    successDescription: 'CRL file created',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeSslCrlFilesName = os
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
  .output(SslCrlEntriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyRuntimeSslCrlFilesName = os
  .route({
    method: 'PUT',
    path: '/services/haproxy/runtime/ssl_crl_files/{name}',
    tags: ['SSLRuntime'],
    summary: 'Replace the contents of a CRL file',
    description: 'Replaces the contents of a CRL file using the runtime socket.',
    successDescription: 'File modified',
  })
  .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyRuntimeSslCrlFilesName = os
  .route({
    method: 'DELETE',
    path: '/services/haproxy/runtime/ssl_crl_files/{name}',
    tags: ['SSLRuntime'],
    summary: 'Delete a CRL file',
    description: 'Deletes a CRL file using the runtime socket.',
    successStatus: 204,
    successDescription: 'File deleted',
  })
  .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeSslCrtLists = os
  .route({
    method: 'GET',
    path: '/services/haproxy/runtime/ssl_crt_lists',
    tags: ['SSLRuntime'],
    summary: 'Get the list of all crt-list files',
    description: 'Returns an array of crt-list file descriptions from runtime.',
    successDescription: 'Successful operation',
  })
  .output(SslCrtListsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeSslCrtListsEntries = os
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
  .output(SslCrtListEntriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyRuntimeSslCrtListsEntries = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyRuntimeSslCrtListsEntries = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeStickTables = os
  .route({
    method: 'GET',
    path: '/services/haproxy/runtime/stick_tables',
    tags: ['StickTable'],
    summary: 'Return Stick Tables',
    description: 'Returns an array of all stick tables.',
    successDescription: 'Successful operation',
  })
  .output(StickTablesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeStickTablesName = os
  .route({
    method: 'GET',
    path: '/services/haproxy/runtime/stick_tables/{name}',
    tags: ['StickTable'],
    summary: 'Return Stick Table',
    description: 'Returns one stick table from runtime.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }))
  .output(StickTableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyRuntimeStickTablesParentNameEntries = os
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
  .output(StickTableEntriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyRuntimeStickTablesParentNameEntries = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxySites = os
  .route({
    method: 'GET',
    path: '/services/haproxy/sites',
    tags: ['Sites'],
    summary: 'Return an array of sites',
    description: 'Returns an array of all configured sites.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ transaction_id: v.optional(v.string()) }))
  .output(SitesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxySites = os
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
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxySitesName = os
  .route({
    method: 'GET',
    path: '/services/haproxy/sites/{name}',
    tags: ['Sites'],
    summary: 'Return a site',
    description: "Returns one site configuration by it's name.",
    successDescription: 'Successful operation',
  })
  .input(v.object({ name: v.string(), transaction_id: v.optional(v.string()) }))
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxySitesName = os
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
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxySitesName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxySpoe = os
  .route({
    method: 'GET',
    path: '/services/haproxy/spoe',
    tags: ['Discovery'],
    summary: 'Return list of HAProxy SPOE endpoints',
    description: 'Returns a list of endpoints to be used for SPOE settings of HAProxy.',
    successDescription: 'Success',
  })
  .output(EndpointsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxySpoeParentNameVersion = os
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
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxySpoeSpoeFiles = os
  .route({
    method: 'GET',
    path: '/services/haproxy/spoe/spoe_files',
    tags: ['Spoe'],
    summary: 'Return all available SPOE files',
    description: 'Returns all available SPOE files.',
    successDescription: 'Successful operation',
  })
  .output(SpoeFilesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxySpoeSpoeFiles = os
  .route({
    method: 'POST',
    path: '/services/haproxy/spoe/spoe_files',
    tags: ['Spoe'],
    summary: 'Creates SPOE file with its entries',
    description: 'Creates SPOE file with its entries.',
    successStatus: 201,
    successDescription: 'SPOE file created with its entries',
  })
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxySpoeSpoeFilesName = os
  .route({
    method: 'GET',
    path: '/services/haproxy/spoe/spoe_files/{name}',
    tags: ['Spoe'],
    summary: 'Return one SPOE file',
    description: 'Returns one SPOE file.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ name: v.string() }))
  .output(v.partial(v.object({ data: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxySpoeSpoeFilesName = os
  .route({
    method: 'DELETE',
    path: '/services/haproxy/spoe/spoe_files/{name}',
    tags: ['Spoe'],
    summary: 'Delete SPOE file',
    description: 'Deletes SPOE file.',
    successStatus: 204,
    successDescription: 'SPOE file deleted',
  })
  .input(v.object({ name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxySpoeSpoeFilesParentNameScopes = os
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
  .output(SpoeScopesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxySpoeSpoeFilesParentNameScopes = os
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
  .output(SpoeScopeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxySpoeSpoeFilesParentNameScopesName = os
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
  .output(SpoeScopeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxySpoeSpoeFilesParentNameScopesName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgents = os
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
  .output(SpoeAgentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgents = os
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
  .output(SpoeAgentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsName = os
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
  .output(SpoeAgentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsName = os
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
  .output(SpoeAgentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroups = os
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
  .output(SpoeGroupsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroups = os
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
  .output(SpoeGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsName = os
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
  .output(SpoeGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsName = os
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
  .output(SpoeGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessages = os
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
  .output(SpoeMessagesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessages = os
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
  .output(SpoeMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesName = os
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
  .output(SpoeMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesName = os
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
  .output(SpoeMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxySpoeSpoeFilesParentNameTransactions = os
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
  .output(SpoeTransactionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxySpoeSpoeFilesParentNameTransactions = os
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
  .output(SpoeTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxySpoeSpoeFilesParentNameTransactionsId = os
  .route({
    method: 'GET',
    path: '/services/haproxy/spoe/spoe_files/{parent_name}/transactions/{id}',
    tags: ['SpoeTransactions'],
    summary: 'Return one SPOE configuration transactions',
    description: 'Returns one SPOE configuration transactions.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)), id: v.string() }),
  )
  .output(SpoeTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxySpoeSpoeFilesParentNameTransactionsId = os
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
  .output(SpoeTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxySpoeSpoeFilesParentNameTransactionsId = os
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
    v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)), id: v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyStats = os
  .route({
    method: 'GET',
    path: '/services/haproxy/stats',
    tags: ['Discovery'],
    summary: 'Return list of HAProxy stats endpoints',
    description: 'Returns a list of HAProxy stats endpoints.',
    successDescription: 'Success',
  })
  .output(EndpointsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyStatsNative = os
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
  .output(NativeStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyStorage = os
  .route({
    method: 'GET',
    path: '/services/haproxy/storage',
    tags: ['Discovery'],
    summary: 'Return list of HAProxy storage endpoints',
    description:
      'Returns a list of endpoints that use HAProxy storage for persistency, e.g. maps, ssl certificates...',
    successDescription: 'Success',
  })
  .output(EndpointsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyStorageGeneral = os
  .route({
    method: 'GET',
    path: '/services/haproxy/storage/general',
    tags: ['Storage'],
    summary: 'Return a list of all managed general use files',
    description: 'Returns a list of all managed general use files',
    successDescription: 'Successful operation',
  })
  .output(GeneralFilesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyStorageGeneral = os
  .route({
    method: 'POST',
    path: '/services/haproxy/storage/general',
    tags: ['Storage'],
    summary: 'Creates a managed storage general use file with contents',
    description: 'Creates a managed storage general use file with contents.',
    successStatus: 201,
    successDescription: 'General use file created with its contents',
  })
  .output(GeneralFileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyStorageGeneralName = os
  .route({
    method: 'GET',
    path: '/services/haproxy/storage/general/{name}',
    tags: ['Storage'],
    summary: 'Return the contents of one managed general use file from disk',
    description: 'Returns the contents of one managed general use file from disk',
    successDescription: 'Successful operation',
  })
  .input(v.object({ name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyStorageGeneralName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyStorageGeneralName = os
  .route({
    method: 'DELETE',
    path: '/services/haproxy/storage/general/{name}',
    tags: ['Storage'],
    summary: 'Deletes a managed general use file from disk',
    description: 'Deletes a managed general use file from disk.',
    successStatus: 204,
    successDescription: 'General use file deleted',
  })
  .input(v.object({ name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyStorageMaps = os
  .route({
    method: 'GET',
    path: '/services/haproxy/storage/maps',
    tags: ['Storage'],
    summary: 'Return a list of all managed map files',
    description: 'Returns a list of all managed map files',
    successDescription: 'Successful operation',
  })
  .output(MapsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyStorageMaps = os
  .route({
    method: 'POST',
    path: '/services/haproxy/storage/maps',
    tags: ['Storage'],
    summary: 'Creates a managed storage map file with its entries',
    description: 'Creates a managed storage map file with its entries.',
    successStatus: 201,
    successDescription: 'Map file created with its entries',
  })
  .output(MapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyStorageMapsName = os
  .route({
    method: 'GET',
    path: '/services/haproxy/storage/maps/{name}',
    tags: ['Storage'],
    summary: 'Return the contents of one managed map file from disk',
    description: 'Returns the contents of one managed map file from disk',
    successDescription: 'Successful operation',
  })
  .input(v.object({ name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyStorageMapsName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyStorageMapsName = os
  .route({
    method: 'DELETE',
    path: '/services/haproxy/storage/maps/{name}',
    tags: ['Storage'],
    summary: 'Deletes a managed map file from disk',
    description: 'Deletes a managed map file from disk.',
    successStatus: 204,
    successDescription: 'Map file deleted',
  })
  .input(v.object({ name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyStorageSslCertificates = os
  .route({
    method: 'GET',
    path: '/services/haproxy/storage/ssl_certificates',
    tags: ['Storage'],
    summary: 'Return all available SSL certificates on disk',
    description: 'Returns all available SSL certificates on disk.',
    successDescription: 'Successful operation',
  })
  .output(SslCertificatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyStorageSslCertificates = os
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
  .output(SslCertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyStorageSslCertificatesName = os
  .route({
    method: 'GET',
    path: '/services/haproxy/storage/ssl_certificates/{name}',
    tags: ['Storage'],
    summary: 'Return one SSL certificate from disk',
    description: 'Returns one SSL certificate from disk.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ name: v.string() }))
  .output(SslCertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyStorageSslCertificatesName = os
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
  .output(SslCertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyStorageSslCertificatesName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyStorageSslCrtLists = os
  .route({
    method: 'GET',
    path: '/services/haproxy/storage/ssl_crt_lists',
    tags: ['Storage'],
    summary: 'Return all available certificate lists on disk',
    description: 'Returns all available certificate lists on disk.',
    successDescription: 'Successful operation',
  })
  .output(SslCrtListFilesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyStorageSslCrtLists = os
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
  .output(SslCrtListFileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyStorageSslCrtListsName = os
  .route({
    method: 'GET',
    path: '/services/haproxy/storage/ssl_crt_lists/{name}',
    tags: ['Storage'],
    summary: 'Return one certificate list from disk',
    description: 'Returns one certificate list from disk.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyStorageSslCrtListsName = os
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
  .output(SslCrtListFileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyStorageSslCrtListsName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyStorageSslCrtListsNameEntries = os
  .route({
    method: 'GET',
    path: '/services/haproxy/storage/ssl_crt_lists/{name}/entries',
    tags: ['Storage'],
    summary: 'Returns all the entries in a CrtList',
    description: 'Returns all the entries in a certificate list.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ name: v.string() }))
  .output(SslCrtListEntriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyStorageSslCrtListsNameEntries = os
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
  .output(SslCrtListEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyStorageSslCrtListsNameEntries = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyTransactions = os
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
  .output(TransactionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServicesHaproxyTransactions = os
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
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesHaproxyTransactionsId = os
  .route({
    method: 'GET',
    path: '/services/haproxy/transactions/{id}',
    tags: ['Transactions'],
    summary: 'Return one HAProxy configuration transactions',
    description: 'Returns one HAProxy configuration transactions.',
    successDescription: 'Successful operation',
  })
  .input(v.object({ id: v.string() }))
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServicesHaproxyTransactionsId = os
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
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServicesHaproxyTransactionsId = os
  .route({
    method: 'DELETE',
    path: '/services/haproxy/transactions/{id}',
    tags: ['Transactions'],
    summary: 'Delete a transaction',
    description: 'Deletes a transaction.',
    successStatus: 204,
    successDescription: 'Transaction deleted',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
