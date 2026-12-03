import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiApikeys: t.procedure.output(v.array(ApiKeySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAuths: t.procedure
    .output(
      v.array(
        v.union([
          LdapAuthModuleConfigSchema,
          InMemoryAuthModuleConfigSchema,
          GenericOauth2ModuleConfigSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuths: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.union([
        LdapAuthModuleConfigSchema,
        InMemoryAuthModuleConfigSchema,
        GenericOauth2ModuleConfigSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAuthsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        body: v.union([
          LdapAuthModuleConfigSchema,
          InMemoryAuthModuleConfigSchema,
          GenericOauth2ModuleConfigSchema,
        ]),
      }),
    )
    .output(
      v.union([
        LdapAuthModuleConfigSchema,
        InMemoryAuthModuleConfigSchema,
        GenericOauth2ModuleConfigSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAuthsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAuthsId: t.procedure
    .input(v.object({ id: v.string(), body: PatchSchema }))
    .output(
      v.union([
        LdapAuthModuleConfigSchema,
        InMemoryAuthModuleConfigSchema,
        GenericOauth2ModuleConfigSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCertificates: t.procedure.output(v.array(CertificateSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCertificates: t.procedure
    .input(CertificateSchema)
    .output(CertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCertificatesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(CertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCertificatesId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCertificatesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCertificatesId: t.procedure
    .input(v.object({ id: v.string(), body: PatchSchema }))
    .output(CertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClientValidators: t.procedure.output(v.array(ValidationAuthoritySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiClientValidators: t.procedure
    .input(ValidationAuthoritySchema)
    .output(ValidationAuthoritySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClientValidatorsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ValidationAuthoritySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiClientValidatorsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiClientValidatorsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiClientValidatorsId: t.procedure
    .input(v.object({ id: v.string(), body: PatchSchema }))
    .output(ValidationAuthoritySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataExporterConfigs: t.procedure.output(v.array(DataExporterConfigSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiDataExporterConfigs: t.procedure
    .input(DataExporterConfigSchema)
    .output(DataExporterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataExporterConfigsBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataExporterConfigsBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataExporterConfigsBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataExporterConfigsBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataExporterConfigsTemplate: t.procedure
    .input(v.partial(v.object({ type: v.string() })))
    .output(DataExporterConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataExporterConfigsDataExporterConfigId: t.procedure
    .input(v.object({ dataExporterConfigId: v.string() }))
    .output(DataExporterConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataExporterConfigsDataExporterConfigId: t.procedure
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
          v.pipe(
            v.string(),
            v.description('Boolean'),
            v.metadata({ examples: ['a string value'] }),
          ),
        ),
        filtering: v.optional(v.pipe(FilteringSchema, v.description('filtering'))),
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
        location: v.optional(v.pipe(LocationSchema, v.description('location'))),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataExporterConfigsDataExporterConfigId: t.procedure
    .input(v.object({ dataExporterConfigId: v.string() }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataExporterConfigsDataExporterConfigId: t.procedure
    .input(v.object({ dataExporterConfigId: v.string(), body: PatchSchema }))
    .output(DataExporterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGlobalconfig: t.procedure.output(GlobalConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiGlobalconfig: t.procedure
    .input(GlobalConfigSchema)
    .output(GlobalConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiGlobalconfig: t.procedure
    .input(PatchSchema)
    .output(GlobalConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroups: t.procedure.output(v.array(GroupSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiGroups: t.procedure
    .input(GroupSchema)
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupsGroupIdApikeys: t.procedure
    .input(v.object({ groupId: v.string() }))
    .output(v.array(ApiKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGroupsGroupIdApikeys: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupsGroupIdApikeysClientId: t.procedure
    .input(v.object({ groupId: v.string(), clientId: v.string() }))
    .output(ApiKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiGroupsGroupIdApikeysClientId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiGroupsGroupIdApikeysClientId: t.procedure
    .input(v.object({ groupId: v.string(), clientId: v.string() }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiGroupsGroupIdApikeysClientId: t.procedure
    .input(v.object({ groupId: v.string(), clientId: v.string(), body: PatchSchema }))
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupsGroupIdApikeysClientIdQuotas: t.procedure
    .input(v.object({ groupId: v.string(), clientId: v.string() }))
    .output(QuotasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiGroupsGroupIdApikeysClientIdQuotas: t.procedure
    .input(v.object({ groupId: v.string(), clientId: v.string() }))
    .output(QuotasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupsServiceGroupId: t.procedure
    .input(v.object({ serviceGroupId: v.string() }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiGroupsServiceGroupId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiGroupsServiceGroupId: t.procedure
    .input(v.object({ serviceGroupId: v.string() }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiGroupsServiceGroupId: t.procedure
    .input(v.object({ serviceGroupId: v.string(), body: PatchSchema }))
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupsServiceGroupIdServices: t.procedure
    .input(v.object({ serviceGroupId: v.string() }))
    .output(v.array(ApiKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiImport: t.procedure
    .input(ImportExportSchema)
    .output(DoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLive: t.procedure.output(StatsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLiveId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(StatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOtoroshiJson: t.procedure.output(ImportExportSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiOtoroshiJson: t.procedure
    .input(ImportExportSchema)
    .output(DoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScripts: t.procedure.output(v.array(ScriptSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiScripts: t.procedure
    .input(ScriptSchema)
    .output(ScriptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScriptsCompile: t.procedure
    .input(ScriptSchema)
    .output(ScriptCompilationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScriptsScriptId: t.procedure
    .input(v.object({ scriptId: v.string() }))
    .output(ScriptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiScriptsScriptId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiScriptsScriptId: t.procedure
    .input(v.object({ scriptId: v.string() }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiScriptsScriptId: t.procedure
    .input(v.object({ scriptId: v.string(), body: PatchSchema }))
    .output(ScriptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServices: t.procedure.output(v.array(ServiceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServices: t.procedure
    .input(ServiceSchema)
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceId: t.procedure
    .input(v.object({ serviceId: v.string() }))
    .output(ServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiServicesServiceId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServicesServiceId: t.procedure
    .input(v.object({ serviceId: v.string() }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiServicesServiceId: t.procedure
    .input(v.object({ serviceId: v.string(), body: PatchSchema }))
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdApikeys: t.procedure
    .input(v.object({ serviceId: v.string() }))
    .output(v.array(ApiKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiServicesServiceIdApikeys: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdApikeysClientId: t.procedure
    .input(v.object({ serviceId: v.string(), clientId: v.string() }))
    .output(ApiKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiServicesServiceIdApikeysClientId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServicesServiceIdApikeysClientId: t.procedure
    .input(v.object({ serviceId: v.string(), clientId: v.string() }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiServicesServiceIdApikeysClientId: t.procedure
    .input(v.object({ serviceId: v.string(), clientId: v.string(), body: PatchSchema }))
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdApikeysClientIdGroup: t.procedure
    .input(v.object({ serviceId: v.string(), clientId: v.string() }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdApikeysClientIdQuotas: t.procedure
    .input(v.object({ serviceId: v.string(), clientId: v.string() }))
    .output(QuotasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServicesServiceIdApikeysClientIdQuotas: t.procedure
    .input(v.object({ serviceId: v.string(), clientId: v.string() }))
    .output(QuotasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdTargets: t.procedure
    .input(v.object({ serviceId: v.string() }))
    .output(v.array(TargetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiServicesServiceIdTargets: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServicesServiceIdTargets: t.procedure
    .input(v.object({ serviceId: v.string() }))
    .output(v.array(TargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiServicesServiceIdTargets: t.procedure
    .input(v.object({ serviceId: v.string(), body: PatchSchema }))
    .output(v.array(TargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdTemplate: t.procedure
    .input(v.object({ serviceId: v.string() }))
    .output(ErrorTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiServicesServiceIdTemplate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiServicesServiceIdTemplate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServicesServiceIdTemplate: t.procedure
    .input(v.object({ serviceId: v.string() }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSnowmonkeyStart: t.procedure.output(DoneSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSnowmonkeyStop: t.procedure.output(DoneSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSnowmonkeyConfig: t.procedure.output(SnowMonkeyConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiSnowmonkeyConfig: t.procedure
    .input(GroupSchema)
    .output(SnowMonkeyConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSnowmonkeyConfig: t.procedure
    .input(GroupSchema)
    .output(SnowMonkeyConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSnowmonkeyOutages: t.procedure.output(v.array(OutageSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiSnowmonkeyOutages: t.procedure.output(DoneSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiVerifiers: t.procedure.output(v.array(GlobalJwtVerifierSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiVerifiers: t.procedure
    .input(GlobalJwtVerifierSchema)
    .output(GlobalJwtVerifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVerifiersVerifierId: t.procedure
    .input(v.object({ verifierId: v.string() }))
    .output(GlobalJwtVerifierSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiVerifiersVerifierId: t.procedure
    .input(
      v.pipe(
        v.looseObject({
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
        v.check((input) => ['type'].every((key) => key in input)),
      ),
    )
    .output(GlobalJwtVerifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiVerifiersVerifierId: t.procedure
    .input(v.object({ verifierId: v.string() }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiVerifiersVerifierId: t.procedure
    .input(v.object({ verifierId: v.string(), body: PatchSchema }))
    .output(GlobalJwtVerifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
