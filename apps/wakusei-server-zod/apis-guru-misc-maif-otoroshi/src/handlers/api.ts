import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApiKeySchema,
  CanarySchema,
  CertificateSchema,
  ChaosConfigSchema,
  ClientConfigSchema,
  ConsoleDataExporterConfigSchema,
  CorsSettingsSchema,
  CustomDataExporterConfigSchema,
  DataExporterConfigSchema,
  DeletedSchema,
  DoneSchema,
  ESAlgoSettingsSchema,
  ElasticConfigSchema,
  ErrorTemplateSchema,
  ExposedApiSchema,
  FileDataExporterConfigSchema,
  FilteringSchema,
  GenericOauth2ModuleConfigSchema,
  GlobalConfigSchema,
  GlobalJwtVerifierSchema,
  GroupSchema,
  GzipSchema,
  HSAlgoSettingsSchema,
  HealthCheckSchema,
  ImportExportSchema,
  InCookieSchema,
  InHeaderSchema,
  InMemoryAuthModuleConfigSchema,
  InQueryParamSchema,
  IpFilteringSchema,
  JWKSAlgoSettingsSchema,
  KafkaConfigSchema,
  LdapAuthModuleConfigSchema,
  LocalJwtVerifierSchema,
  LocationSchema,
  MailerConsoleExporterConfigSchema,
  MailerGenericExporterConfigSchema,
  MailerMailgunExporterConfigSchema,
  MailerMailjetExporterConfigSchema,
  MailerSendgridExporterConfigSchema,
  OutageSchema,
  PassThroughSchema,
  PatchSchema,
  PulsarDataExporterConfigSchema,
  QuotasSchema,
  RSAlgoSettingsSchema,
  RedirectionSettingsSchema,
  RefJwtVerifierSchema,
  ScriptCompilationResultSchema,
  ScriptSchema,
  ServiceSchema,
  SignSchema,
  SnowMonkeyConfigSchema,
  StatsSchema,
  StatsdConfigSchema,
  TargetSchema,
  TransformSchema,
  ValidationAuthoritySchema,
} from '../components'

export const getApiApikeys = os
  .route({
    method: 'GET',
    path: '/api/apikeys',
    tags: ['apikeys'],
    summary: 'Get all api keys',
    description: 'Get all api keys',
    successDescription: 'Successful operation',
  })
  .output(z.array(ApiKeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAuths = os
  .route({
    method: 'GET',
    path: '/api/auths',
    tags: ['auth-config'],
    summary: 'Get all global auth. module configs',
    description: 'Get all global auth. module configs',
    successDescription: 'Successful operation',
  })
  .output(
    z.array(
      z.xor([
        LdapAuthModuleConfigSchema,
        InMemoryAuthModuleConfigSchema,
        GenericOauth2ModuleConfigSchema,
      ]),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAuths = os
  .route({
    method: 'POST',
    path: '/api/auths',
    tags: ['auth-config'],
    summary: 'Create one global auth. module config',
    description: 'Create one global auth. module config',
    successDescription: 'Successful operation',
  })
  .input(
    z.xor([
      LdapAuthModuleConfigSchema,
      InMemoryAuthModuleConfigSchema,
      GenericOauth2ModuleConfigSchema,
    ]),
  )
  .output(
    z.xor([
      LdapAuthModuleConfigSchema,
      InMemoryAuthModuleConfigSchema,
      GenericOauth2ModuleConfigSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAuthsId = os
  .route({
    method: 'GET',
    path: '/api/auths/{id}',
    tags: ['auth-config'],
    summary: 'Get one global auth. module configs',
    description: 'Get one global auth. module configs',
    successDescription: 'Successful operation',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z.xor([
      LdapAuthModuleConfigSchema,
      InMemoryAuthModuleConfigSchema,
      GenericOauth2ModuleConfigSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAuthsId = os
  .route({
    method: 'PUT',
    path: '/api/auths/{id}',
    tags: ['auth-config'],
    summary: 'Update one global auth. module config',
    description: 'Update one global auth. module config',
    successDescription: 'Successful operation',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z.xor([
      LdapAuthModuleConfigSchema,
      InMemoryAuthModuleConfigSchema,
      GenericOauth2ModuleConfigSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAuthsId = os
  .route({
    method: 'DELETE',
    path: '/api/auths/{id}',
    tags: ['auth-config'],
    summary: 'Delete one global auth. module config',
    description: 'Delete one global auth. module config',
    successDescription: 'Successful operation',
  })
  .input(z.object({ id: z.string() }))
  .output(DeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAuthsId = os
  .route({
    method: 'PATCH',
    path: '/api/auths/{id}',
    tags: ['auth-config'],
    summary: 'Update one global auth. module config',
    description: 'Update one global auth. module config',
    successDescription: 'Successful operation',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z.xor([
      LdapAuthModuleConfigSchema,
      InMemoryAuthModuleConfigSchema,
      GenericOauth2ModuleConfigSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCertificates = os
  .route({
    method: 'GET',
    path: '/api/certificates',
    tags: ['certificates'],
    summary: 'Get all certificates',
    description: 'Get all certificates',
    successDescription: 'Successful operation',
  })
  .output(z.array(CertificateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCertificates = os
  .route({
    method: 'POST',
    path: '/api/certificates',
    tags: ['certificates'],
    summary: 'Create one certificate',
    description: 'Create one certificate',
    successDescription: 'Successful operation',
  })
  .input(CertificateSchema)
  .output(CertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCertificatesId = os
  .route({
    method: 'GET',
    path: '/api/certificates/{id}',
    tags: ['certificates'],
    summary: 'Get one certificate by id',
    description: 'Get one certificate by id',
    successDescription: 'Successful operation',
  })
  .input(z.object({ id: z.string() }))
  .output(CertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCertificatesId = os
  .route({
    method: 'PUT',
    path: '/api/certificates/{id}',
    tags: ['certificates'],
    summary: 'Update one certificate by id',
    description: 'Update one certificate by id',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      id: z.string(),
      autoRenew: z
        .string()
        .meta({
          description: 'Allow Otoroshi to renew the certificate (if self signed)',
          examples: ['a string value'],
        }),
      ca: z
        .string()
        .meta({ description: 'Certificate is a CA (read only)', examples: ['a string value'] }),
      caRef: z
        .string()
        .meta({
          description: 'Reference for a CA certificate in otoroshi',
          examples: ['a string value'],
        }),
      chain: z
        .string()
        .meta({
          description: 'Certificate chain of trust in PEM format',
          examples: ['a string value'],
        }),
      domain: z
        .string()
        .meta({
          description: 'Domain of the certificate (read only)',
          examples: ['a string value'],
        }),
      from: z
        .string()
        .meta({ description: 'Start date of validity', examples: ['a string value'] }),
      privateKey: z
        .string()
        .meta({ description: 'PKCS8 private key in PEM format', examples: ['a string value'] }),
      selfSigned: z
        .string()
        .meta({
          description: 'Certificate is self signed  read only)',
          examples: ['a string value'],
        }),
      subject: z
        .string()
        .meta({
          description: 'Subject of the certificate (read only)',
          examples: ['a string value'],
        }),
      to: z.string().meta({ description: 'End date of validity', examples: ['a string value'] }),
      valid: z
        .string()
        .meta({ description: 'Certificate is valid (read only)', examples: ['a string value'] }),
    }),
  )
  .output(CertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCertificatesId = os
  .route({
    method: 'DELETE',
    path: '/api/certificates/{id}',
    tags: ['certificates'],
    summary: 'Delete one certificate by id',
    description: 'Delete one certificate by id',
    successDescription: 'Successful operation',
  })
  .input(z.object({ id: z.string() }))
  .output(DeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiCertificatesId = os
  .route({
    method: 'PATCH',
    path: '/api/certificates/{id}',
    tags: ['certificates'],
    summary: 'Update one certificate by id',
    description: 'Update one certificate by id',
    successDescription: 'Successful operation',
  })
  .input(z.object({ id: z.string() }))
  .output(CertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClientValidators = os
  .route({
    method: 'GET',
    path: '/api/client-validators',
    tags: ['validation-authorities'],
    summary: 'Get all validation authoritiess',
    description: 'Get all validation authoritiess',
    successDescription: 'Successful operation',
  })
  .output(z.array(ValidationAuthoritySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiClientValidators = os
  .route({
    method: 'POST',
    path: '/api/client-validators',
    tags: ['validation-authorities'],
    summary: 'Create one validation authorities',
    description: 'Create one validation authorities',
    successDescription: 'Successful operation',
  })
  .input(ValidationAuthoritySchema)
  .output(ValidationAuthoritySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClientValidatorsId = os
  .route({
    method: 'GET',
    path: '/api/client-validators/{id}',
    tags: ['validation-authorities'],
    summary: 'Get one validation authorities by id',
    description: 'Get one validation authorities by id',
    successDescription: 'Successful operation',
  })
  .input(z.object({ id: z.string() }))
  .output(ValidationAuthoritySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiClientValidatorsId = os
  .route({
    method: 'PUT',
    path: '/api/client-validators/{id}',
    tags: ['validation-authorities'],
    summary: 'Update one validation authorities by id',
    description: 'Update one validation authorities by id',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      id: z.string(),
      alwaysValid: z
        .boolean()
        .meta({
          description: 'Bypass http calls, every certificates are valids',
          examples: [true],
        }),
      badTtl: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The TTL for invalid access response caching', examples: [123] }),
      description: z
        .string()
        .meta({ description: 'The description of the settings', examples: ['a string value'] }),
      goodTtl: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The TTL for valid access response caching', examples: [123] }),
      headers: z
        .record(z.string(), z.string())
        .meta({ description: 'HTTP call headers', examples: [{ key: 'value' }] }),
      host: z
        .string()
        .meta({ description: 'The host of the server', examples: ['a string value'] }),
      method: z.string().meta({ description: 'The HTTP method', examples: ['a string value'] }),
      name: z
        .string()
        .meta({ description: 'The name of the settings', examples: ['a string value'] }),
      noCache: z.boolean().meta({ description: 'Avoid caching responses', examples: [true] }),
      path: z.string().meta({ description: 'The URL path', examples: ['a string value'] }),
      timeout: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The call timeout', examples: [123] }),
      url: z.string().meta({ description: 'The URL of the server', examples: ['a string value'] }),
    }),
  )
  .output(ValidationAuthoritySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiClientValidatorsId = os
  .route({
    method: 'DELETE',
    path: '/api/client-validators/{id}',
    tags: ['validation-authorities'],
    summary: 'Delete one validation authorities by id',
    description: 'Delete one validation authorities by id',
    successDescription: 'Successful operation',
  })
  .input(z.object({ id: z.string() }))
  .output(DeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiClientValidatorsId = os
  .route({
    method: 'PATCH',
    path: '/api/client-validators/{id}',
    tags: ['validation-authorities'],
    summary: 'Update one validation authorities by id',
    description: 'Update one validation authorities by id',
    successDescription: 'Successful operation',
  })
  .input(z.object({ id: z.string() }))
  .output(ValidationAuthoritySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDataExporterConfigs = os
  .route({
    method: 'GET',
    path: '/api/data-exporter-configs',
    tags: ['data-exporter-configs'],
    summary: 'Get all data exporter configs',
    description: 'Get all data exporter configs',
    successDescription: 'Successful operation',
  })
  .output(z.array(DataExporterConfigSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiDataExporterConfigs = os
  .route({
    method: 'POST',
    path: '/api/data-exporter-configs',
    tags: ['data-exporter-configs'],
    summary: 'Create a new data exporter config',
    description: 'Create a new data exporter config',
    successDescription: 'Successful operation',
  })
  .input(DataExporterConfigSchema)
  .output(DataExporterConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiDataExporterConfigsBulk = os
  .route({
    method: 'POST',
    path: '/api/data-exporter-configs/_bulk',
    tags: ['data-exporter-configs'],
    summary: 'Create a new data exporter configs',
    description: 'Create a new data exporter configs',
    successDescription: 'Successful operation',
  })
  .output(
    z.array(
      z
        .object({
          created: z
            .boolean()
            .meta({
              description: 'Whether the action was carried out correctly or not',
              examples: [true],
            })
            .exactOptional(),
          id: z
            .boolean()
            .meta({ description: 'Data exporter id', examples: [true] })
            .exactOptional(),
          status: z.literal('201').meta({ description: 'Status' }).exactOptional(),
        })
        .meta({ description: 'The bulk response' }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiDataExporterConfigsBulk = os
  .route({
    method: 'PUT',
    path: '/api/data-exporter-configs/_bulk',
    tags: ['data-exporter-configs'],
    summary: 'Update a data exporter configs',
    description: 'Update a data exporter configs',
    successDescription: 'Successful operation',
  })
  .output(
    z.array(
      z
        .object({
          id: z
            .boolean()
            .meta({ description: 'Data exporter id', examples: [true] })
            .exactOptional(),
          status: z.literal('200').meta({ description: 'Status' }).exactOptional(),
          updated: z
            .boolean()
            .meta({
              description: 'Whether the action was carried out correctly or not',
              examples: [true],
            })
            .exactOptional(),
        })
        .meta({ description: 'The bulk response' }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiDataExporterConfigsBulk = os
  .route({
    method: 'DELETE',
    path: '/api/data-exporter-configs/_bulk',
    tags: ['data-exporter-configs'],
    summary: 'Delete a data exporter config',
    description: 'Delete a data exporter config',
    successDescription: 'Successful operation',
  })
  .output(
    z.array(
      z
        .object({
          deleted: z
            .boolean()
            .meta({
              description: 'Whether the action was carried out correctly or not',
              examples: [true],
            })
            .exactOptional(),
          id: z
            .boolean()
            .meta({ description: 'Data exporter id', examples: [true] })
            .exactOptional(),
          status: z.literal('200').meta({ description: 'Status' }).exactOptional(),
        })
        .meta({ description: 'The bulk response' }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiDataExporterConfigsBulk = os
  .route({
    method: 'PATCH',
    path: '/api/data-exporter-configs/_bulk',
    tags: ['data-exporter-configs'],
    summary: 'Update a data exporter configs with a diff',
    description: 'Update a data exporter configs with a diff',
    successDescription: 'Successful operation',
  })
  .output(
    z.array(
      z
        .object({
          id: z
            .boolean()
            .meta({ description: 'Data exporter id', examples: [true] })
            .exactOptional(),
          status: z.literal('200').meta({ description: 'Status' }).exactOptional(),
          updated: z
            .boolean()
            .meta({
              description: 'Whether the action was carried out correctly or not',
              examples: [true],
            })
            .exactOptional(),
        })
        .meta({ description: 'The bulk response' }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDataExporterConfigsTemplate = os
  .route({
    method: 'GET',
    path: '/api/data-exporter-configs/_template',
    tags: ['data-exporter-configs'],
    summary: 'Get all data exporter configs',
    description: 'Get all data exporter configs',
    successDescription: 'Successful operation',
  })
  .input(z.object({ type: z.string().exactOptional() }))
  .output(DataExporterConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDataExporterConfigsDataExporterConfigId = os
  .route({
    method: 'GET',
    path: '/api/data-exporter-configs/{dataExporterConfigId}',
    tags: ['data-exporter-configs'],
    summary: 'Get a data exporter config',
    description: 'Get a data exporter config',
    successDescription: 'Successful operation',
  })
  .input(z.object({ dataExporterConfigId: z.string() }))
  .output(DataExporterConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiDataExporterConfigsDataExporterConfigId = os
  .route({
    method: 'PUT',
    path: '/api/data-exporter-configs/{dataExporterConfigId}',
    tags: ['data-exporter-configs'],
    summary: 'Update a data exporter config',
    description: 'Update a data exporter config',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      dataExporterConfigId: z.string(),
      bufferSize: z
        .int32()
        .meta({ description: 'buffer size', examples: [123123] })
        .exactOptional(),
      config: z
        .xor([
          ElasticConfigSchema,
          KafkaConfigSchema,
          PulsarDataExporterConfigSchema,
          FileDataExporterConfigSchema,
          MailerGenericExporterConfigSchema,
          MailerConsoleExporterConfigSchema,
          MailerMailgunExporterConfigSchema,
          MailerMailjetExporterConfigSchema,
          MailerSendgridExporterConfigSchema,
          ConsoleDataExporterConfigSchema,
          CustomDataExporterConfigSchema,
        ])
        .meta({ description: 'Data Exporter config' })
        .exactOptional(),
      desc: z
        .string()
        .meta({ description: 'Description', examples: ['a string value'] })
        .exactOptional(),
      enabled: z
        .string()
        .meta({ description: 'Boolean', examples: ['a string value'] })
        .exactOptional(),
      filtering: FilteringSchema.exactOptional(),
      groupDuration: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'duration', examples: [123] })
        .exactOptional(),
      groupSize: z
        .int32()
        .meta({ description: 'Group size', examples: [123123] })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'Id', examples: ['a string value'] })
        .exactOptional(),
      jsonWorkers: z
        .int32()
        .meta({ description: 'nb workers', examples: [123123] })
        .exactOptional(),
      location: LocationSchema.exactOptional(),
      metadata: z
        .record(z.string(), z.string())
        .meta({ description: 'Metadata', examples: [{ key: 'value' }] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Name', examples: ['a string value'] })
        .exactOptional(),
      projection: z
        .record(z.string(), z.string())
        .meta({ description: 'projection', examples: [{ key: 'value' }] })
        .exactOptional(),
      sendWorkers: z
        .int32()
        .meta({ description: 'send workers', examples: [123123] })
        .exactOptional(),
      typ: z
        .enum(['kafka', 'pulsar', 'file', 'mailer', 'elastic', 'console', 'custom'])
        .meta({ description: 'Type of data exporter' })
        .exactOptional(),
    }),
  )
  .output(DataExporterConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiDataExporterConfigsDataExporterConfigId = os
  .route({
    method: 'DELETE',
    path: '/api/data-exporter-configs/{dataExporterConfigId}',
    tags: ['data-exporter-configs'],
    summary: 'Delete a data exporter config',
    description: 'Delete a data exporter config',
    successDescription: 'Successful operation',
  })
  .input(z.object({ dataExporterConfigId: z.string() }))
  .output(DeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiDataExporterConfigsDataExporterConfigId = os
  .route({
    method: 'PATCH',
    path: '/api/data-exporter-configs/{dataExporterConfigId}',
    tags: ['data-exporter-configs'],
    summary: 'Update a data exporter config with a diff',
    description: 'Update a data exporter config with a diff',
    successDescription: 'Successful operation',
  })
  .input(z.object({ dataExporterConfigId: z.string() }))
  .output(DataExporterConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGlobalconfig = os
  .route({
    method: 'GET',
    path: '/api/globalconfig',
    tags: ['configuration'],
    summary: 'Get the full configuration of Otoroshi',
    description: 'Get the full configuration of Otoroshi',
    successDescription: 'Successful operation',
  })
  .output(GlobalConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiGlobalconfig = os
  .route({
    method: 'PUT',
    path: '/api/globalconfig',
    tags: ['configuration'],
    summary: 'Update the global configuration',
    description: 'Update the global configuration',
    successDescription: 'Successful operation',
  })
  .input(GlobalConfigSchema)
  .output(GlobalConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiGlobalconfig = os
  .route({
    method: 'PATCH',
    path: '/api/globalconfig',
    tags: ['configuration'],
    summary: 'Update the global configuration with a diff',
    description: 'Update the global configuration with a diff',
    successDescription: 'Successful operation',
  })
  .input(PatchSchema)
  .output(GlobalConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGroups = os
  .route({
    method: 'GET',
    path: '/api/groups',
    tags: ['groups'],
    summary: 'Get all service groups',
    description: 'Get all service groups',
    successDescription: 'Successful operation',
  })
  .output(z.array(GroupSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiGroups = os
  .route({
    method: 'POST',
    path: '/api/groups',
    tags: ['groups'],
    summary: 'Create a new service group',
    description: 'Create a new service group',
    successDescription: 'Successful operation',
  })
  .input(GroupSchema)
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGroupsGroupIdApikeys = os
  .route({
    method: 'GET',
    path: '/api/groups/{groupId}/apikeys',
    tags: ['apikeys'],
    summary: 'Get all api keys for the group of a service',
    description: 'Get all api keys for the group of a service',
    successDescription: 'Successful operation',
  })
  .input(z.object({ groupId: z.string() }))
  .output(z.array(ApiKeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiGroupsGroupIdApikeys = os
  .route({
    method: 'POST',
    path: '/api/groups/{groupId}/apikeys',
    tags: ['apikeys'],
    summary: 'Create a new api key for a group',
    description: 'Create a new api key for a group',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      groupId: z.string(),
      authorizedEntities: z
        .array(z.string().meta({ examples: ['a string value'] }))
        .meta({
          description:
            'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
          examples: [['a string value']],
        }),
      clientId: z
        .string()
        .meta({
          description:
            'The unique id of the Api Key. Usually 16 random alpha numerical characters, but can be anything',
          examples: ['a string value'],
        }),
      clientName: z
        .string()
        .meta({
          description: 'The name of the api key, for humans ;-)',
          examples: ['a string value'],
        }),
      clientSecret: z
        .string()
        .meta({
          description:
            'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
          examples: ['a string value'],
        }),
      dailyQuota: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Authorized number of calls per day', examples: [123] })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({
          description:
            "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
          examples: [true],
        }),
      metadata: z
        .record(z.string(), z.string())
        .meta({ description: 'Bunch of metadata for the key', examples: [{ key: 'value' }] })
        .exactOptional(),
      monthlyQuota: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Authorized number of calls per month', examples: [123] })
        .exactOptional(),
      throttlingQuota: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'Authorized number of calls per second, measured on 10 seconds',
          examples: [123],
        })
        .exactOptional(),
    }),
  )
  .output(ApiKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGroupsGroupIdApikeysClientId = os
  .route({
    method: 'GET',
    path: '/api/groups/{groupId}/apikeys/{clientId}',
    tags: ['apikeys'],
    summary: 'Get an api key',
    description: 'Get an api key for a specified service group',
    successDescription: 'Successful operation',
  })
  .input(z.object({ groupId: z.string(), clientId: z.string() }))
  .output(ApiKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiGroupsGroupIdApikeysClientId = os
  .route({
    method: 'PUT',
    path: '/api/groups/{groupId}/apikeys/{clientId}',
    tags: ['apikeys'],
    summary: 'Update an api key',
    description: 'Update an api key for a specified service group',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      groupId: z.string(),
      clientId: z.string(),
      authorizedEntities: z
        .array(z.string().meta({ examples: ['a string value'] }))
        .meta({
          description:
            'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
          examples: [['a string value']],
        }),
      clientName: z
        .string()
        .meta({
          description: 'The name of the api key, for humans ;-)',
          examples: ['a string value'],
        }),
      clientSecret: z
        .string()
        .meta({
          description:
            'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
          examples: ['a string value'],
        }),
      dailyQuota: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Authorized number of calls per day', examples: [123] })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({
          description:
            "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
          examples: [true],
        }),
      metadata: z
        .record(z.string(), z.string())
        .meta({ description: 'Bunch of metadata for the key', examples: [{ key: 'value' }] })
        .exactOptional(),
      monthlyQuota: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Authorized number of calls per month', examples: [123] })
        .exactOptional(),
      throttlingQuota: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'Authorized number of calls per second, measured on 10 seconds',
          examples: [123],
        })
        .exactOptional(),
    }),
  )
  .output(ApiKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiGroupsGroupIdApikeysClientId = os
  .route({
    method: 'DELETE',
    path: '/api/groups/{groupId}/apikeys/{clientId}',
    tags: ['apikeys'],
    summary: 'Delete an api key',
    description: 'Delete an api key for a specified service group',
    successDescription: 'Successful operation',
  })
  .input(z.object({ groupId: z.string(), clientId: z.string() }))
  .output(DeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiGroupsGroupIdApikeysClientId = os
  .route({
    method: 'PATCH',
    path: '/api/groups/{groupId}/apikeys/{clientId}',
    tags: ['apikeys'],
    summary: 'Update an api key with a diff',
    description: 'Update an api key for a specified service descriptor with a diff',
    successDescription: 'Successful operation',
  })
  .input(z.object({ groupId: z.string(), clientId: z.string() }))
  .output(ApiKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGroupsGroupIdApikeysClientIdQuotas = os
  .route({
    method: 'GET',
    path: '/api/groups/{groupId}/apikeys/{clientId}/quotas',
    tags: ['apikeys'],
    summary: 'Get the quota state of an api key',
    description: 'Get the quota state of an api key',
    successDescription: 'Successful operation',
  })
  .input(z.object({ groupId: z.string(), clientId: z.string() }))
  .output(QuotasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiGroupsGroupIdApikeysClientIdQuotas = os
  .route({
    method: 'DELETE',
    path: '/api/groups/{groupId}/apikeys/{clientId}/quotas',
    tags: ['apikeys'],
    summary: 'Reset the quota state of an api key',
    description: 'Reset the quota state of an api key',
    successDescription: 'Successful operation',
  })
  .input(z.object({ groupId: z.string(), clientId: z.string() }))
  .output(QuotasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGroupsServiceGroupId = os
  .route({
    method: 'GET',
    path: '/api/groups/{serviceGroupId}',
    tags: ['groups'],
    summary: 'Get a service group',
    description: 'Get a service group',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serviceGroupId: z.string() }))
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiGroupsServiceGroupId = os
  .route({
    method: 'PUT',
    path: '/api/groups/{serviceGroupId}',
    tags: ['groups'],
    summary: 'Update a service group',
    description: 'Update a service group',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serviceGroupId: z.string(),
      description: z
        .string()
        .meta({ description: 'The descriptoin of the group', examples: ['a string value'] })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description:
            'The unique id of the group. Usually 64 random alpha numerical characters, but can be anything',
          examples: ['a string value'],
        }),
      name: z.string().meta({ description: 'The name of the group', examples: ['a string value'] }),
    }),
  )
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiGroupsServiceGroupId = os
  .route({
    method: 'DELETE',
    path: '/api/groups/{serviceGroupId}',
    tags: ['groups'],
    summary: 'Delete a service group',
    description: 'Delete a service group',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serviceGroupId: z.string() }))
  .output(DeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiGroupsServiceGroupId = os
  .route({
    method: 'PATCH',
    path: '/api/groups/{serviceGroupId}',
    tags: ['groups'],
    summary: 'Update a service group with a diff',
    description: 'Update a service group with a diff',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serviceGroupId: z.string() }))
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGroupsServiceGroupIdServices = os
  .route({
    method: 'GET',
    path: '/api/groups/{serviceGroupId}/services',
    tags: ['services'],
    summary: 'Get all services descriptor for a group',
    description: 'Get all services descriptor for a group',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serviceGroupId: z.string() }))
  .output(z.array(ApiKeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiImport = os
  .route({
    method: 'POST',
    path: '/api/import',
    tags: ['import'],
    summary: 'Import the full state of Otoroshi as a file',
    description: 'Import the full state of Otoroshi as a file',
    successDescription: 'Successful operation',
  })
  .input(ImportExportSchema)
  .output(DoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLive = os
  .route({
    method: 'GET',
    path: '/api/live',
    tags: ['stats'],
    summary: 'Get global otoroshi stats',
    description: 'Get global otoroshi stats',
    successDescription: 'Successful operation',
  })
  .output(StatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLiveId = os
  .route({
    method: 'GET',
    path: '/api/live/{id}',
    tags: ['stats'],
    summary: 'Get live feed of otoroshi stats',
    description: 'Get live feed of global otoroshi stats (global) or for a service {id}',
    successDescription: 'Successful operation',
  })
  .input(z.object({ id: z.string() }))
  .output(StatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOtoroshiJson = os
  .route({
    method: 'GET',
    path: '/api/otoroshi.json',
    tags: ['import'],
    summary: 'Export the full state of Otoroshi',
    description: 'Export the full state of Otoroshi',
    successDescription: 'Successful operation',
  })
  .output(ImportExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOtoroshiJson = os
  .route({
    method: 'POST',
    path: '/api/otoroshi.json',
    tags: ['import'],
    summary: 'Import the full state of Otoroshi',
    description: 'Import the full state of Otoroshi',
    successDescription: 'Successful operation',
  })
  .input(ImportExportSchema)
  .output(DoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiScripts = os
  .route({
    method: 'GET',
    path: '/api/scripts',
    tags: ['scripts'],
    summary: 'Get all scripts',
    description: 'Get all scripts',
    successDescription: 'Successful operation',
  })
  .output(z.array(ScriptSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiScripts = os
  .route({
    method: 'POST',
    path: '/api/scripts',
    tags: ['scripts'],
    summary: 'Create a new script',
    description: 'Create a new script',
    successDescription: 'Successful operation',
  })
  .input(ScriptSchema)
  .output(ScriptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiScriptsCompile = os
  .route({
    method: 'POST',
    path: '/api/scripts/_compile',
    tags: ['scripts'],
    summary: 'Compile a script',
    description: 'Compile a script',
    successDescription: 'Successful operation',
  })
  .input(ScriptSchema)
  .output(ScriptCompilationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiScriptsScriptId = os
  .route({
    method: 'GET',
    path: '/api/scripts/{scriptId}',
    tags: ['scripts'],
    summary: 'Get a script',
    description: 'Get a script',
    successDescription: 'Successful operation',
  })
  .input(z.object({ scriptId: z.string() }))
  .output(ScriptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiScriptsScriptId = os
  .route({
    method: 'PUT',
    path: '/api/scripts/{scriptId}',
    tags: ['scripts'],
    summary: 'Update a script',
    description: 'Update a script',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      scriptId: z.string(),
      code: z
        .record(z.string(), z.string())
        .meta({ description: 'The code of the script', examples: [{ key: 'value' }] }),
      desc: z
        .record(z.string(), z.string())
        .meta({ description: 'The description of the script', examples: [{ key: 'value' }] }),
      id: z.string().meta({ description: 'The id of the script', examples: ['a string value'] }),
      name: z
        .string()
        .meta({ description: 'The name of the script', examples: ['a string value'] }),
    }),
  )
  .output(ScriptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiScriptsScriptId = os
  .route({
    method: 'DELETE',
    path: '/api/scripts/{scriptId}',
    tags: ['scripts'],
    summary: 'Delete a script',
    description: 'Delete a script',
    successDescription: 'Successful operation',
  })
  .input(z.object({ scriptId: z.string() }))
  .output(DeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiScriptsScriptId = os
  .route({
    method: 'PATCH',
    path: '/api/scripts/{scriptId}',
    tags: ['scripts'],
    summary: 'Update a script with a diff',
    description: 'Update a script with a diff',
    successDescription: 'Successful operation',
  })
  .input(z.object({ scriptId: z.string() }))
  .output(ScriptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServices = os
  .route({
    method: 'GET',
    path: '/api/services',
    tags: ['services'],
    summary: 'Get all services',
    description: 'Get all services',
    successDescription: 'Successful operation',
  })
  .output(z.array(ServiceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiServices = os
  .route({
    method: 'POST',
    path: '/api/services',
    tags: ['services'],
    summary: 'Create a new service descriptor',
    description: 'Create a new service descriptor',
    successDescription: 'Successful operation',
  })
  .input(ServiceSchema)
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServicesServiceId = os
  .route({
    method: 'GET',
    path: '/api/services/{serviceId}',
    tags: ['services'],
    summary: 'Get a service descriptor',
    description: 'Get a service descriptor',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serviceId: z.string() }))
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiServicesServiceId = os
  .route({
    method: 'PUT',
    path: '/api/services/{serviceId}',
    tags: ['services'],
    summary: 'Update a service descriptor',
    description: 'Update a service descriptor',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serviceId: z.string(),
      Canary: CanarySchema.exactOptional(),
      additionalHeaders: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Specify headers that will be added to each client request. Useful to add authentication',
          examples: [{ key: 'value' }],
        })
        .exactOptional(),
      api: ExposedApiSchema.exactOptional(),
      authConfigRef: z
        .string()
        .meta({
          description: 'A reference to a global auth module config',
          examples: ['a string value'],
        })
        .exactOptional(),
      buildMode: z
        .boolean()
        .meta({
          description: 'Display a construction page when a user try to use the service',
          examples: [true],
        }),
      chaosConfig: ChaosConfigSchema.exactOptional(),
      clientConfig: ClientConfigSchema.exactOptional(),
      clientValidatorRef: z
        .string()
        .meta({ description: 'A reference to validation authority', examples: ['a string value'] })
        .exactOptional(),
      cors: CorsSettingsSchema.exactOptional(),
      domain: z
        .string()
        .meta({
          description: 'The domain on which the service is available.',
          examples: ['a string value'],
        }),
      enabled: z
        .boolean()
        .meta({
          description:
            'Activate or deactivate your service. Once disabled, users will get an error page saying the service does not exist',
          examples: [true],
        }),
      enforceSecureCommunication: z
        .boolean()
        .meta({
          description:
            'When enabled, Otoroshi will try to exchange headers with downstream service to ensure no one else can use the service from outside',
          examples: [true],
        }),
      env: z
        .string()
        .meta({
          description:
            "The line on which the service is available. Based on that value, the name of the line will be appended to the subdomain. For line prod, nothing will be appended. For example, if the subdomain is 'foo' and line is 'preprod', then the exposed service will be available at 'foo.preprod.mydomain'",
          examples: ['a string value'],
        }),
      forceHttps: z
        .boolean()
        .meta({
          description: 'Will force redirection to https:// if not present',
          examples: [true],
        }),
      groups: z
        .array(z.string().meta({ examples: ['a string value'] }))
        .meta({
          description:
            'Each service descriptor is attached to groups. A group can have one or more services. Each API key is linked to a group and allow access to every service in the group',
          examples: [['a string value']],
        }),
      gzip: GzipSchema.exactOptional(),
      headersVerification: z
        .record(z.string(), z.string())
        .meta({
          description: 'Specify headers that will be verified after routing.',
          examples: [{ key: 'value' }],
        })
        .exactOptional(),
      healthCheck: HealthCheckSchema.exactOptional(),
      id: z
        .uuid()
        .meta({
          description: 'A unique random string to identify your service',
          examples: ['110e8400-e29b-11d4-a716-446655440000'],
        }),
      ipFiltering: IpFilteringSchema.exactOptional(),
      jwtVerifier: z.xor([LocalJwtVerifierSchema, RefJwtVerifierSchema]).exactOptional(),
      localHost: z
        .string()
        .meta({
          description: 'The host used localy, mainly localhost:xxxx',
          examples: ['a string value'],
        })
        .exactOptional(),
      localScheme: z
        .string()
        .meta({ description: 'The scheme used localy, mainly http', examples: ['a string value'] })
        .exactOptional(),
      maintenanceMode: z
        .boolean()
        .meta({
          description: 'Display a maintainance page when a user try to use the service',
          examples: [true],
        }),
      matchingHeaders: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Specify headers that MUST be present on client request to route it. Useful to implement versioning',
          examples: [{ key: 'value' }],
        })
        .exactOptional(),
      matchingRoot: z
        .string()
        .meta({
          description: 'The root path on which the service is available',
          examples: ['a string value'],
        })
        .exactOptional(),
      metadata: z
        .record(z.string(), z.string())
        .meta({ description: 'Just a bunch of random properties', examples: [{ key: 'value' }] })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description: 'The name of your service. Only for debug and human readability purposes',
          examples: ['a string value'],
        }),
      overrideHost: z
        .boolean()
        .meta({
          description: 'Host header will be overriden with Host of the target',
          examples: [true],
        })
        .exactOptional(),
      privateApp: z
        .boolean()
        .meta({
          description:
            'When enabled, user will be allowed to use the service (UI) only if they are registered users of the private apps domain',
          examples: [true],
        }),
      privatePatterns: z
        .array(z.string().meta({ examples: ['a string value'] }))
        .meta({
          description:
            'If you define a public pattern that is a little bit too much, you can make some of public URL private again',
        })
        .exactOptional(),
      publicPatterns: z
        .array(z.string().meta({ examples: ['a string value'] }))
        .meta({
          description:
            "By default, every services are private only and you'll need an API key to access it. However, if you want to expose a public UI, you can define one or more public patterns (regex) to allow access to anybody. For example if you want to allow anybody on any URL, just use '/.*'",
        })
        .exactOptional(),
      redirectToLocal: z
        .boolean()
        .meta({
          description:
            'If you work locally with Otoroshi, you may want to use that feature to redirect one particuliar service to a local host. For example, you can relocate https://foo.preprod.bar.com to http://localhost:8080 to make some tests',
          examples: [true],
        })
        .exactOptional(),
      redirection: RedirectionSettingsSchema.exactOptional(),
      root: z
        .string()
        .meta({
          description:
            "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
          examples: ['a string value'],
        }),
      secComExcludedPatterns: z
        .array(z.string().meta({ examples: ['a string value'] }))
        .meta({ description: 'URI patterns excluded from secured communications' })
        .exactOptional(),
      secComSettings: z
        .xor([
          HSAlgoSettingsSchema,
          RSAlgoSettingsSchema,
          ESAlgoSettingsSchema,
          JWKSAlgoSettingsSchema,
        ])
        .exactOptional(),
      sendOtoroshiHeadersBack: z
        .boolean()
        .meta({
          description:
            'When enabled, Otoroshi will send headers to consumer like request id, client latency, overhead, etc ...',
          examples: [true],
        })
        .exactOptional(),
      statsdConfig: StatsdConfigSchema.exactOptional(),
      subdomain: z
        .string()
        .meta({
          description: 'The subdomain on which the service is available',
          examples: ['a string value'],
        }),
      targets: z
        .array(TargetSchema)
        .meta({
          description:
            'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
        }),
      transformerRef: z
        .string()
        .meta({ description: 'A reference to a request transformer', examples: ['a string value'] })
        .exactOptional(),
      userFacing: z
        .boolean()
        .meta({
          description:
            'The fact that this service will be seen by users and cannot be impacted by the Snow Monkey',
          examples: [true],
        })
        .exactOptional(),
      xForwardedHeaders: z
        .boolean()
        .meta({ description: 'Send X-Forwarded-* headers', examples: [true] })
        .exactOptional(),
    }),
  )
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiServicesServiceId = os
  .route({
    method: 'DELETE',
    path: '/api/services/{serviceId}',
    tags: ['services'],
    summary: 'Delete a service descriptor',
    description: 'Delete a service descriptor',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serviceId: z.string() }))
  .output(DeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiServicesServiceId = os
  .route({
    method: 'PATCH',
    path: '/api/services/{serviceId}',
    tags: ['services'],
    summary: 'Update a service descriptor with a diff',
    description: 'Update a service descriptor with a diff',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serviceId: z.string() }))
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServicesServiceIdApikeys = os
  .route({
    method: 'GET',
    path: '/api/services/{serviceId}/apikeys',
    tags: ['apikeys'],
    summary: 'Get all api keys for the group of a service',
    description: 'Get all api keys for the group of a service',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serviceId: z.string() }))
  .output(z.array(ApiKeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiServicesServiceIdApikeys = os
  .route({
    method: 'POST',
    path: '/api/services/{serviceId}/apikeys',
    tags: ['apikeys'],
    summary: 'Create a new api key for a service',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serviceId: z.string(),
      authorizedEntities: z
        .array(z.string().meta({ examples: ['a string value'] }))
        .meta({
          description:
            'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
          examples: [['a string value']],
        }),
      clientId: z
        .string()
        .meta({
          description:
            'The unique id of the Api Key. Usually 16 random alpha numerical characters, but can be anything',
          examples: ['a string value'],
        }),
      clientName: z
        .string()
        .meta({
          description: 'The name of the api key, for humans ;-)',
          examples: ['a string value'],
        }),
      clientSecret: z
        .string()
        .meta({
          description:
            'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
          examples: ['a string value'],
        }),
      dailyQuota: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Authorized number of calls per day', examples: [123] })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({
          description:
            "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
          examples: [true],
        }),
      metadata: z
        .record(z.string(), z.string())
        .meta({ description: 'Bunch of metadata for the key', examples: [{ key: 'value' }] })
        .exactOptional(),
      monthlyQuota: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Authorized number of calls per month', examples: [123] })
        .exactOptional(),
      throttlingQuota: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'Authorized number of calls per second, measured on 10 seconds',
          examples: [123],
        })
        .exactOptional(),
    }),
  )
  .output(ApiKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServicesServiceIdApikeysClientId = os
  .route({
    method: 'GET',
    path: '/api/services/{serviceId}/apikeys/{clientId}',
    tags: ['apikeys'],
    summary: 'Get an api key',
    description: 'Get an api key for a specified service descriptor',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serviceId: z.string(), clientId: z.string() }))
  .output(ApiKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiServicesServiceIdApikeysClientId = os
  .route({
    method: 'PUT',
    path: '/api/services/{serviceId}/apikeys/{clientId}',
    tags: ['apikeys'],
    summary: 'Update an api key',
    description: 'Update an api key for a specified service descriptor',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serviceId: z.string(),
      clientId: z.string(),
      authorizedEntities: z
        .array(z.string().meta({ examples: ['a string value'] }))
        .meta({
          description:
            'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
          examples: [['a string value']],
        }),
      clientName: z
        .string()
        .meta({
          description: 'The name of the api key, for humans ;-)',
          examples: ['a string value'],
        }),
      clientSecret: z
        .string()
        .meta({
          description:
            'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
          examples: ['a string value'],
        }),
      dailyQuota: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Authorized number of calls per day', examples: [123] })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({
          description:
            "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
          examples: [true],
        }),
      metadata: z
        .record(z.string(), z.string())
        .meta({ description: 'Bunch of metadata for the key', examples: [{ key: 'value' }] })
        .exactOptional(),
      monthlyQuota: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Authorized number of calls per month', examples: [123] })
        .exactOptional(),
      throttlingQuota: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'Authorized number of calls per second, measured on 10 seconds',
          examples: [123],
        })
        .exactOptional(),
    }),
  )
  .output(ApiKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiServicesServiceIdApikeysClientId = os
  .route({
    method: 'DELETE',
    path: '/api/services/{serviceId}/apikeys/{clientId}',
    tags: ['apikeys'],
    summary: 'Delete an api key',
    description: 'Delete an api key for a specified service descriptor',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serviceId: z.string(), clientId: z.string() }))
  .output(DeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiServicesServiceIdApikeysClientId = os
  .route({
    method: 'PATCH',
    path: '/api/services/{serviceId}/apikeys/{clientId}',
    tags: ['apikeys'],
    summary: 'Update an api key with a diff',
    description: 'Update an api key for a specified service descriptor with a diff',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serviceId: z.string(), clientId: z.string() }))
  .output(ApiKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServicesServiceIdApikeysClientIdGroup = os
  .route({
    method: 'GET',
    path: '/api/services/{serviceId}/apikeys/{clientId}/group',
    tags: ['apikeys'],
    summary: 'Get the group of an api key',
    description: 'Get the group of an api key',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serviceId: z.string(), clientId: z.string() }))
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServicesServiceIdApikeysClientIdQuotas = os
  .route({
    method: 'GET',
    path: '/api/services/{serviceId}/apikeys/{clientId}/quotas',
    tags: ['apikeys'],
    summary: 'Get the quota state of an api key',
    description: 'Get the quota state of an api key',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serviceId: z.string(), clientId: z.string() }))
  .output(QuotasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiServicesServiceIdApikeysClientIdQuotas = os
  .route({
    method: 'DELETE',
    path: '/api/services/{serviceId}/apikeys/{clientId}/quotas',
    tags: ['apikeys'],
    summary: 'Reset the quota state of an api key',
    description: 'Reset the quota state of an api key',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serviceId: z.string(), clientId: z.string() }))
  .output(QuotasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServicesServiceIdTargets = os
  .route({
    method: 'GET',
    path: '/api/services/{serviceId}/targets',
    tags: ['services'],
    summary: 'Get a service descriptor targets',
    description: 'Get a service descriptor targets',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serviceId: z.string() }))
  .output(z.array(TargetSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiServicesServiceIdTargets = os
  .route({
    method: 'POST',
    path: '/api/services/{serviceId}/targets',
    tags: ['services'],
    summary: 'Add a target to a service descriptor',
    description: 'Add a target to a service descriptor',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serviceId: z.string(),
      host: z
        .hostname()
        .meta({
          description:
            'The host on which the HTTP call will be forwarded. Can be a domain name, or an IP address. Can also have a port',
          examples: ['www.google.com'],
        }),
      scheme: z
        .string()
        .meta({
          description: 'The protocol used for communication. Can be http or https',
          examples: ['a string value'],
        }),
    }),
  )
  .output(z.array(TargetSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiServicesServiceIdTargets = os
  .route({
    method: 'DELETE',
    path: '/api/services/{serviceId}/targets',
    tags: ['services'],
    summary: 'Delete a service descriptor target',
    description: 'Delete a service descriptor target',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serviceId: z.string() }))
  .output(z.array(TargetSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiServicesServiceIdTargets = os
  .route({
    method: 'PATCH',
    path: '/api/services/{serviceId}/targets',
    tags: ['services'],
    summary: 'Update a service descriptor targets',
    description: 'Update a service descriptor targets',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serviceId: z.string() }))
  .output(z.array(TargetSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServicesServiceIdTemplate = os
  .route({
    method: 'GET',
    path: '/api/services/{serviceId}/template',
    tags: ['services'],
    summary: 'Get a service descriptor error template',
    description: 'Get a service descriptor error template',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serviceId: z.string() }))
  .output(ErrorTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiServicesServiceIdTemplate = os
  .route({
    method: 'POST',
    path: '/api/services/{serviceId}/template',
    tags: ['services'],
    summary: 'Create a service descriptor error template',
    description: 'Update a service descriptor targets',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serviceId: z.string(),
      messages: z
        .record(z.string(), z.string())
        .meta({ description: 'Map for custom messages', examples: [{ key: 'value' }] }),
      template40x: z
        .string()
        .meta({ description: 'The html template for 40x errors', examples: ['a string value'] }),
      template50x: z
        .string()
        .meta({ description: 'The html template for 50x errors', examples: ['a string value'] }),
      templateBuild: z
        .string()
        .meta({ description: 'The html template for build page', examples: ['a string value'] }),
      templateMaintenance: z
        .string()
        .meta({
          description: 'The html template for maintenance page',
          examples: ['a string value'],
        }),
    }),
  )
  .output(ErrorTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiServicesServiceIdTemplate = os
  .route({
    method: 'PUT',
    path: '/api/services/{serviceId}/template',
    tags: ['services'],
    summary: 'Update an error template to a service descriptor',
    description: 'Update an error template to a service descriptor',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serviceId: z.string(),
      messages: z
        .record(z.string(), z.string())
        .meta({ description: 'Map for custom messages', examples: [{ key: 'value' }] }),
      template40x: z
        .string()
        .meta({ description: 'The html template for 40x errors', examples: ['a string value'] }),
      template50x: z
        .string()
        .meta({ description: 'The html template for 50x errors', examples: ['a string value'] }),
      templateBuild: z
        .string()
        .meta({ description: 'The html template for build page', examples: ['a string value'] }),
      templateMaintenance: z
        .string()
        .meta({
          description: 'The html template for maintenance page',
          examples: ['a string value'],
        }),
    }),
  )
  .output(ErrorTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiServicesServiceIdTemplate = os
  .route({
    method: 'DELETE',
    path: '/api/services/{serviceId}/template',
    tags: ['services'],
    summary: 'Delete a service descriptor error template',
    description: 'Delete a service descriptor error template',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serviceId: z.string() }))
  .output(DeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSnowmonkeyStart = os
  .route({
    method: 'POST',
    path: '/api/snowmonkey/_start',
    tags: ['snowmonkey'],
    summary: 'Start the Snow Monkey',
    description: 'Start the Snow Monkey',
    successDescription: 'Successful operation',
  })
  .output(DoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSnowmonkeyStop = os
  .route({
    method: 'POST',
    path: '/api/snowmonkey/_stop',
    tags: ['snowmonkey'],
    summary: 'Stop the Snow Monkey',
    description: 'Stop the Snow Monkey',
    successDescription: 'Successful operation',
  })
  .output(DoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSnowmonkeyConfig = os
  .route({
    method: 'GET',
    path: '/api/snowmonkey/config',
    tags: ['snowmonkey'],
    summary: 'Get current Snow Monkey config',
    description: 'Get current Snow Monkey config',
    successDescription: 'Successful operation',
  })
  .output(SnowMonkeyConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiSnowmonkeyConfig = os
  .route({
    method: 'PUT',
    path: '/api/snowmonkey/config',
    tags: ['snowmonkey'],
    summary: 'Update current Snow Monkey config',
    description: 'Update current Snow Monkey config',
    successDescription: 'Successful operation',
  })
  .input(GroupSchema)
  .output(SnowMonkeyConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiSnowmonkeyConfig = os
  .route({
    method: 'PATCH',
    path: '/api/snowmonkey/config',
    tags: ['snowmonkey'],
    summary: 'Update current Snow Monkey config',
    description: 'Update current Snow Monkey config',
    successDescription: 'Successful operation',
  })
  .input(GroupSchema)
  .output(SnowMonkeyConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSnowmonkeyOutages = os
  .route({
    method: 'GET',
    path: '/api/snowmonkey/outages',
    tags: ['snowmonkey'],
    summary: 'Get all current Snow Monkey ourages',
    description: 'Get all current Snow Monkey ourages',
    successDescription: 'Successful operation',
  })
  .output(z.array(OutageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSnowmonkeyOutages = os
  .route({
    method: 'DELETE',
    path: '/api/snowmonkey/outages',
    tags: ['snowmonkey'],
    summary: 'Reset Snow Monkey Outages for the day',
    description: 'Reset Snow Monkey Outages for the day',
    successDescription: 'Successful operation',
  })
  .output(DoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiVerifiers = os
  .route({
    method: 'GET',
    path: '/api/verifiers',
    tags: ['jwt-verifiers'],
    summary: 'Get all global JWT verifiers',
    description: 'Get all global JWT verifiers',
    successDescription: 'Successful operation',
  })
  .output(z.array(GlobalJwtVerifierSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiVerifiers = os
  .route({
    method: 'POST',
    path: '/api/verifiers',
    tags: ['jwt-verifiers'],
    summary: 'Create one global JWT verifiers',
    description: 'Create one global JWT verifiers',
    successDescription: 'Successful operation',
  })
  .input(GlobalJwtVerifierSchema)
  .output(GlobalJwtVerifierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiVerifiersVerifierId = os
  .route({
    method: 'GET',
    path: '/api/verifiers/{verifierId}',
    tags: ['jwt-verifiers'],
    summary: 'Get one global JWT verifiers',
    description: 'Get one global JWT verifiers',
    successDescription: 'Successful operation',
  })
  .input(z.object({ verifierId: z.string() }))
  .output(GlobalJwtVerifierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiVerifiersVerifierId = os
  .route({
    method: 'PUT',
    path: '/api/verifiers/{verifierId}',
    tags: ['jwt-verifiers'],
    summary: 'Update one global JWT verifiers',
    description: 'Update one global JWT verifiers',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      verifierId: z.string(),
      algoSettings: z.xor([
        HSAlgoSettingsSchema,
        RSAlgoSettingsSchema,
        ESAlgoSettingsSchema,
        JWKSAlgoSettingsSchema,
      ]),
      desc: z.string().meta({ description: 'Verifier description', examples: ['a string value'] }),
      enabled: z.boolean().meta({ description: 'Is it enabled', examples: [true] }),
      id: z.string().meta({ description: 'Verifier id', examples: ['a string value'] }),
      name: z.string().meta({ description: 'Verifier name', examples: ['a string value'] }),
      source: z.xor([InQueryParamSchema, InHeaderSchema, InCookieSchema]),
      strategy: z.xor([PassThroughSchema, SignSchema, TransformSchema]),
      strict: z.boolean().meta({ description: 'Does it fail if JWT not found', examples: [true] }),
    }),
  )
  .output(GlobalJwtVerifierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiVerifiersVerifierId = os
  .route({
    method: 'DELETE',
    path: '/api/verifiers/{verifierId}',
    tags: ['jwt-verifiers'],
    summary: 'Delete one global JWT verifiers',
    description: 'Delete one global JWT verifiers',
    successDescription: 'Successful operation',
  })
  .input(z.object({ verifierId: z.string() }))
  .output(DeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiVerifiersVerifierId = os
  .route({
    method: 'PATCH',
    path: '/api/verifiers/{verifierId}',
    tags: ['jwt-verifiers'],
    summary: 'Update one global JWT verifiers',
    description: 'Update one global JWT verifiers',
    successDescription: 'Successful operation',
  })
  .input(z.object({ verifierId: z.string() }))
  .output(GlobalJwtVerifierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
