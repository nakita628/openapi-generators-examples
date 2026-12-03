import { os } from '@orpc/server'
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
  .input(z.object({ transaction_id: z.string().exactOptional() }))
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        .meta({ description: 'Delay before the first DNS resolution attempt and between retries.' })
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
  .input(z.object({ name: z.string(), transaction_id: z.string().exactOptional() }))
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        .meta({ description: 'Delay before the first DNS resolution attempt and between retries.' })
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      acl_name: z.string().exactOptional(),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      filters: z.array(FilterSelectorSchema).min(1),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      type: z.enum(['enable', 'disable']),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      filters: z.array(FilterSelectorSchema).min(1),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      type: z.enum(['enable', 'disable']),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      rules: z.array(FilterSequenceRuleSchema).min(1),
      side: z.enum(['global', 'request', 'response']),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      rules: z.array(FilterSequenceRuleSchema).min(1),
      side: z.enum(['global', 'request', 'response']),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      prefix: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      prefix: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      prefix: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ transaction_id: z.string().exactOptional() }))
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .input(z.object({ name: z.string(), transaction_id: z.string().exactOptional() }))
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ crt_store: z.string(), transaction_id: z.string().exactOptional() }))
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
    z.object({
      crt_store: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      crt_store: z.string(),
      certificate: z.string(),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      crt_store: z.string(),
      certificate: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      crt_store: z.string(),
      certificate: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      acl_name: z.string().exactOptional(),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      filters: z.array(FilterSelectorSchema).min(1),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      type: z.enum(['enable', 'disable']),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      filters: z.array(FilterSelectorSchema).min(1),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      type: z.enum(['enable', 'disable']),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      rules: z.array(FilterSequenceRuleSchema).min(1),
      side: z.enum(['global', 'request', 'response']),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      rules: z.array(FilterSequenceRuleSchema).min(1),
      side: z.enum(['global', 'request', 'response']),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      acl_name: z.string().exactOptional(),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      acl_name: z.string().exactOptional(),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      length: z.int(),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      type: z.enum(['request', 'response']),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      length: z.int(),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      type: z.enum(['request', 'response']),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      filters: z.array(FilterSelectorSchema).min(1),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      type: z.enum(['enable', 'disable']),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      filters: z.array(FilterSelectorSchema).min(1),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      type: z.enum(['enable', 'disable']),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      rules: z.array(FilterSequenceRuleSchema).min(1),
      side: z.enum(['global', 'request', 'response']),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      rules: z.array(FilterSequenceRuleSchema).min(1),
      side: z.enum(['global', 'request', 'response']),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      cond: z.enum(['if', 'unless']),
      cond_test: z.string(),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      cond: z.enum(['if', 'unless']),
      cond_test: z.string(),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ transaction_id: z.string().exactOptional() }))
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ userlist: z.string(), transaction_id: z.string().exactOptional() }))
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
    z.object({
      userlist: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      name: z.string().regex(/^[A-Za-z0-9-_.:${}"]+$/),
      users: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      userlist: z.string(),
      transaction_id: z.string().exactOptional(),
    }),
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
    z.object({
      name: z.string(),
      userlist: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      users: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      userlist: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ transaction_id: z.string().exactOptional() }))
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      error_files: z.array(ErrorfileSchema),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      name: z.string().regex(/^[A-Za-z0-9-_]+$/),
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
  .input(z.object({ name: z.string(), transaction_id: z.string().exactOptional() }))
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      error_files: z.array(ErrorfileSchema),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ transaction_id: z.string().exactOptional() }))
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .input(z.object({ name: z.string(), transaction_id: z.string().exactOptional() }))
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ transaction_id: z.string().exactOptional() }))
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .input(z.object({ name: z.string(), transaction_id: z.string().exactOptional() }))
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ mailers_section: z.string(), transaction_id: z.string().exactOptional() }))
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
    z.object({
      mailers_section: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      name: z.string(),
      mailers_section: z.string(),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      mailers_section: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      address: z.string().regex(/^\S+$/),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      port: z.int().min(1).max(65535),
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
    z.object({
      name: z.string(),
      mailers_section: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ resolver: z.string(), transaction_id: z.string().exactOptional() }))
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
    z.object({
      resolver: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      name: z.string(),
      resolver: z.string(),
      transaction_id: z.string().exactOptional(),
    }),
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
    z.object({
      name: z.string(),
      resolver: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      address: z.string().regex(/^[^\s]+$/),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      port: z.int().min(1).max(65535).nullable().exactOptional(),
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
    z.object({
      name: z.string(),
      resolver: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ peer_section: z.string(), transaction_id: z.string().exactOptional() }))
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
    z.object({
      peer_section: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      name: z.string(),
      peer_section: z.string(),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      peer_section: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      name: z.string(),
      peer_section: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      skip_version: z.stringbool().default(false).exactOptional(),
      skip_reload: z.stringbool().default(false).exactOptional(),
      only_validate: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      entries: TraceEntriesSchema.exactOptional(),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
      entries: TraceEntriesSchema.exactOptional(),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      trace: z.string().min(1).meta({ description: 'Trace parameters' }),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      trace: z.string().min(1).meta({ description: 'Trace parameters' }),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      full_section: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ userlist: z.string(), transaction_id: z.string().exactOptional() }))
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
    z.object({
      userlist: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      username: z.string(),
      userlist: z.string(),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      username: z.string(),
      userlist: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      username: z.string(),
      userlist: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ transaction_id: z.string().exactOptional() }))
  .output(z.int())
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
  .input(z.object({ id: z.string().regex(/^\d{4}-\d{2}-\d{2}-\d+$/) }))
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
  .input(z.object({ id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
  .input(z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      id: z.string().meta({ readOnly: true }).exactOptional(),
      value: z.string().exactOptional(),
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
  .input(z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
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
  .input(z.object({ certificate: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
  .input(z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
      'on-error': z.enum(['fastinter', 'fail-check', 'sudden-death', 'mark-down']).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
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
  .input(z.object({ include_unmanaged: z.stringbool().default(false).exactOptional() }))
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
  .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
    z.object({
      name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      force_sync: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      forceDelete: z.stringbool().exactOptional(),
      force_sync: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      force_sync: z.stringbool().default(false).exactOptional(),
      id: z.string().meta({ readOnly: true }).exactOptional(),
      key: z.string().exactOptional(),
      value: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      force_sync: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      force_sync: z.stringbool().default(false).exactOptional(),
      value: z.string().meta({ description: 'Map value' }),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      force_sync: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
  .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
  .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
  .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
    z.object({
      name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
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
  .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
  .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
  .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
  .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
  .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
  .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
    z.object({
      name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      file: z.string().exactOptional(),
      line_number: z.int().min(0).exactOptional(),
      sni_filter: z.array(z.string()).exactOptional(),
      ssl_bind_config: z.string().exactOptional(),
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
  .input(z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }))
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      data_type: StickTableEntrySchema,
      key: z.string().regex(/^[^\r\n;#]+$/),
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
  .input(z.object({ transaction_id: z.string().exactOptional() }))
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
    z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .input(z.object({ name: z.string(), transaction_id: z.string().exactOptional() }))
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
    }),
  )
  .output(z.int())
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
  .output(z.string())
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
  .input(z.object({ name: z.string() }))
  .output(z.object({ data: z.string().exactOptional() }))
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
  .input(z.object({ name: z.string() }))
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      name: z.string(),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      name: z.string(),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      messages: z.string().exactOptional(),
      name: z.string(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      name: z.string(),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      messages: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      name: z.string(),
      transaction_id: z.string().exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      name: z.string(),
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      status: z.enum(['failed', 'in_progress']).exactOptional(),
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      version: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
  .input(z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), id: z.string() }))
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
    z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      id: z.string(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), id: z.string() }))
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
    z.object({
      type: z.enum(['frontend', 'backend', 'server']).exactOptional(),
      name: z.string().exactOptional(),
      parent: z.string().exactOptional(),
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
  .input(z.object({ name: z.string() }))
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
    z.object({
      name: z.string(),
      skip_reload: z.stringbool().default(false).exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ name: z.string() }))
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
  .input(z.object({ name: z.string() }))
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
    z.object({
      name: z.string(),
      skip_reload: z.stringbool().default(false).exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ name: z.string() }))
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
    z.object({
      skip_reload: z.stringbool().default(false).exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ name: z.string() }))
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
    z.object({
      name: z.string(),
      skip_reload: z.stringbool().default(false).exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      skip_reload: z.stringbool().default(false).exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ force_reload: z.stringbool().default(false).exactOptional() }))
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
  .input(z.object({ name: z.string() }))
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
    z.object({
      name: z.string(),
      skip_reload: z.stringbool().default(false).exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
    z.object({
      name: z.string(),
      skip_reload: z.stringbool().default(false).exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ name: z.string() }))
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
    z.object({
      name: z.string(),
      force_reload: z.stringbool().default(false).exactOptional(),
      file: z.string().exactOptional(),
      line_number: z.int().min(0).exactOptional(),
      sni_filter: z.array(z.string()).exactOptional(),
      ssl_bind_config: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      certificate: z.string(),
      line_number: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
      force_reload: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ status: z.enum(['failed', 'in_progress']).exactOptional() }))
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
    z.object({
      version: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string(), force_reload: z.stringbool().default(false).exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
