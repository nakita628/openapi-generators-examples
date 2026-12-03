import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiApikeys: t.procedure.output(z.array(ApiKeySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAuths: t.procedure
    .output(
      z.array(
        z.xor([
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.xor([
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
      z.object({
        id: z.string(),
        body: z.xor([
          LdapAuthModuleConfigSchema,
          InMemoryAuthModuleConfigSchema,
          GenericOauth2ModuleConfigSchema,
        ]),
      }),
    )
    .output(
      z.xor([
        LdapAuthModuleConfigSchema,
        InMemoryAuthModuleConfigSchema,
        GenericOauth2ModuleConfigSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAuthsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAuthsId: t.procedure
    .input(z.object({ id: z.string(), body: PatchSchema }))
    .output(
      z.xor([
        LdapAuthModuleConfigSchema,
        InMemoryAuthModuleConfigSchema,
        GenericOauth2ModuleConfigSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCertificates: t.procedure.output(z.array(CertificateSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCertificates: t.procedure
    .input(CertificateSchema)
    .output(CertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCertificatesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(CertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCertificatesId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCertificatesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCertificatesId: t.procedure
    .input(z.object({ id: z.string(), body: PatchSchema }))
    .output(CertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClientValidators: t.procedure.output(z.array(ValidationAuthoritySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiClientValidators: t.procedure
    .input(ValidationAuthoritySchema)
    .output(ValidationAuthoritySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClientValidatorsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ValidationAuthoritySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiClientValidatorsId: t.procedure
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
        url: z
          .string()
          .meta({ description: 'The URL of the server', examples: ['a string value'] }),
      }),
    )
    .output(ValidationAuthoritySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiClientValidatorsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiClientValidatorsId: t.procedure
    .input(z.object({ id: z.string(), body: PatchSchema }))
    .output(ValidationAuthoritySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataExporterConfigs: t.procedure.output(z.array(DataExporterConfigSchema)).query(() => {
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataExporterConfigsBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataExporterConfigsBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataExporterConfigsBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataExporterConfigsTemplate: t.procedure
    .input(z.object({ type: z.string().exactOptional() }))
    .output(DataExporterConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataExporterConfigsDataExporterConfigId: t.procedure
    .input(z.object({ dataExporterConfigId: z.string() }))
    .output(DataExporterConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataExporterConfigsDataExporterConfigId: t.procedure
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
        filtering: FilteringSchema.meta({ description: 'filtering' }).exactOptional(),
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
        location: LocationSchema.meta({ description: 'location' }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataExporterConfigsDataExporterConfigId: t.procedure
    .input(z.object({ dataExporterConfigId: z.string() }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataExporterConfigsDataExporterConfigId: t.procedure
    .input(z.object({ dataExporterConfigId: z.string(), body: PatchSchema }))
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
  getApiGroups: t.procedure.output(z.array(GroupSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiGroups: t.procedure
    .input(GroupSchema)
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupsGroupIdApikeys: t.procedure
    .input(z.object({ groupId: z.string() }))
    .output(z.array(ApiKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGroupsGroupIdApikeys: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupsGroupIdApikeysClientId: t.procedure
    .input(z.object({ groupId: z.string(), clientId: z.string() }))
    .output(ApiKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiGroupsGroupIdApikeysClientId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiGroupsGroupIdApikeysClientId: t.procedure
    .input(z.object({ groupId: z.string(), clientId: z.string() }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiGroupsGroupIdApikeysClientId: t.procedure
    .input(z.object({ groupId: z.string(), clientId: z.string(), body: PatchSchema }))
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupsGroupIdApikeysClientIdQuotas: t.procedure
    .input(z.object({ groupId: z.string(), clientId: z.string() }))
    .output(QuotasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiGroupsGroupIdApikeysClientIdQuotas: t.procedure
    .input(z.object({ groupId: z.string(), clientId: z.string() }))
    .output(QuotasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupsServiceGroupId: t.procedure
    .input(z.object({ serviceGroupId: z.string() }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiGroupsServiceGroupId: t.procedure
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
        name: z
          .string()
          .meta({ description: 'The name of the group', examples: ['a string value'] }),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiGroupsServiceGroupId: t.procedure
    .input(z.object({ serviceGroupId: z.string() }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiGroupsServiceGroupId: t.procedure
    .input(z.object({ serviceGroupId: z.string(), body: PatchSchema }))
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupsServiceGroupIdServices: t.procedure
    .input(z.object({ serviceGroupId: z.string() }))
    .output(z.array(ApiKeySchema))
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
    .input(z.object({ id: z.string() }))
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
  getApiScripts: t.procedure.output(z.array(ScriptSchema)).query(() => {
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
    .input(z.object({ scriptId: z.string() }))
    .output(ScriptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiScriptsScriptId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiScriptsScriptId: t.procedure
    .input(z.object({ scriptId: z.string() }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiScriptsScriptId: t.procedure
    .input(z.object({ scriptId: z.string(), body: PatchSchema }))
    .output(ScriptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServices: t.procedure.output(z.array(ServiceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServices: t.procedure
    .input(ServiceSchema)
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceId: t.procedure
    .input(z.object({ serviceId: z.string() }))
    .output(ServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiServicesServiceId: t.procedure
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
          .meta({
            description: 'A reference to validation authority',
            examples: ['a string value'],
          })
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
          .meta({
            description: 'The scheme used localy, mainly http',
            examples: ['a string value'],
          })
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
          .meta({
            description: 'A reference to a request transformer',
            examples: ['a string value'],
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServicesServiceId: t.procedure
    .input(z.object({ serviceId: z.string() }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiServicesServiceId: t.procedure
    .input(z.object({ serviceId: z.string(), body: PatchSchema }))
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdApikeys: t.procedure
    .input(z.object({ serviceId: z.string() }))
    .output(z.array(ApiKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiServicesServiceIdApikeys: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdApikeysClientId: t.procedure
    .input(z.object({ serviceId: z.string(), clientId: z.string() }))
    .output(ApiKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiServicesServiceIdApikeysClientId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServicesServiceIdApikeysClientId: t.procedure
    .input(z.object({ serviceId: z.string(), clientId: z.string() }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiServicesServiceIdApikeysClientId: t.procedure
    .input(z.object({ serviceId: z.string(), clientId: z.string(), body: PatchSchema }))
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdApikeysClientIdGroup: t.procedure
    .input(z.object({ serviceId: z.string(), clientId: z.string() }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdApikeysClientIdQuotas: t.procedure
    .input(z.object({ serviceId: z.string(), clientId: z.string() }))
    .output(QuotasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServicesServiceIdApikeysClientIdQuotas: t.procedure
    .input(z.object({ serviceId: z.string(), clientId: z.string() }))
    .output(QuotasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdTargets: t.procedure
    .input(z.object({ serviceId: z.string() }))
    .output(z.array(TargetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiServicesServiceIdTargets: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServicesServiceIdTargets: t.procedure
    .input(z.object({ serviceId: z.string() }))
    .output(z.array(TargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiServicesServiceIdTargets: t.procedure
    .input(z.object({ serviceId: z.string(), body: PatchSchema }))
    .output(z.array(TargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdTemplate: t.procedure
    .input(z.object({ serviceId: z.string() }))
    .output(ErrorTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiServicesServiceIdTemplate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiServicesServiceIdTemplate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServicesServiceIdTemplate: t.procedure
    .input(z.object({ serviceId: z.string() }))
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
  getApiSnowmonkeyOutages: t.procedure.output(z.array(OutageSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiSnowmonkeyOutages: t.procedure.output(DoneSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiVerifiers: t.procedure.output(z.array(GlobalJwtVerifierSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiVerifiers: t.procedure
    .input(GlobalJwtVerifierSchema)
    .output(GlobalJwtVerifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVerifiersVerifierId: t.procedure
    .input(z.object({ verifierId: z.string() }))
    .output(GlobalJwtVerifierSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiVerifiersVerifierId: t.procedure
    .input(
      z
        .looseObject({
          verifierId: z.string(),
          algoSettings: z.xor([
            HSAlgoSettingsSchema,
            RSAlgoSettingsSchema,
            ESAlgoSettingsSchema,
            JWKSAlgoSettingsSchema,
          ]),
          desc: z
            .string()
            .meta({ description: 'Verifier description', examples: ['a string value'] }),
          enabled: z.boolean().meta({ description: 'Is it enabled', examples: [true] }),
          id: z.string().meta({ description: 'Verifier id', examples: ['a string value'] }),
          name: z.string().meta({ description: 'Verifier name', examples: ['a string value'] }),
          source: z.xor([InQueryParamSchema, InHeaderSchema, InCookieSchema]),
          strategy: z.xor([PassThroughSchema, SignSchema, TransformSchema]),
          strict: z
            .boolean()
            .meta({ description: 'Does it fail if JWT not found', examples: [true] }),
        })
        .refine((val) => ['type'].every((key) => key in val)),
    )
    .output(GlobalJwtVerifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiVerifiersVerifierId: t.procedure
    .input(z.object({ verifierId: z.string() }))
    .output(DeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiVerifiersVerifierId: t.procedure
    .input(z.object({ verifierId: z.string(), body: PatchSchema }))
    .output(GlobalJwtVerifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
