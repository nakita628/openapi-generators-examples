import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
  EnvironmentSchema,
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
  OtoroshiHealthSchema,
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
} from './components'

export const contract = {
  getApiApikeys: oc
    .route({
      method: 'GET',
      path: '/api/apikeys',
      tags: ['apikeys'],
      summary: 'Get all api keys',
      description: 'Get all api keys',
      successDescription: 'Successful operation',
    })
    .output(type(ApiKeySchema).array()),
  getApiAuths: oc
    .route({
      method: 'GET',
      path: '/api/auths',
      tags: ['auth-config'],
      summary: 'Get all global auth. module configs',
      description: 'Get all global auth. module configs',
      successDescription: 'Successful operation',
    })
    .output(
      type(
        type(type(LdapAuthModuleConfigSchema).or(InMemoryAuthModuleConfigSchema)).or(
          GenericOauth2ModuleConfigSchema,
        ),
      ).array(),
    ),
  postApiAuths: oc
    .route({
      method: 'POST',
      path: '/api/auths',
      tags: ['auth-config'],
      summary: 'Create one global auth. module config',
      description: 'Create one global auth. module config',
      successDescription: 'Successful operation',
    })
    .input(
      type(type(LdapAuthModuleConfigSchema).or(InMemoryAuthModuleConfigSchema)).or(
        GenericOauth2ModuleConfigSchema,
      ),
    )
    .output(
      type(type(LdapAuthModuleConfigSchema).or(InMemoryAuthModuleConfigSchema)).or(
        GenericOauth2ModuleConfigSchema,
      ),
    ),
  getApiAuthsId: oc
    .route({
      method: 'GET',
      path: '/api/auths/{id}',
      tags: ['auth-config'],
      summary: 'Get one global auth. module configs',
      description: 'Get one global auth. module configs',
      successDescription: 'Successful operation',
    })
    .input(type({ id: type('string') }))
    .output(
      type(type(LdapAuthModuleConfigSchema).or(InMemoryAuthModuleConfigSchema)).or(
        GenericOauth2ModuleConfigSchema,
      ),
    ),
  putApiAuthsId: oc
    .route({
      method: 'PUT',
      path: '/api/auths/{id}',
      tags: ['auth-config'],
      summary: 'Update one global auth. module config',
      description: 'Update one global auth. module config',
      successDescription: 'Successful operation',
    })
    .input(type({ id: type('string') }))
    .output(
      type(type(LdapAuthModuleConfigSchema).or(InMemoryAuthModuleConfigSchema)).or(
        GenericOauth2ModuleConfigSchema,
      ),
    ),
  deleteApiAuthsId: oc
    .route({
      method: 'DELETE',
      path: '/api/auths/{id}',
      tags: ['auth-config'],
      summary: 'Delete one global auth. module config',
      description: 'Delete one global auth. module config',
      successDescription: 'Successful operation',
    })
    .input(type({ id: type('string') }))
    .output(DeletedSchema),
  patchApiAuthsId: oc
    .route({
      method: 'PATCH',
      path: '/api/auths/{id}',
      tags: ['auth-config'],
      summary: 'Update one global auth. module config',
      description: 'Update one global auth. module config',
      successDescription: 'Successful operation',
    })
    .input(type({ id: type('string') }))
    .output(
      type(type(LdapAuthModuleConfigSchema).or(InMemoryAuthModuleConfigSchema)).or(
        GenericOauth2ModuleConfigSchema,
      ),
    ),
  getApiCertificates: oc
    .route({
      method: 'GET',
      path: '/api/certificates',
      tags: ['certificates'],
      summary: 'Get all certificates',
      description: 'Get all certificates',
      successDescription: 'Successful operation',
    })
    .output(type(CertificateSchema).array()),
  postApiCertificates: oc
    .route({
      method: 'POST',
      path: '/api/certificates',
      tags: ['certificates'],
      summary: 'Create one certificate',
      description: 'Create one certificate',
      successDescription: 'Successful operation',
    })
    .input(CertificateSchema)
    .output(CertificateSchema),
  getApiCertificatesId: oc
    .route({
      method: 'GET',
      path: '/api/certificates/{id}',
      tags: ['certificates'],
      summary: 'Get one certificate by id',
      description: 'Get one certificate by id',
      successDescription: 'Successful operation',
    })
    .input(type({ id: type('string') }))
    .output(CertificateSchema),
  putApiCertificatesId: oc
    .route({
      method: 'PUT',
      path: '/api/certificates/{id}',
      tags: ['certificates'],
      summary: 'Update one certificate by id',
      description: 'Update one certificate by id',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        id: type('string'),
        autoRenew: type('string').describe(
          'Allow Otoroshi to renew the certificate (if self signed)',
        ),
        ca: type('string').describe('Certificate is a CA (read only)'),
        caRef: type('string').describe('Reference for a CA certificate in otoroshi'),
        chain: type('string').describe('Certificate chain of trust in PEM format'),
        domain: type('string').describe('Domain of the certificate (read only)'),
        from: type('string').describe('Start date of validity'),
        privateKey: type('string').describe('PKCS8 private key in PEM format'),
        selfSigned: type('string').describe('Certificate is self signed  read only)'),
        subject: type('string').describe('Subject of the certificate (read only)'),
        to: type('string').describe('End date of validity'),
        valid: type('string').describe('Certificate is valid (read only)'),
      }),
    )
    .output(CertificateSchema),
  deleteApiCertificatesId: oc
    .route({
      method: 'DELETE',
      path: '/api/certificates/{id}',
      tags: ['certificates'],
      summary: 'Delete one certificate by id',
      description: 'Delete one certificate by id',
      successDescription: 'Successful operation',
    })
    .input(type({ id: type('string') }))
    .output(DeletedSchema),
  patchApiCertificatesId: oc
    .route({
      method: 'PATCH',
      path: '/api/certificates/{id}',
      tags: ['certificates'],
      summary: 'Update one certificate by id',
      description: 'Update one certificate by id',
      successDescription: 'Successful operation',
    })
    .input(type({ id: type('string') }))
    .output(CertificateSchema),
  getApiClientValidators: oc
    .route({
      method: 'GET',
      path: '/api/client-validators',
      tags: ['validation-authorities'],
      summary: 'Get all validation authoritiess',
      description: 'Get all validation authoritiess',
      successDescription: 'Successful operation',
    })
    .output(type(ValidationAuthoritySchema).array()),
  postApiClientValidators: oc
    .route({
      method: 'POST',
      path: '/api/client-validators',
      tags: ['validation-authorities'],
      summary: 'Create one validation authorities',
      description: 'Create one validation authorities',
      successDescription: 'Successful operation',
    })
    .input(ValidationAuthoritySchema)
    .output(ValidationAuthoritySchema),
  getApiClientValidatorsId: oc
    .route({
      method: 'GET',
      path: '/api/client-validators/{id}',
      tags: ['validation-authorities'],
      summary: 'Get one validation authorities by id',
      description: 'Get one validation authorities by id',
      successDescription: 'Successful operation',
    })
    .input(type({ id: type('string') }))
    .output(ValidationAuthoritySchema),
  putApiClientValidatorsId: oc
    .route({
      method: 'PUT',
      path: '/api/client-validators/{id}',
      tags: ['validation-authorities'],
      summary: 'Update one validation authorities by id',
      description: 'Update one validation authorities by id',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        id: type('string'),
        alwaysValid: type('boolean').describe('Bypass http calls, every certificates are valids'),
        badTtl: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The TTL for invalid access response caching'),
        description: type('string').describe('The description of the settings'),
        goodTtl: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The TTL for valid access response caching'),
        headers: type({ '[string]': 'string' }).describe('HTTP call headers'),
        host: type('string').describe('The host of the server'),
        method: type('string').describe('The HTTP method'),
        name: type('string').describe('The name of the settings'),
        noCache: type('boolean').describe('Avoid caching responses'),
        path: type('string').describe('The URL path'),
        timeout: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The call timeout'),
        url: type('string').describe('The URL of the server'),
      }),
    )
    .output(ValidationAuthoritySchema),
  deleteApiClientValidatorsId: oc
    .route({
      method: 'DELETE',
      path: '/api/client-validators/{id}',
      tags: ['validation-authorities'],
      summary: 'Delete one validation authorities by id',
      description: 'Delete one validation authorities by id',
      successDescription: 'Successful operation',
    })
    .input(type({ id: type('string') }))
    .output(DeletedSchema),
  patchApiClientValidatorsId: oc
    .route({
      method: 'PATCH',
      path: '/api/client-validators/{id}',
      tags: ['validation-authorities'],
      summary: 'Update one validation authorities by id',
      description: 'Update one validation authorities by id',
      successDescription: 'Successful operation',
    })
    .input(type({ id: type('string') }))
    .output(ValidationAuthoritySchema),
  getApiDataExporterConfigs: oc
    .route({
      method: 'GET',
      path: '/api/data-exporter-configs',
      tags: ['data-exporter-configs'],
      summary: 'Get all data exporter configs',
      description: 'Get all data exporter configs',
      successDescription: 'Successful operation',
    })
    .output(type(DataExporterConfigSchema).array()),
  postApiDataExporterConfigs: oc
    .route({
      method: 'POST',
      path: '/api/data-exporter-configs',
      tags: ['data-exporter-configs'],
      summary: 'Create a new data exporter config',
      description: 'Create a new data exporter config',
      successDescription: 'Successful operation',
    })
    .input(DataExporterConfigSchema)
    .output(DataExporterConfigSchema),
  postApiDataExporterConfigsBulk: oc
    .route({
      method: 'POST',
      path: '/api/data-exporter-configs/_bulk',
      tags: ['data-exporter-configs'],
      summary: 'Create a new data exporter configs',
      description: 'Create a new data exporter configs',
      successDescription: 'Successful operation',
    })
    .output(
      type(
        type({
          'created?': type('boolean').describe(
            'Whether the action was carried out correctly or not',
          ),
          'id?': type('boolean').describe('Data exporter id'),
          'status?': type("'201'").describe('Status'),
        }).describe('The bulk response'),
      ).array(),
    ),
  putApiDataExporterConfigsBulk: oc
    .route({
      method: 'PUT',
      path: '/api/data-exporter-configs/_bulk',
      tags: ['data-exporter-configs'],
      summary: 'Update a data exporter configs',
      description: 'Update a data exporter configs',
      successDescription: 'Successful operation',
    })
    .output(
      type(
        type({
          'id?': type('boolean').describe('Data exporter id'),
          'status?': type("'200'").describe('Status'),
          'updated?': type('boolean').describe(
            'Whether the action was carried out correctly or not',
          ),
        }).describe('The bulk response'),
      ).array(),
    ),
  deleteApiDataExporterConfigsBulk: oc
    .route({
      method: 'DELETE',
      path: '/api/data-exporter-configs/_bulk',
      tags: ['data-exporter-configs'],
      summary: 'Delete a data exporter config',
      description: 'Delete a data exporter config',
      successDescription: 'Successful operation',
    })
    .output(
      type(
        type({
          'deleted?': type('boolean').describe(
            'Whether the action was carried out correctly or not',
          ),
          'id?': type('boolean').describe('Data exporter id'),
          'status?': type("'200'").describe('Status'),
        }).describe('The bulk response'),
      ).array(),
    ),
  patchApiDataExporterConfigsBulk: oc
    .route({
      method: 'PATCH',
      path: '/api/data-exporter-configs/_bulk',
      tags: ['data-exporter-configs'],
      summary: 'Update a data exporter configs with a diff',
      description: 'Update a data exporter configs with a diff',
      successDescription: 'Successful operation',
    })
    .output(
      type(
        type({
          'id?': type('boolean').describe('Data exporter id'),
          'status?': type("'200'").describe('Status'),
          'updated?': type('boolean').describe(
            'Whether the action was carried out correctly or not',
          ),
        }).describe('The bulk response'),
      ).array(),
    ),
  getApiDataExporterConfigsTemplate: oc
    .route({
      method: 'GET',
      path: '/api/data-exporter-configs/_template',
      tags: ['data-exporter-configs'],
      summary: 'Get all data exporter configs',
      description: 'Get all data exporter configs',
      successDescription: 'Successful operation',
    })
    .input(type({ 'type?': type('string') }))
    .output(DataExporterConfigSchema),
  getApiDataExporterConfigsDataExporterConfigId: oc
    .route({
      method: 'GET',
      path: '/api/data-exporter-configs/{dataExporterConfigId}',
      tags: ['data-exporter-configs'],
      summary: 'Get a data exporter config',
      description: 'Get a data exporter config',
      successDescription: 'Successful operation',
    })
    .input(type({ dataExporterConfigId: type('string') }))
    .output(DataExporterConfigSchema),
  putApiDataExporterConfigsDataExporterConfigId: oc
    .route({
      method: 'PUT',
      path: '/api/data-exporter-configs/{dataExporterConfigId}',
      tags: ['data-exporter-configs'],
      summary: 'Update a data exporter config',
      description: 'Update a data exporter config',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        dataExporterConfigId: type('string'),
        'bufferSize?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('buffer size'),
        'config?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(type(ElasticConfigSchema).or(KafkaConfigSchema)).or(
                          PulsarDataExporterConfigSchema,
                        ),
                      ).or(FileDataExporterConfigSchema),
                    ).or(MailerGenericExporterConfigSchema),
                  ).or(MailerConsoleExporterConfigSchema),
                ).or(MailerMailgunExporterConfigSchema),
              ).or(MailerMailjetExporterConfigSchema),
            ).or(MailerSendgridExporterConfigSchema),
          ).or(ConsoleDataExporterConfigSchema),
        )
          .or(CustomDataExporterConfigSchema)
          .describe('Data Exporter config'),
        'desc?': type('string').describe('Description'),
        'enabled?': type('string').describe('Boolean'),
        'filtering?': FilteringSchema,
        'groupDuration?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('duration'),
        'groupSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Group size',
        ),
        'id?': type('string').describe('Id'),
        'jsonWorkers?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('nb workers'),
        'location?': LocationSchema,
        'metadata?': type({ '[string]': 'string' }).describe('Metadata'),
        'name?': type('string').describe('Name'),
        'projection?': type({ '[string]': 'string' }).describe('projection'),
        'sendWorkers?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('send workers'),
        'typ?': type(
          "'kafka' | 'pulsar' | 'file' | 'mailer' | 'elastic' | 'console' | 'custom'",
        ).describe('Type of data exporter'),
      }),
    )
    .output(DataExporterConfigSchema),
  deleteApiDataExporterConfigsDataExporterConfigId: oc
    .route({
      method: 'DELETE',
      path: '/api/data-exporter-configs/{dataExporterConfigId}',
      tags: ['data-exporter-configs'],
      summary: 'Delete a data exporter config',
      description: 'Delete a data exporter config',
      successDescription: 'Successful operation',
    })
    .input(type({ dataExporterConfigId: type('string') }))
    .output(DeletedSchema),
  patchApiDataExporterConfigsDataExporterConfigId: oc
    .route({
      method: 'PATCH',
      path: '/api/data-exporter-configs/{dataExporterConfigId}',
      tags: ['data-exporter-configs'],
      summary: 'Update a data exporter config with a diff',
      description: 'Update a data exporter config with a diff',
      successDescription: 'Successful operation',
    })
    .input(type({ dataExporterConfigId: type('string') }))
    .output(DataExporterConfigSchema),
  getApiGlobalconfig: oc
    .route({
      method: 'GET',
      path: '/api/globalconfig',
      tags: ['configuration'],
      summary: 'Get the full configuration of Otoroshi',
      description: 'Get the full configuration of Otoroshi',
      successDescription: 'Successful operation',
    })
    .output(GlobalConfigSchema),
  putApiGlobalconfig: oc
    .route({
      method: 'PUT',
      path: '/api/globalconfig',
      tags: ['configuration'],
      summary: 'Update the global configuration',
      description: 'Update the global configuration',
      successDescription: 'Successful operation',
    })
    .input(GlobalConfigSchema)
    .output(GlobalConfigSchema),
  patchApiGlobalconfig: oc
    .route({
      method: 'PATCH',
      path: '/api/globalconfig',
      tags: ['configuration'],
      summary: 'Update the global configuration with a diff',
      description: 'Update the global configuration with a diff',
      successDescription: 'Successful operation',
    })
    .input(PatchSchema)
    .output(GlobalConfigSchema),
  getApiGroups: oc
    .route({
      method: 'GET',
      path: '/api/groups',
      tags: ['groups'],
      summary: 'Get all service groups',
      description: 'Get all service groups',
      successDescription: 'Successful operation',
    })
    .output(type(GroupSchema).array()),
  postApiGroups: oc
    .route({
      method: 'POST',
      path: '/api/groups',
      tags: ['groups'],
      summary: 'Create a new service group',
      description: 'Create a new service group',
      successDescription: 'Successful operation',
    })
    .input(GroupSchema)
    .output(GroupSchema),
  getApiGroupsGroupIdApikeys: oc
    .route({
      method: 'GET',
      path: '/api/groups/{groupId}/apikeys',
      tags: ['apikeys'],
      summary: 'Get all api keys for the group of a service',
      description: 'Get all api keys for the group of a service',
      successDescription: 'Successful operation',
    })
    .input(type({ groupId: type('string') }))
    .output(type(ApiKeySchema).array()),
  postApiGroupsGroupIdApikeys: oc
    .route({
      method: 'POST',
      path: '/api/groups/{groupId}/apikeys',
      tags: ['apikeys'],
      summary: 'Create a new api key for a group',
      description: 'Create a new api key for a group',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        groupId: type('string'),
        authorizedEntities: type('string[]').describe(
          'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
        ),
        clientId: type('string').describe(
          'The unique id of the Api Key. Usually 16 random alpha numerical characters, but can be anything',
        ),
        clientName: type('string').describe('The name of the api key, for humans ;-)'),
        clientSecret: type('string').describe(
          'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
        ),
        'dailyQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per day'),
        enabled: type('boolean').describe(
          "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
        ),
        'metadata?': type({ '[string]': 'string' }).describe('Bunch of metadata for the key'),
        'monthlyQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per month'),
        'throttlingQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per second, measured on 10 seconds'),
      }),
    )
    .output(ApiKeySchema),
  getApiGroupsGroupIdApikeysClientId: oc
    .route({
      method: 'GET',
      path: '/api/groups/{groupId}/apikeys/{clientId}',
      tags: ['apikeys'],
      summary: 'Get an api key',
      description: 'Get an api key for a specified service group',
      successDescription: 'Successful operation',
    })
    .input(type({ groupId: type('string'), clientId: type('string') }))
    .output(ApiKeySchema),
  putApiGroupsGroupIdApikeysClientId: oc
    .route({
      method: 'PUT',
      path: '/api/groups/{groupId}/apikeys/{clientId}',
      tags: ['apikeys'],
      summary: 'Update an api key',
      description: 'Update an api key for a specified service group',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        groupId: type('string'),
        clientId: type('string'),
        authorizedEntities: type('string[]').describe(
          'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
        ),
        clientName: type('string').describe('The name of the api key, for humans ;-)'),
        clientSecret: type('string').describe(
          'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
        ),
        'dailyQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per day'),
        enabled: type('boolean').describe(
          "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
        ),
        'metadata?': type({ '[string]': 'string' }).describe('Bunch of metadata for the key'),
        'monthlyQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per month'),
        'throttlingQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per second, measured on 10 seconds'),
      }),
    )
    .output(ApiKeySchema),
  deleteApiGroupsGroupIdApikeysClientId: oc
    .route({
      method: 'DELETE',
      path: '/api/groups/{groupId}/apikeys/{clientId}',
      tags: ['apikeys'],
      summary: 'Delete an api key',
      description: 'Delete an api key for a specified service group',
      successDescription: 'Successful operation',
    })
    .input(type({ groupId: type('string'), clientId: type('string') }))
    .output(DeletedSchema),
  patchApiGroupsGroupIdApikeysClientId: oc
    .route({
      method: 'PATCH',
      path: '/api/groups/{groupId}/apikeys/{clientId}',
      tags: ['apikeys'],
      summary: 'Update an api key with a diff',
      description: 'Update an api key for a specified service descriptor with a diff',
      successDescription: 'Successful operation',
    })
    .input(type({ groupId: type('string'), clientId: type('string') }))
    .output(ApiKeySchema),
  getApiGroupsGroupIdApikeysClientIdQuotas: oc
    .route({
      method: 'GET',
      path: '/api/groups/{groupId}/apikeys/{clientId}/quotas',
      tags: ['apikeys'],
      summary: 'Get the quota state of an api key',
      description: 'Get the quota state of an api key',
      successDescription: 'Successful operation',
    })
    .input(type({ groupId: type('string'), clientId: type('string') }))
    .output(QuotasSchema),
  deleteApiGroupsGroupIdApikeysClientIdQuotas: oc
    .route({
      method: 'DELETE',
      path: '/api/groups/{groupId}/apikeys/{clientId}/quotas',
      tags: ['apikeys'],
      summary: 'Reset the quota state of an api key',
      description: 'Reset the quota state of an api key',
      successDescription: 'Successful operation',
    })
    .input(type({ groupId: type('string'), clientId: type('string') }))
    .output(QuotasSchema),
  getApiGroupsServiceGroupId: oc
    .route({
      method: 'GET',
      path: '/api/groups/{serviceGroupId}',
      tags: ['groups'],
      summary: 'Get a service group',
      description: 'Get a service group',
      successDescription: 'Successful operation',
    })
    .input(type({ serviceGroupId: type('string') }))
    .output(GroupSchema),
  putApiGroupsServiceGroupId: oc
    .route({
      method: 'PUT',
      path: '/api/groups/{serviceGroupId}',
      tags: ['groups'],
      summary: 'Update a service group',
      description: 'Update a service group',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        serviceGroupId: type('string'),
        'description?': type('string').describe('The descriptoin of the group'),
        id: type('string').describe(
          'The unique id of the group. Usually 64 random alpha numerical characters, but can be anything',
        ),
        name: type('string').describe('The name of the group'),
      }),
    )
    .output(GroupSchema),
  deleteApiGroupsServiceGroupId: oc
    .route({
      method: 'DELETE',
      path: '/api/groups/{serviceGroupId}',
      tags: ['groups'],
      summary: 'Delete a service group',
      description: 'Delete a service group',
      successDescription: 'Successful operation',
    })
    .input(type({ serviceGroupId: type('string') }))
    .output(DeletedSchema),
  patchApiGroupsServiceGroupId: oc
    .route({
      method: 'PATCH',
      path: '/api/groups/{serviceGroupId}',
      tags: ['groups'],
      summary: 'Update a service group with a diff',
      description: 'Update a service group with a diff',
      successDescription: 'Successful operation',
    })
    .input(type({ serviceGroupId: type('string') }))
    .output(GroupSchema),
  getApiGroupsServiceGroupIdServices: oc
    .route({
      method: 'GET',
      path: '/api/groups/{serviceGroupId}/services',
      tags: ['services'],
      summary: 'Get all services descriptor for a group',
      description: 'Get all services descriptor for a group',
      successDescription: 'Successful operation',
    })
    .input(type({ serviceGroupId: type('string') }))
    .output(type(ApiKeySchema).array()),
  postApiImport: oc
    .route({
      method: 'POST',
      path: '/api/import',
      tags: ['import'],
      summary: 'Import the full state of Otoroshi as a file',
      description: 'Import the full state of Otoroshi as a file',
      successDescription: 'Successful operation',
    })
    .input(ImportExportSchema)
    .output(DoneSchema),
  getApiLive: oc
    .route({
      method: 'GET',
      path: '/api/live',
      tags: ['stats'],
      summary: 'Get global otoroshi stats',
      description: 'Get global otoroshi stats',
      successDescription: 'Successful operation',
    })
    .output(StatsSchema),
  getApiLiveId: oc
    .route({
      method: 'GET',
      path: '/api/live/{id}',
      tags: ['stats'],
      summary: 'Get live feed of otoroshi stats',
      description: 'Get live feed of global otoroshi stats (global) or for a service {id}',
      successDescription: 'Successful operation',
    })
    .input(type({ id: type('string') }))
    .output(StatsSchema),
  getApiOtoroshiJson: oc
    .route({
      method: 'GET',
      path: '/api/otoroshi.json',
      tags: ['import'],
      summary: 'Export the full state of Otoroshi',
      description: 'Export the full state of Otoroshi',
      successDescription: 'Successful operation',
    })
    .output(ImportExportSchema),
  postApiOtoroshiJson: oc
    .route({
      method: 'POST',
      path: '/api/otoroshi.json',
      tags: ['import'],
      summary: 'Import the full state of Otoroshi',
      description: 'Import the full state of Otoroshi',
      successDescription: 'Successful operation',
    })
    .input(ImportExportSchema)
    .output(DoneSchema),
  getApiScripts: oc
    .route({
      method: 'GET',
      path: '/api/scripts',
      tags: ['scripts'],
      summary: 'Get all scripts',
      description: 'Get all scripts',
      successDescription: 'Successful operation',
    })
    .output(type(ScriptSchema).array()),
  postApiScripts: oc
    .route({
      method: 'POST',
      path: '/api/scripts',
      tags: ['scripts'],
      summary: 'Create a new script',
      description: 'Create a new script',
      successDescription: 'Successful operation',
    })
    .input(ScriptSchema)
    .output(ScriptSchema),
  postApiScriptsCompile: oc
    .route({
      method: 'POST',
      path: '/api/scripts/_compile',
      tags: ['scripts'],
      summary: 'Compile a script',
      description: 'Compile a script',
      successDescription: 'Successful operation',
    })
    .input(ScriptSchema)
    .output(ScriptCompilationResultSchema),
  getApiScriptsScriptId: oc
    .route({
      method: 'GET',
      path: '/api/scripts/{scriptId}',
      tags: ['scripts'],
      summary: 'Get a script',
      description: 'Get a script',
      successDescription: 'Successful operation',
    })
    .input(type({ scriptId: type('string') }))
    .output(ScriptSchema),
  putApiScriptsScriptId: oc
    .route({
      method: 'PUT',
      path: '/api/scripts/{scriptId}',
      tags: ['scripts'],
      summary: 'Update a script',
      description: 'Update a script',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        scriptId: type('string'),
        code: type({ '[string]': 'string' }).describe('The code of the script'),
        desc: type({ '[string]': 'string' }).describe('The description of the script'),
        id: type('string').describe('The id of the script'),
        name: type('string').describe('The name of the script'),
      }),
    )
    .output(ScriptSchema),
  deleteApiScriptsScriptId: oc
    .route({
      method: 'DELETE',
      path: '/api/scripts/{scriptId}',
      tags: ['scripts'],
      summary: 'Delete a script',
      description: 'Delete a script',
      successDescription: 'Successful operation',
    })
    .input(type({ scriptId: type('string') }))
    .output(DeletedSchema),
  patchApiScriptsScriptId: oc
    .route({
      method: 'PATCH',
      path: '/api/scripts/{scriptId}',
      tags: ['scripts'],
      summary: 'Update a script with a diff',
      description: 'Update a script with a diff',
      successDescription: 'Successful operation',
    })
    .input(type({ scriptId: type('string') }))
    .output(ScriptSchema),
  getApiServices: oc
    .route({
      method: 'GET',
      path: '/api/services',
      tags: ['services'],
      summary: 'Get all services',
      description: 'Get all services',
      successDescription: 'Successful operation',
    })
    .output(type(ServiceSchema).array()),
  postApiServices: oc
    .route({
      method: 'POST',
      path: '/api/services',
      tags: ['services'],
      summary: 'Create a new service descriptor',
      description: 'Create a new service descriptor',
      successDescription: 'Successful operation',
    })
    .input(ServiceSchema)
    .output(ServiceSchema),
  getApiServicesServiceId: oc
    .route({
      method: 'GET',
      path: '/api/services/{serviceId}',
      tags: ['services'],
      summary: 'Get a service descriptor',
      description: 'Get a service descriptor',
      successDescription: 'Successful operation',
    })
    .input(type({ serviceId: type('string') }))
    .output(ServiceSchema),
  putApiServicesServiceId: oc
    .route({
      method: 'PUT',
      path: '/api/services/{serviceId}',
      tags: ['services'],
      summary: 'Update a service descriptor',
      description: 'Update a service descriptor',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        serviceId: type('string'),
        'Canary?': CanarySchema,
        'additionalHeaders?': type({ '[string]': 'string' }).describe(
          'Specify headers that will be added to each client request. Useful to add authentication',
        ),
        'api?': ExposedApiSchema,
        'authConfigRef?': type('string').describe('A reference to a global auth module config'),
        buildMode: type('boolean').describe(
          'Display a construction page when a user try to use the service',
        ),
        'chaosConfig?': ChaosConfigSchema,
        'clientConfig?': ClientConfigSchema,
        'clientValidatorRef?': type('string').describe('A reference to validation authority'),
        'cors?': CorsSettingsSchema,
        domain: type('string').describe('The domain on which the service is available.'),
        enabled: type('boolean').describe(
          'Activate or deactivate your service. Once disabled, users will get an error page saying the service does not exist',
        ),
        enforceSecureCommunication: type('boolean').describe(
          'When enabled, Otoroshi will try to exchange headers with downstream service to ensure no one else can use the service from outside',
        ),
        env: type('string').describe(
          "The line on which the service is available. Based on that value, the name of the line will be appended to the subdomain. For line prod, nothing will be appended. For example, if the subdomain is 'foo' and line is 'preprod', then the exposed service will be available at 'foo.preprod.mydomain'",
        ),
        forceHttps: type('boolean').describe('Will force redirection to https:// if not present'),
        groups: type('string[]').describe(
          'Each service descriptor is attached to groups. A group can have one or more services. Each API key is linked to a group and allow access to every service in the group',
        ),
        'gzip?': GzipSchema,
        'headersVerification?': type({ '[string]': 'string' }).describe(
          'Specify headers that will be verified after routing.',
        ),
        'healthCheck?': HealthCheckSchema,
        id: type('string.uuid').describe('A unique random string to identify your service'),
        'ipFiltering?': IpFilteringSchema,
        'jwtVerifier?': type(LocalJwtVerifierSchema).or(RefJwtVerifierSchema),
        'localHost?': type('string').describe('The host used localy, mainly localhost:xxxx'),
        'localScheme?': type('string').describe('The scheme used localy, mainly http'),
        maintenanceMode: type('boolean').describe(
          'Display a maintainance page when a user try to use the service',
        ),
        'matchingHeaders?': type({ '[string]': 'string' }).describe(
          'Specify headers that MUST be present on client request to route it. Useful to implement versioning',
        ),
        'matchingRoot?': type('string').describe('The root path on which the service is available'),
        'metadata?': type({ '[string]': 'string' }).describe('Just a bunch of random properties'),
        name: type('string').describe(
          'The name of your service. Only for debug and human readability purposes',
        ),
        'overrideHost?': type('boolean').describe(
          'Host header will be overriden with Host of the target',
        ),
        privateApp: type('boolean').describe(
          'When enabled, user will be allowed to use the service (UI) only if they are registered users of the private apps domain',
        ),
        'privatePatterns?': type('string[]').describe(
          'If you define a public pattern that is a little bit too much, you can make some of public URL private again',
        ),
        'publicPatterns?': type('string[]').describe(
          "By default, every services are private only and you'll need an API key to access it. However, if you want to expose a public UI, you can define one or more public patterns (regex) to allow access to anybody. For example if you want to allow anybody on any URL, just use '/.*'",
        ),
        'redirectToLocal?': type('boolean').describe(
          'If you work locally with Otoroshi, you may want to use that feature to redirect one particuliar service to a local host. For example, you can relocate https://foo.preprod.bar.com to http://localhost:8080 to make some tests',
        ),
        'redirection?': RedirectionSettingsSchema,
        root: type('string').describe(
          "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
        ),
        'secComExcludedPatterns?': type('string[]').describe(
          'URI patterns excluded from secured communications',
        ),
        'secComSettings?': type(
          type(type(HSAlgoSettingsSchema).or(RSAlgoSettingsSchema)).or(ESAlgoSettingsSchema),
        ).or(JWKSAlgoSettingsSchema),
        'sendOtoroshiHeadersBack?': type('boolean').describe(
          'When enabled, Otoroshi will send headers to consumer like request id, client latency, overhead, etc ...',
        ),
        'statsdConfig?': StatsdConfigSchema,
        subdomain: type('string').describe('The subdomain on which the service is available'),
        targets: type(TargetSchema)
          .array()
          .describe(
            'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
          ),
        'transformerRef?': type('string').describe('A reference to a request transformer'),
        'userFacing?': type('boolean').describe(
          'The fact that this service will be seen by users and cannot be impacted by the Snow Monkey',
        ),
        'xForwardedHeaders?': type('boolean').describe('Send X-Forwarded-* headers'),
      }),
    )
    .output(ServiceSchema),
  deleteApiServicesServiceId: oc
    .route({
      method: 'DELETE',
      path: '/api/services/{serviceId}',
      tags: ['services'],
      summary: 'Delete a service descriptor',
      description: 'Delete a service descriptor',
      successDescription: 'Successful operation',
    })
    .input(type({ serviceId: type('string') }))
    .output(DeletedSchema),
  patchApiServicesServiceId: oc
    .route({
      method: 'PATCH',
      path: '/api/services/{serviceId}',
      tags: ['services'],
      summary: 'Update a service descriptor with a diff',
      description: 'Update a service descriptor with a diff',
      successDescription: 'Successful operation',
    })
    .input(type({ serviceId: type('string') }))
    .output(ServiceSchema),
  getApiServicesServiceIdApikeys: oc
    .route({
      method: 'GET',
      path: '/api/services/{serviceId}/apikeys',
      tags: ['apikeys'],
      summary: 'Get all api keys for the group of a service',
      description: 'Get all api keys for the group of a service',
      successDescription: 'Successful operation',
    })
    .input(type({ serviceId: type('string') }))
    .output(type(ApiKeySchema).array()),
  postApiServicesServiceIdApikeys: oc
    .route({
      method: 'POST',
      path: '/api/services/{serviceId}/apikeys',
      tags: ['apikeys'],
      summary: 'Create a new api key for a service',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        serviceId: type('string'),
        authorizedEntities: type('string[]').describe(
          'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
        ),
        clientId: type('string').describe(
          'The unique id of the Api Key. Usually 16 random alpha numerical characters, but can be anything',
        ),
        clientName: type('string').describe('The name of the api key, for humans ;-)'),
        clientSecret: type('string').describe(
          'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
        ),
        'dailyQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per day'),
        enabled: type('boolean').describe(
          "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
        ),
        'metadata?': type({ '[string]': 'string' }).describe('Bunch of metadata for the key'),
        'monthlyQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per month'),
        'throttlingQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per second, measured on 10 seconds'),
      }),
    )
    .output(ApiKeySchema),
  getApiServicesServiceIdApikeysClientId: oc
    .route({
      method: 'GET',
      path: '/api/services/{serviceId}/apikeys/{clientId}',
      tags: ['apikeys'],
      summary: 'Get an api key',
      description: 'Get an api key for a specified service descriptor',
      successDescription: 'Successful operation',
    })
    .input(type({ serviceId: type('string'), clientId: type('string') }))
    .output(ApiKeySchema),
  putApiServicesServiceIdApikeysClientId: oc
    .route({
      method: 'PUT',
      path: '/api/services/{serviceId}/apikeys/{clientId}',
      tags: ['apikeys'],
      summary: 'Update an api key',
      description: 'Update an api key for a specified service descriptor',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        serviceId: type('string'),
        clientId: type('string'),
        authorizedEntities: type('string[]').describe(
          'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
        ),
        clientName: type('string').describe('The name of the api key, for humans ;-)'),
        clientSecret: type('string').describe(
          'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
        ),
        'dailyQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per day'),
        enabled: type('boolean').describe(
          "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
        ),
        'metadata?': type({ '[string]': 'string' }).describe('Bunch of metadata for the key'),
        'monthlyQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per month'),
        'throttlingQuota?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Authorized number of calls per second, measured on 10 seconds'),
      }),
    )
    .output(ApiKeySchema),
  deleteApiServicesServiceIdApikeysClientId: oc
    .route({
      method: 'DELETE',
      path: '/api/services/{serviceId}/apikeys/{clientId}',
      tags: ['apikeys'],
      summary: 'Delete an api key',
      description: 'Delete an api key for a specified service descriptor',
      successDescription: 'Successful operation',
    })
    .input(type({ serviceId: type('string'), clientId: type('string') }))
    .output(DeletedSchema),
  patchApiServicesServiceIdApikeysClientId: oc
    .route({
      method: 'PATCH',
      path: '/api/services/{serviceId}/apikeys/{clientId}',
      tags: ['apikeys'],
      summary: 'Update an api key with a diff',
      description: 'Update an api key for a specified service descriptor with a diff',
      successDescription: 'Successful operation',
    })
    .input(type({ serviceId: type('string'), clientId: type('string') }))
    .output(ApiKeySchema),
  getApiServicesServiceIdApikeysClientIdGroup: oc
    .route({
      method: 'GET',
      path: '/api/services/{serviceId}/apikeys/{clientId}/group',
      tags: ['apikeys'],
      summary: 'Get the group of an api key',
      description: 'Get the group of an api key',
      successDescription: 'Successful operation',
    })
    .input(type({ serviceId: type('string'), clientId: type('string') }))
    .output(GroupSchema),
  getApiServicesServiceIdApikeysClientIdQuotas: oc
    .route({
      method: 'GET',
      path: '/api/services/{serviceId}/apikeys/{clientId}/quotas',
      tags: ['apikeys'],
      summary: 'Get the quota state of an api key',
      description: 'Get the quota state of an api key',
      successDescription: 'Successful operation',
    })
    .input(type({ serviceId: type('string'), clientId: type('string') }))
    .output(QuotasSchema),
  deleteApiServicesServiceIdApikeysClientIdQuotas: oc
    .route({
      method: 'DELETE',
      path: '/api/services/{serviceId}/apikeys/{clientId}/quotas',
      tags: ['apikeys'],
      summary: 'Reset the quota state of an api key',
      description: 'Reset the quota state of an api key',
      successDescription: 'Successful operation',
    })
    .input(type({ serviceId: type('string'), clientId: type('string') }))
    .output(QuotasSchema),
  getApiServicesServiceIdTargets: oc
    .route({
      method: 'GET',
      path: '/api/services/{serviceId}/targets',
      tags: ['services'],
      summary: 'Get a service descriptor targets',
      description: 'Get a service descriptor targets',
      successDescription: 'Successful operation',
    })
    .input(type({ serviceId: type('string') }))
    .output(type(TargetSchema).array()),
  postApiServicesServiceIdTargets: oc
    .route({
      method: 'POST',
      path: '/api/services/{serviceId}/targets',
      tags: ['services'],
      summary: 'Add a target to a service descriptor',
      description: 'Add a target to a service descriptor',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        serviceId: type('string'),
        host: type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ).describe(
          'The host on which the HTTP call will be forwarded. Can be a domain name, or an IP address. Can also have a port',
        ),
        scheme: type('string').describe(
          'The protocol used for communication. Can be http or https',
        ),
      }),
    )
    .output(type(TargetSchema).array()),
  deleteApiServicesServiceIdTargets: oc
    .route({
      method: 'DELETE',
      path: '/api/services/{serviceId}/targets',
      tags: ['services'],
      summary: 'Delete a service descriptor target',
      description: 'Delete a service descriptor target',
      successDescription: 'Successful operation',
    })
    .input(type({ serviceId: type('string') }))
    .output(type(TargetSchema).array()),
  patchApiServicesServiceIdTargets: oc
    .route({
      method: 'PATCH',
      path: '/api/services/{serviceId}/targets',
      tags: ['services'],
      summary: 'Update a service descriptor targets',
      description: 'Update a service descriptor targets',
      successDescription: 'Successful operation',
    })
    .input(type({ serviceId: type('string') }))
    .output(type(TargetSchema).array()),
  getApiServicesServiceIdTemplate: oc
    .route({
      method: 'GET',
      path: '/api/services/{serviceId}/template',
      tags: ['services'],
      summary: 'Get a service descriptor error template',
      description: 'Get a service descriptor error template',
      successDescription: 'Successful operation',
    })
    .input(type({ serviceId: type('string') }))
    .output(ErrorTemplateSchema),
  postApiServicesServiceIdTemplate: oc
    .route({
      method: 'POST',
      path: '/api/services/{serviceId}/template',
      tags: ['services'],
      summary: 'Create a service descriptor error template',
      description: 'Update a service descriptor targets',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        serviceId: type('string'),
        messages: type({ '[string]': 'string' }).describe('Map for custom messages'),
        template40x: type('string').describe('The html template for 40x errors'),
        template50x: type('string').describe('The html template for 50x errors'),
        templateBuild: type('string').describe('The html template for build page'),
        templateMaintenance: type('string').describe('The html template for maintenance page'),
      }),
    )
    .output(ErrorTemplateSchema),
  putApiServicesServiceIdTemplate: oc
    .route({
      method: 'PUT',
      path: '/api/services/{serviceId}/template',
      tags: ['services'],
      summary: 'Update an error template to a service descriptor',
      description: 'Update an error template to a service descriptor',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        serviceId: type('string'),
        messages: type({ '[string]': 'string' }).describe('Map for custom messages'),
        template40x: type('string').describe('The html template for 40x errors'),
        template50x: type('string').describe('The html template for 50x errors'),
        templateBuild: type('string').describe('The html template for build page'),
        templateMaintenance: type('string').describe('The html template for maintenance page'),
      }),
    )
    .output(ErrorTemplateSchema),
  deleteApiServicesServiceIdTemplate: oc
    .route({
      method: 'DELETE',
      path: '/api/services/{serviceId}/template',
      tags: ['services'],
      summary: 'Delete a service descriptor error template',
      description: 'Delete a service descriptor error template',
      successDescription: 'Successful operation',
    })
    .input(type({ serviceId: type('string') }))
    .output(DeletedSchema),
  postApiSnowmonkeyStart: oc
    .route({
      method: 'POST',
      path: '/api/snowmonkey/_start',
      tags: ['snowmonkey'],
      summary: 'Start the Snow Monkey',
      description: 'Start the Snow Monkey',
      successDescription: 'Successful operation',
    })
    .output(DoneSchema),
  postApiSnowmonkeyStop: oc
    .route({
      method: 'POST',
      path: '/api/snowmonkey/_stop',
      tags: ['snowmonkey'],
      summary: 'Stop the Snow Monkey',
      description: 'Stop the Snow Monkey',
      successDescription: 'Successful operation',
    })
    .output(DoneSchema),
  getApiSnowmonkeyConfig: oc
    .route({
      method: 'GET',
      path: '/api/snowmonkey/config',
      tags: ['snowmonkey'],
      summary: 'Get current Snow Monkey config',
      description: 'Get current Snow Monkey config',
      successDescription: 'Successful operation',
    })
    .output(SnowMonkeyConfigSchema),
  putApiSnowmonkeyConfig: oc
    .route({
      method: 'PUT',
      path: '/api/snowmonkey/config',
      tags: ['snowmonkey'],
      summary: 'Update current Snow Monkey config',
      description: 'Update current Snow Monkey config',
      successDescription: 'Successful operation',
    })
    .input(GroupSchema)
    .output(SnowMonkeyConfigSchema),
  patchApiSnowmonkeyConfig: oc
    .route({
      method: 'PATCH',
      path: '/api/snowmonkey/config',
      tags: ['snowmonkey'],
      summary: 'Update current Snow Monkey config',
      description: 'Update current Snow Monkey config',
      successDescription: 'Successful operation',
    })
    .input(GroupSchema)
    .output(SnowMonkeyConfigSchema),
  getApiSnowmonkeyOutages: oc
    .route({
      method: 'GET',
      path: '/api/snowmonkey/outages',
      tags: ['snowmonkey'],
      summary: 'Get all current Snow Monkey ourages',
      description: 'Get all current Snow Monkey ourages',
      successDescription: 'Successful operation',
    })
    .output(type(OutageSchema).array()),
  deleteApiSnowmonkeyOutages: oc
    .route({
      method: 'DELETE',
      path: '/api/snowmonkey/outages',
      tags: ['snowmonkey'],
      summary: 'Reset Snow Monkey Outages for the day',
      description: 'Reset Snow Monkey Outages for the day',
      successDescription: 'Successful operation',
    })
    .output(DoneSchema),
  getApiVerifiers: oc
    .route({
      method: 'GET',
      path: '/api/verifiers',
      tags: ['jwt-verifiers'],
      summary: 'Get all global JWT verifiers',
      description: 'Get all global JWT verifiers',
      successDescription: 'Successful operation',
    })
    .output(type(GlobalJwtVerifierSchema).array()),
  postApiVerifiers: oc
    .route({
      method: 'POST',
      path: '/api/verifiers',
      tags: ['jwt-verifiers'],
      summary: 'Create one global JWT verifiers',
      description: 'Create one global JWT verifiers',
      successDescription: 'Successful operation',
    })
    .input(GlobalJwtVerifierSchema)
    .output(GlobalJwtVerifierSchema),
  getApiVerifiersVerifierId: oc
    .route({
      method: 'GET',
      path: '/api/verifiers/{verifierId}',
      tags: ['jwt-verifiers'],
      summary: 'Get one global JWT verifiers',
      description: 'Get one global JWT verifiers',
      successDescription: 'Successful operation',
    })
    .input(type({ verifierId: type('string') }))
    .output(GlobalJwtVerifierSchema),
  putApiVerifiersVerifierId: oc
    .route({
      method: 'PUT',
      path: '/api/verifiers/{verifierId}',
      tags: ['jwt-verifiers'],
      summary: 'Update one global JWT verifiers',
      description: 'Update one global JWT verifiers',
      successDescription: 'Successful operation',
    })
    .input(
      type({
        verifierId: type('string'),
        algoSettings: type(
          type(type(HSAlgoSettingsSchema).or(RSAlgoSettingsSchema)).or(ESAlgoSettingsSchema),
        ).or(JWKSAlgoSettingsSchema),
        desc: type('string').describe('Verifier description'),
        enabled: type('boolean').describe('Is it enabled'),
        id: type('string').describe('Verifier id'),
        name: type('string').describe('Verifier name'),
        source: type(type(InQueryParamSchema).or(InHeaderSchema)).or(InCookieSchema),
        strategy: type(type(PassThroughSchema).or(SignSchema)).or(TransformSchema),
        strict: type('boolean').describe('Does it fail if JWT not found'),
      }),
    )
    .output(GlobalJwtVerifierSchema),
  deleteApiVerifiersVerifierId: oc
    .route({
      method: 'DELETE',
      path: '/api/verifiers/{verifierId}',
      tags: ['jwt-verifiers'],
      summary: 'Delete one global JWT verifiers',
      description: 'Delete one global JWT verifiers',
      successDescription: 'Successful operation',
    })
    .input(type({ verifierId: type('string') }))
    .output(DeletedSchema),
  patchApiVerifiersVerifierId: oc
    .route({
      method: 'PATCH',
      path: '/api/verifiers/{verifierId}',
      tags: ['jwt-verifiers'],
      summary: 'Update one global JWT verifiers',
      description: 'Update one global JWT verifiers',
      successDescription: 'Successful operation',
    })
    .input(type({ verifierId: type('string') }))
    .output(GlobalJwtVerifierSchema),
  getHealth: oc
    .route({
      method: 'GET',
      path: '/health',
      tags: ['health'],
      summary: 'Return current Otoroshi health',
      description: 'Import the full state of Otoroshi as a file',
      successDescription: 'Successful operation',
    })
    .output(OtoroshiHealthSchema),
  getLines: oc
    .route({
      method: 'GET',
      path: '/lines',
      tags: ['environments'],
      summary: 'Get all environments',
      description: 'Get all environments provided by the current Otoroshi instance',
      successDescription: 'Successful operation',
    })
    .output(EnvironmentSchema),
  getLinesLineServices: oc
    .route({
      method: 'GET',
      path: '/lines/{line}/services',
      tags: ['environments'],
      summary: 'Get all services for an environment',
      description: 'Get all services for an environment provided by the current Otoroshi instance',
      successDescription: 'Successful operation',
    })
    .input(type({ line: type('string') }))
    .output(type(ServiceSchema).array()),
  getNewApikey: oc
    .route({
      method: 'GET',
      path: '/new/apikey',
      tags: ['templates'],
      summary: 'Get a template of an Otoroshi Api Key',
      description: 'Get a template of an Otoroshi Api Key. The generated entity is not persisted',
      successDescription: 'Successful operation',
    })
    .output(ApiKeySchema),
  getNewGroup: oc
    .route({
      method: 'GET',
      path: '/new/group',
      tags: ['templates'],
      summary: 'Get a template of an Otoroshi service group',
      description:
        'Get a template of an Otoroshi service group. The generated entity is not persisted',
      successDescription: 'Successful operation',
    })
    .output(GroupSchema),
  getNewService: oc
    .route({
      method: 'GET',
      path: '/new/service',
      tags: ['templates'],
      summary: 'Get a template of an Otoroshi service descriptor',
      description:
        'Get a template of an Otoroshi service descriptor. The generated entity is not persisted',
      successDescription: 'Successful operation',
    })
    .output(ServiceSchema),
}
