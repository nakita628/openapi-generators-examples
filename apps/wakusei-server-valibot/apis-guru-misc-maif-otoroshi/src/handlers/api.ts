import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(ApiKeySchema))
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
    v.array(
      v.union([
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
    v.union([
      LdapAuthModuleConfigSchema,
      InMemoryAuthModuleConfigSchema,
      GenericOauth2ModuleConfigSchema,
    ]),
  )
  .output(
    v.union([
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
  .input(v.object({ id: v.string() }))
  .output(
    v.union([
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
  .input(v.object({ id: v.string() }))
  .output(
    v.union([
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .output(
    v.union([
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
  .output(v.array(CertificateSchema))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      autoRenew: v.pipe(
        v.string(),
        v.description('Allow Otoroshi to renew the certificate (if self signed)'),
        v.metadata({ examples: ['a string value'] }),
      ),
      ca: v.pipe(
        v.string(),
        v.description('Certificate is a CA (read only)'),
        v.metadata({ examples: ['a string value'] }),
      ),
      caRef: v.pipe(
        v.string(),
        v.description('Reference for a CA certificate in otoroshi'),
        v.metadata({ examples: ['a string value'] }),
      ),
      chain: v.pipe(
        v.string(),
        v.description('Certificate chain of trust in PEM format'),
        v.metadata({ examples: ['a string value'] }),
      ),
      domain: v.pipe(
        v.string(),
        v.description('Domain of the certificate (read only)'),
        v.metadata({ examples: ['a string value'] }),
      ),
      from: v.pipe(
        v.string(),
        v.description('Start date of validity'),
        v.metadata({ examples: ['a string value'] }),
      ),
      privateKey: v.pipe(
        v.string(),
        v.description('PKCS8 private key in PEM format'),
        v.metadata({ examples: ['a string value'] }),
      ),
      selfSigned: v.pipe(
        v.string(),
        v.description('Certificate is self signed  read only)'),
        v.metadata({ examples: ['a string value'] }),
      ),
      subject: v.pipe(
        v.string(),
        v.description('Subject of the certificate (read only)'),
        v.metadata({ examples: ['a string value'] }),
      ),
      to: v.pipe(
        v.string(),
        v.description('End date of validity'),
        v.metadata({ examples: ['a string value'] }),
      ),
      valid: v.pipe(
        v.string(),
        v.description('Certificate is valid (read only)'),
        v.metadata({ examples: ['a string value'] }),
      ),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
  .output(v.array(ValidationAuthoritySchema))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      alwaysValid: v.pipe(
        v.boolean(),
        v.description('Bypass http calls, every certificates are valids'),
        v.metadata({ examples: [true] }),
      ),
      badTtl: v.pipe(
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
        v.description('The TTL for invalid access response caching'),
        v.metadata({ examples: [123] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the settings'),
        v.metadata({ examples: ['a string value'] }),
      ),
      goodTtl: v.pipe(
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
        v.description('The TTL for valid access response caching'),
        v.metadata({ examples: [123] }),
      ),
      headers: v.pipe(
        v.record(v.string(), v.string()),
        v.description('HTTP call headers'),
        v.metadata({ examples: [{ key: 'value' }] }),
      ),
      host: v.pipe(
        v.string(),
        v.description('The host of the server'),
        v.metadata({ examples: ['a string value'] }),
      ),
      method: v.pipe(
        v.string(),
        v.description('The HTTP method'),
        v.metadata({ examples: ['a string value'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the settings'),
        v.metadata({ examples: ['a string value'] }),
      ),
      noCache: v.pipe(
        v.boolean(),
        v.description('Avoid caching responses'),
        v.metadata({ examples: [true] }),
      ),
      path: v.pipe(
        v.string(),
        v.description('The URL path'),
        v.metadata({ examples: ['a string value'] }),
      ),
      timeout: v.pipe(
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
        v.description('The call timeout'),
        v.metadata({ examples: [123] }),
      ),
      url: v.pipe(
        v.string(),
        v.description('The URL of the server'),
        v.metadata({ examples: ['a string value'] }),
      ),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
  .output(v.array(DataExporterConfigSchema))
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
    v.array(
      v.pipe(
        v.partial(
          v.object({
            created: v.pipe(
              v.boolean(),
              v.description('Whether the action was carried out correctly or not'),
              v.metadata({ examples: [true] }),
            ),
            id: v.pipe(
              v.boolean(),
              v.description('Data exporter id'),
              v.metadata({ examples: [true] }),
            ),
            status: v.pipe(v.literal('201'), v.description('Status')),
          }),
        ),
        v.description('The bulk response'),
      ),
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
    v.array(
      v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.boolean(),
              v.description('Data exporter id'),
              v.metadata({ examples: [true] }),
            ),
            status: v.pipe(v.literal('200'), v.description('Status')),
            updated: v.pipe(
              v.boolean(),
              v.description('Whether the action was carried out correctly or not'),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
        v.description('The bulk response'),
      ),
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
    v.array(
      v.pipe(
        v.partial(
          v.object({
            deleted: v.pipe(
              v.boolean(),
              v.description('Whether the action was carried out correctly or not'),
              v.metadata({ examples: [true] }),
            ),
            id: v.pipe(
              v.boolean(),
              v.description('Data exporter id'),
              v.metadata({ examples: [true] }),
            ),
            status: v.pipe(v.literal('200'), v.description('Status')),
          }),
        ),
        v.description('The bulk response'),
      ),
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
    v.array(
      v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.boolean(),
              v.description('Data exporter id'),
              v.metadata({ examples: [true] }),
            ),
            status: v.pipe(v.literal('200'), v.description('Status')),
            updated: v.pipe(
              v.boolean(),
              v.description('Whether the action was carried out correctly or not'),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
        v.description('The bulk response'),
      ),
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
  .input(v.object({ type: v.optional(v.string()) }))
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
  .input(v.object({ dataExporterConfigId: v.string() }))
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
    v.object({
      dataExporterConfigId: v.string(),
      bufferSize: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('buffer size'),
          v.metadata({ examples: [123123] }),
        ),
      ),
      config: v.optional(
        v.pipe(
          v.union([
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
          ]),
          v.description('Data Exporter config'),
        ),
      ),
      desc: v.optional(
        v.pipe(
          v.string(),
          v.description('Description'),
          v.metadata({ examples: ['a string value'] }),
        ),
      ),
      enabled: v.optional(
        v.pipe(v.string(), v.description('Boolean'), v.metadata({ examples: ['a string value'] })),
      ),
      filtering: v.optional(FilteringSchema),
      groupDuration: v.optional(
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
          v.description('duration'),
          v.metadata({ examples: [123] }),
        ),
      ),
      groupSize: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Group size'),
          v.metadata({ examples: [123123] }),
        ),
      ),
      id: v.optional(
        v.pipe(v.string(), v.description('Id'), v.metadata({ examples: ['a string value'] })),
      ),
      jsonWorkers: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('nb workers'),
          v.metadata({ examples: [123123] }),
        ),
      ),
      location: v.optional(LocationSchema),
      metadata: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Metadata'),
          v.metadata({ examples: [{ key: 'value' }] }),
        ),
      ),
      name: v.optional(
        v.pipe(v.string(), v.description('Name'), v.metadata({ examples: ['a string value'] })),
      ),
      projection: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('projection'),
          v.metadata({ examples: [{ key: 'value' }] }),
        ),
      ),
      sendWorkers: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('send workers'),
          v.metadata({ examples: [123123] }),
        ),
      ),
      typ: v.optional(
        v.pipe(
          v.picklist(['kafka', 'pulsar', 'file', 'mailer', 'elastic', 'console', 'custom']),
          v.description('Type of data exporter'),
        ),
      ),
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
  .input(v.object({ dataExporterConfigId: v.string() }))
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
  .input(v.object({ dataExporterConfigId: v.string() }))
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
  .output(v.array(GroupSchema))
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
  .input(v.object({ groupId: v.string() }))
  .output(v.array(ApiKeySchema))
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
    v.object({
      groupId: v.string(),
      authorizedEntities: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
        v.description(
          'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
        ),
        v.metadata({ examples: [['a string value']] }),
      ),
      clientId: v.pipe(
        v.string(),
        v.description(
          'The unique id of the Api Key. Usually 16 random alpha numerical characters, but can be anything',
        ),
        v.metadata({ examples: ['a string value'] }),
      ),
      clientName: v.pipe(
        v.string(),
        v.description('The name of the api key, for humans ;-)'),
        v.metadata({ examples: ['a string value'] }),
      ),
      clientSecret: v.pipe(
        v.string(),
        v.description(
          'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
        ),
        v.metadata({ examples: ['a string value'] }),
      ),
      dailyQuota: v.optional(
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
          v.description('Authorized number of calls per day'),
          v.metadata({ examples: [123] }),
        ),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description(
          "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
        ),
        v.metadata({ examples: [true] }),
      ),
      metadata: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Bunch of metadata for the key'),
          v.metadata({ examples: [{ key: 'value' }] }),
        ),
      ),
      monthlyQuota: v.optional(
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
          v.description('Authorized number of calls per month'),
          v.metadata({ examples: [123] }),
        ),
      ),
      throttlingQuota: v.optional(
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
          v.description('Authorized number of calls per second, measured on 10 seconds'),
          v.metadata({ examples: [123] }),
        ),
      ),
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
  .input(v.object({ groupId: v.string(), clientId: v.string() }))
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
    v.object({
      groupId: v.string(),
      clientId: v.string(),
      authorizedEntities: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
        v.description(
          'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
        ),
        v.metadata({ examples: [['a string value']] }),
      ),
      clientName: v.pipe(
        v.string(),
        v.description('The name of the api key, for humans ;-)'),
        v.metadata({ examples: ['a string value'] }),
      ),
      clientSecret: v.pipe(
        v.string(),
        v.description(
          'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
        ),
        v.metadata({ examples: ['a string value'] }),
      ),
      dailyQuota: v.optional(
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
          v.description('Authorized number of calls per day'),
          v.metadata({ examples: [123] }),
        ),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description(
          "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
        ),
        v.metadata({ examples: [true] }),
      ),
      metadata: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Bunch of metadata for the key'),
          v.metadata({ examples: [{ key: 'value' }] }),
        ),
      ),
      monthlyQuota: v.optional(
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
          v.description('Authorized number of calls per month'),
          v.metadata({ examples: [123] }),
        ),
      ),
      throttlingQuota: v.optional(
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
          v.description('Authorized number of calls per second, measured on 10 seconds'),
          v.metadata({ examples: [123] }),
        ),
      ),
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
  .input(v.object({ groupId: v.string(), clientId: v.string() }))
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
  .input(v.object({ groupId: v.string(), clientId: v.string() }))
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
  .input(v.object({ groupId: v.string(), clientId: v.string() }))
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
  .input(v.object({ groupId: v.string(), clientId: v.string() }))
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
  .input(v.object({ serviceGroupId: v.string() }))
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
    v.object({
      serviceGroupId: v.string(),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('The descriptoin of the group'),
          v.metadata({ examples: ['a string value'] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The unique id of the group. Usually 64 random alpha numerical characters, but can be anything',
        ),
        v.metadata({ examples: ['a string value'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the group'),
        v.metadata({ examples: ['a string value'] }),
      ),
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
  .input(v.object({ serviceGroupId: v.string() }))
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
  .input(v.object({ serviceGroupId: v.string() }))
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
  .input(v.object({ serviceGroupId: v.string() }))
  .output(v.array(ApiKeySchema))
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
  .input(v.object({ id: v.string() }))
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
  .output(v.array(ScriptSchema))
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
  .input(v.object({ scriptId: v.string() }))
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
    v.object({
      scriptId: v.string(),
      code: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The code of the script'),
        v.metadata({ examples: [{ key: 'value' }] }),
      ),
      desc: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The description of the script'),
        v.metadata({ examples: [{ key: 'value' }] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The id of the script'),
        v.metadata({ examples: ['a string value'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the script'),
        v.metadata({ examples: ['a string value'] }),
      ),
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
  .input(v.object({ scriptId: v.string() }))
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
  .input(v.object({ scriptId: v.string() }))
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
  .output(v.array(ServiceSchema))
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
  .input(v.object({ serviceId: v.string() }))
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
    v.object({
      serviceId: v.string(),
      Canary: v.optional(CanarySchema),
      additionalHeaders: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Specify headers that will be added to each client request. Useful to add authentication',
          ),
          v.metadata({ examples: [{ key: 'value' }] }),
        ),
      ),
      api: v.optional(ExposedApiSchema),
      authConfigRef: v.optional(
        v.pipe(
          v.string(),
          v.description('A reference to a global auth module config'),
          v.metadata({ examples: ['a string value'] }),
        ),
      ),
      buildMode: v.pipe(
        v.boolean(),
        v.description('Display a construction page when a user try to use the service'),
        v.metadata({ examples: [true] }),
      ),
      chaosConfig: v.optional(ChaosConfigSchema),
      clientConfig: v.optional(ClientConfigSchema),
      clientValidatorRef: v.optional(
        v.pipe(
          v.string(),
          v.description('A reference to validation authority'),
          v.metadata({ examples: ['a string value'] }),
        ),
      ),
      cors: v.optional(CorsSettingsSchema),
      domain: v.pipe(
        v.string(),
        v.description('The domain on which the service is available.'),
        v.metadata({ examples: ['a string value'] }),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Activate or deactivate your service. Once disabled, users will get an error page saying the service does not exist',
        ),
        v.metadata({ examples: [true] }),
      ),
      enforceSecureCommunication: v.pipe(
        v.boolean(),
        v.description(
          'When enabled, Otoroshi will try to exchange headers with downstream service to ensure no one else can use the service from outside',
        ),
        v.metadata({ examples: [true] }),
      ),
      env: v.pipe(
        v.string(),
        v.description(
          "The line on which the service is available. Based on that value, the name of the line will be appended to the subdomain. For line prod, nothing will be appended. For example, if the subdomain is 'foo' and line is 'preprod', then the exposed service will be available at 'foo.preprod.mydomain'",
        ),
        v.metadata({ examples: ['a string value'] }),
      ),
      forceHttps: v.pipe(
        v.boolean(),
        v.description('Will force redirection to https:// if not present'),
        v.metadata({ examples: [true] }),
      ),
      groups: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
        v.description(
          'Each service descriptor is attached to groups. A group can have one or more services. Each API key is linked to a group and allow access to every service in the group',
        ),
        v.metadata({ examples: [['a string value']] }),
      ),
      gzip: v.optional(GzipSchema),
      headersVerification: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Specify headers that will be verified after routing.'),
          v.metadata({ examples: [{ key: 'value' }] }),
        ),
      ),
      healthCheck: v.optional(HealthCheckSchema),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('A unique random string to identify your service'),
        v.metadata({ examples: ['110e8400-e29b-11d4-a716-446655440000'] }),
      ),
      ipFiltering: v.optional(IpFilteringSchema),
      jwtVerifier: v.optional(v.union([LocalJwtVerifierSchema, RefJwtVerifierSchema])),
      localHost: v.optional(
        v.pipe(
          v.string(),
          v.description('The host used localy, mainly localhost:xxxx'),
          v.metadata({ examples: ['a string value'] }),
        ),
      ),
      localScheme: v.optional(
        v.pipe(
          v.string(),
          v.description('The scheme used localy, mainly http'),
          v.metadata({ examples: ['a string value'] }),
        ),
      ),
      maintenanceMode: v.pipe(
        v.boolean(),
        v.description('Display a maintainance page when a user try to use the service'),
        v.metadata({ examples: [true] }),
      ),
      matchingHeaders: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Specify headers that MUST be present on client request to route it. Useful to implement versioning',
          ),
          v.metadata({ examples: [{ key: 'value' }] }),
        ),
      ),
      matchingRoot: v.optional(
        v.pipe(
          v.string(),
          v.description('The root path on which the service is available'),
          v.metadata({ examples: ['a string value'] }),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Just a bunch of random properties'),
          v.metadata({ examples: [{ key: 'value' }] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of your service. Only for debug and human readability purposes'),
        v.metadata({ examples: ['a string value'] }),
      ),
      overrideHost: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Host header will be overriden with Host of the target'),
          v.metadata({ examples: [true] }),
        ),
      ),
      privateApp: v.pipe(
        v.boolean(),
        v.description(
          'When enabled, user will be allowed to use the service (UI) only if they are registered users of the private apps domain',
        ),
        v.metadata({ examples: [true] }),
      ),
      privatePatterns: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
          v.description(
            'If you define a public pattern that is a little bit too much, you can make some of public URL private again',
          ),
        ),
      ),
      publicPatterns: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
          v.description(
            "By default, every services are private only and you'll need an API key to access it. However, if you want to expose a public UI, you can define one or more public patterns (regex) to allow access to anybody. For example if you want to allow anybody on any URL, just use '/.*'",
          ),
        ),
      ),
      redirectToLocal: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If you work locally with Otoroshi, you may want to use that feature to redirect one particuliar service to a local host. For example, you can relocate https://foo.preprod.bar.com to http://localhost:8080 to make some tests',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      redirection: v.optional(RedirectionSettingsSchema),
      root: v.pipe(
        v.string(),
        v.description(
          "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
        ),
        v.metadata({ examples: ['a string value'] }),
      ),
      secComExcludedPatterns: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
          v.description('URI patterns excluded from secured communications'),
        ),
      ),
      secComSettings: v.optional(
        v.union([
          HSAlgoSettingsSchema,
          RSAlgoSettingsSchema,
          ESAlgoSettingsSchema,
          JWKSAlgoSettingsSchema,
        ]),
      ),
      sendOtoroshiHeadersBack: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, Otoroshi will send headers to consumer like request id, client latency, overhead, etc ...',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      statsdConfig: v.optional(StatsdConfigSchema),
      subdomain: v.pipe(
        v.string(),
        v.description('The subdomain on which the service is available'),
        v.metadata({ examples: ['a string value'] }),
      ),
      targets: v.pipe(
        v.array(TargetSchema),
        v.description(
          'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
        ),
      ),
      transformerRef: v.optional(
        v.pipe(
          v.string(),
          v.description('A reference to a request transformer'),
          v.metadata({ examples: ['a string value'] }),
        ),
      ),
      userFacing: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'The fact that this service will be seen by users and cannot be impacted by the Snow Monkey',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      xForwardedHeaders: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Send X-Forwarded-* headers'),
          v.metadata({ examples: [true] }),
        ),
      ),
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
  .input(v.object({ serviceId: v.string() }))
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
  .input(v.object({ serviceId: v.string() }))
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
  .input(v.object({ serviceId: v.string() }))
  .output(v.array(ApiKeySchema))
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
    v.object({
      serviceId: v.string(),
      authorizedEntities: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
        v.description(
          'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
        ),
        v.metadata({ examples: [['a string value']] }),
      ),
      clientId: v.pipe(
        v.string(),
        v.description(
          'The unique id of the Api Key. Usually 16 random alpha numerical characters, but can be anything',
        ),
        v.metadata({ examples: ['a string value'] }),
      ),
      clientName: v.pipe(
        v.string(),
        v.description('The name of the api key, for humans ;-)'),
        v.metadata({ examples: ['a string value'] }),
      ),
      clientSecret: v.pipe(
        v.string(),
        v.description(
          'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
        ),
        v.metadata({ examples: ['a string value'] }),
      ),
      dailyQuota: v.optional(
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
          v.description('Authorized number of calls per day'),
          v.metadata({ examples: [123] }),
        ),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description(
          "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
        ),
        v.metadata({ examples: [true] }),
      ),
      metadata: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Bunch of metadata for the key'),
          v.metadata({ examples: [{ key: 'value' }] }),
        ),
      ),
      monthlyQuota: v.optional(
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
          v.description('Authorized number of calls per month'),
          v.metadata({ examples: [123] }),
        ),
      ),
      throttlingQuota: v.optional(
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
          v.description('Authorized number of calls per second, measured on 10 seconds'),
          v.metadata({ examples: [123] }),
        ),
      ),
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
  .input(v.object({ serviceId: v.string(), clientId: v.string() }))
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
    v.object({
      serviceId: v.string(),
      clientId: v.string(),
      authorizedEntities: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['a string value'] }))),
        v.description(
          'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
        ),
        v.metadata({ examples: [['a string value']] }),
      ),
      clientName: v.pipe(
        v.string(),
        v.description('The name of the api key, for humans ;-)'),
        v.metadata({ examples: ['a string value'] }),
      ),
      clientSecret: v.pipe(
        v.string(),
        v.description(
          'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
        ),
        v.metadata({ examples: ['a string value'] }),
      ),
      dailyQuota: v.optional(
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
          v.description('Authorized number of calls per day'),
          v.metadata({ examples: [123] }),
        ),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description(
          "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
        ),
        v.metadata({ examples: [true] }),
      ),
      metadata: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Bunch of metadata for the key'),
          v.metadata({ examples: [{ key: 'value' }] }),
        ),
      ),
      monthlyQuota: v.optional(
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
          v.description('Authorized number of calls per month'),
          v.metadata({ examples: [123] }),
        ),
      ),
      throttlingQuota: v.optional(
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
          v.description('Authorized number of calls per second, measured on 10 seconds'),
          v.metadata({ examples: [123] }),
        ),
      ),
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
  .input(v.object({ serviceId: v.string(), clientId: v.string() }))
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
  .input(v.object({ serviceId: v.string(), clientId: v.string() }))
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
  .input(v.object({ serviceId: v.string(), clientId: v.string() }))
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
  .input(v.object({ serviceId: v.string(), clientId: v.string() }))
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
  .input(v.object({ serviceId: v.string(), clientId: v.string() }))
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
  .input(v.object({ serviceId: v.string() }))
  .output(v.array(TargetSchema))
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
    v.object({
      serviceId: v.string(),
      host: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        ),
        v.description(
          'The host on which the HTTP call will be forwarded. Can be a domain name, or an IP address. Can also have a port',
        ),
        v.metadata({ examples: ['www.google.com'] }),
      ),
      scheme: v.pipe(
        v.string(),
        v.description('The protocol used for communication. Can be http or https'),
        v.metadata({ examples: ['a string value'] }),
      ),
    }),
  )
  .output(v.array(TargetSchema))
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
  .input(v.object({ serviceId: v.string() }))
  .output(v.array(TargetSchema))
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
  .input(v.object({ serviceId: v.string() }))
  .output(v.array(TargetSchema))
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
  .input(v.object({ serviceId: v.string() }))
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
    v.object({
      serviceId: v.string(),
      messages: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Map for custom messages'),
        v.metadata({ examples: [{ key: 'value' }] }),
      ),
      template40x: v.pipe(
        v.string(),
        v.description('The html template for 40x errors'),
        v.metadata({ examples: ['a string value'] }),
      ),
      template50x: v.pipe(
        v.string(),
        v.description('The html template for 50x errors'),
        v.metadata({ examples: ['a string value'] }),
      ),
      templateBuild: v.pipe(
        v.string(),
        v.description('The html template for build page'),
        v.metadata({ examples: ['a string value'] }),
      ),
      templateMaintenance: v.pipe(
        v.string(),
        v.description('The html template for maintenance page'),
        v.metadata({ examples: ['a string value'] }),
      ),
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
    v.object({
      serviceId: v.string(),
      messages: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Map for custom messages'),
        v.metadata({ examples: [{ key: 'value' }] }),
      ),
      template40x: v.pipe(
        v.string(),
        v.description('The html template for 40x errors'),
        v.metadata({ examples: ['a string value'] }),
      ),
      template50x: v.pipe(
        v.string(),
        v.description('The html template for 50x errors'),
        v.metadata({ examples: ['a string value'] }),
      ),
      templateBuild: v.pipe(
        v.string(),
        v.description('The html template for build page'),
        v.metadata({ examples: ['a string value'] }),
      ),
      templateMaintenance: v.pipe(
        v.string(),
        v.description('The html template for maintenance page'),
        v.metadata({ examples: ['a string value'] }),
      ),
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
  .input(v.object({ serviceId: v.string() }))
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
  .output(v.array(OutageSchema))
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
  .output(v.array(GlobalJwtVerifierSchema))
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
  .input(v.object({ verifierId: v.string() }))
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
    v.object({
      verifierId: v.string(),
      algoSettings: v.union([
        HSAlgoSettingsSchema,
        RSAlgoSettingsSchema,
        ESAlgoSettingsSchema,
        JWKSAlgoSettingsSchema,
      ]),
      desc: v.pipe(
        v.string(),
        v.description('Verifier description'),
        v.metadata({ examples: ['a string value'] }),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description('Is it enabled'),
        v.metadata({ examples: [true] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Verifier id'),
        v.metadata({ examples: ['a string value'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Verifier name'),
        v.metadata({ examples: ['a string value'] }),
      ),
      source: v.union([InQueryParamSchema, InHeaderSchema, InCookieSchema]),
      strategy: v.union([PassThroughSchema, SignSchema, TransformSchema]),
      strict: v.pipe(
        v.boolean(),
        v.description('Does it fail if JWT not found'),
        v.metadata({ examples: [true] }),
      ),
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
  .input(v.object({ verifierId: v.string() }))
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
  .input(v.object({ verifierId: v.string() }))
  .output(GlobalJwtVerifierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
