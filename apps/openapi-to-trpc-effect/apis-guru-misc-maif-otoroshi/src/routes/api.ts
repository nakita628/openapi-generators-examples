import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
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
  getApiApikeys: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ApiKeySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuths: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Union([
            LdapAuthModuleConfigSchema,
            InMemoryAuthModuleConfigSchema,
            GenericOauth2ModuleConfigSchema,
          ]),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuths: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          LdapAuthModuleConfigSchema,
          InMemoryAuthModuleConfigSchema,
          GenericOauth2ModuleConfigSchema,
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          LdapAuthModuleConfigSchema,
          InMemoryAuthModuleConfigSchema,
          GenericOauth2ModuleConfigSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          LdapAuthModuleConfigSchema,
          InMemoryAuthModuleConfigSchema,
          GenericOauth2ModuleConfigSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAuthsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          body: Schema.Union([
            LdapAuthModuleConfigSchema,
            InMemoryAuthModuleConfigSchema,
            GenericOauth2ModuleConfigSchema,
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          LdapAuthModuleConfigSchema,
          InMemoryAuthModuleConfigSchema,
          GenericOauth2ModuleConfigSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAuthsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAuthsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, body: PatchSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          LdapAuthModuleConfigSchema,
          InMemoryAuthModuleConfigSchema,
          GenericOauth2ModuleConfigSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCertificates: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CertificateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCertificates: t.procedure
    .input(Schema.toStandardSchemaV1(CertificateSchema))
    .output(Schema.toStandardSchemaV1(CertificateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCertificatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CertificateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCertificatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          autoRenew: Schema.String.annotate({
            description: 'Allow Otoroshi to renew the certificate (if self signed)',
            jsonSchemaExamples: ['a string value'],
          }),
          ca: Schema.String.annotate({
            description: 'Certificate is a CA (read only)',
            jsonSchemaExamples: ['a string value'],
          }),
          caRef: Schema.String.annotate({
            description: 'Reference for a CA certificate in otoroshi',
            jsonSchemaExamples: ['a string value'],
          }),
          chain: Schema.String.annotate({
            description: 'Certificate chain of trust in PEM format',
            jsonSchemaExamples: ['a string value'],
          }),
          domain: Schema.String.annotate({
            description: 'Domain of the certificate (read only)',
            jsonSchemaExamples: ['a string value'],
          }),
          from: Schema.String.annotate({
            description: 'Start date of validity',
            jsonSchemaExamples: ['a string value'],
          }),
          privateKey: Schema.String.annotate({
            description: 'PKCS8 private key in PEM format',
            jsonSchemaExamples: ['a string value'],
          }),
          selfSigned: Schema.String.annotate({
            description: 'Certificate is self signed  read only)',
            jsonSchemaExamples: ['a string value'],
          }),
          subject: Schema.String.annotate({
            description: 'Subject of the certificate (read only)',
            jsonSchemaExamples: ['a string value'],
          }),
          to: Schema.String.annotate({
            description: 'End date of validity',
            jsonSchemaExamples: ['a string value'],
          }),
          valid: Schema.String.annotate({
            description: 'Certificate is valid (read only)',
            jsonSchemaExamples: ['a string value'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCertificatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCertificatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, body: PatchSchema })))
    .output(Schema.toStandardSchemaV1(CertificateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClientValidators: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ValidationAuthoritySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClientValidators: t.procedure
    .input(Schema.toStandardSchemaV1(ValidationAuthoritySchema))
    .output(Schema.toStandardSchemaV1(ValidationAuthoritySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClientValidatorsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ValidationAuthoritySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiClientValidatorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          alwaysValid: Schema.Boolean.annotate({
            description: 'Bypass http calls, every certificates are valids',
            jsonSchemaExamples: [true],
          }),
          badTtl: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'The TTL for invalid access response caching',
              jsonSchemaExamples: [123],
            }),
          description: Schema.String.annotate({
            description: 'The description of the settings',
            jsonSchemaExamples: ['a string value'],
          }),
          goodTtl: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'The TTL for valid access response caching',
              jsonSchemaExamples: [123],
            }),
          headers: Schema.Record(Schema.String, Schema.String).annotate({
            description: 'HTTP call headers',
            jsonSchemaExamples: [{ key: 'value' }],
          }),
          host: Schema.String.annotate({
            description: 'The host of the server',
            jsonSchemaExamples: ['a string value'],
          }),
          method: Schema.String.annotate({
            description: 'The HTTP method',
            jsonSchemaExamples: ['a string value'],
          }),
          name: Schema.String.annotate({
            description: 'The name of the settings',
            jsonSchemaExamples: ['a string value'],
          }),
          noCache: Schema.Boolean.annotate({
            description: 'Avoid caching responses',
            jsonSchemaExamples: [true],
          }),
          path: Schema.String.annotate({
            description: 'The URL path',
            jsonSchemaExamples: ['a string value'],
          }),
          timeout: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'The call timeout', jsonSchemaExamples: [123] }),
          url: Schema.String.annotate({
            description: 'The URL of the server',
            jsonSchemaExamples: ['a string value'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ValidationAuthoritySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiClientValidatorsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiClientValidatorsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, body: PatchSchema })))
    .output(Schema.toStandardSchemaV1(ValidationAuthoritySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataExporterConfigs: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DataExporterConfigSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataExporterConfigs: t.procedure
    .input(Schema.toStandardSchemaV1(DataExporterConfigSchema))
    .output(Schema.toStandardSchemaV1(DataExporterConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataExporterConfigsBulk: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Data exporter id',
                jsonSchemaExamples: [true],
              }),
            ),
            status: Schema.optionalKey(Schema.Literal('200').annotate({ description: 'Status' })),
            updated: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether the action was carried out correctly or not',
                jsonSchemaExamples: [true],
              }),
            ),
          }).annotate({ description: 'The bulk response' }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataExporterConfigsBulk: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            created: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether the action was carried out correctly or not',
                jsonSchemaExamples: [true],
              }),
            ),
            id: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Data exporter id',
                jsonSchemaExamples: [true],
              }),
            ),
            status: Schema.optionalKey(Schema.Literal('201').annotate({ description: 'Status' })),
          }).annotate({ description: 'The bulk response' }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataExporterConfigsBulk: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            deleted: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether the action was carried out correctly or not',
                jsonSchemaExamples: [true],
              }),
            ),
            id: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Data exporter id',
                jsonSchemaExamples: [true],
              }),
            ),
            status: Schema.optionalKey(Schema.Literal('200').annotate({ description: 'Status' })),
          }).annotate({ description: 'The bulk response' }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataExporterConfigsBulk: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Data exporter id',
                jsonSchemaExamples: [true],
              }),
            ),
            status: Schema.optionalKey(Schema.Literal('200').annotate({ description: 'Status' })),
            updated: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether the action was carried out correctly or not',
                jsonSchemaExamples: [true],
              }),
            ),
          }).annotate({ description: 'The bulk response' }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataExporterConfigsTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(DataExporterConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataExporterConfigsDataExporterConfigId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dataExporterConfigId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DataExporterConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataExporterConfigsDataExporterConfigId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataExporterConfigId: Schema.String,
          bufferSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'buffer size',
              jsonSchemaExamples: [123123],
            }),
          ),
          config: Schema.optionalKey(
            Schema.Union([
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
            ]).annotate({ description: 'Data Exporter config' }),
          ),
          desc: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description',
              jsonSchemaExamples: ['a string value'],
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Boolean',
              jsonSchemaExamples: ['a string value'],
            }),
          ),
          filtering: Schema.optionalKey(FilteringSchema.annotate({ description: 'filtering' })),
          groupDuration: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'duration', jsonSchemaExamples: [123] }),
          ),
          groupSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Group size',
              jsonSchemaExamples: [123123],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Id', jsonSchemaExamples: ['a string value'] }),
          ),
          jsonWorkers: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'nb workers',
              jsonSchemaExamples: [123123],
            }),
          ),
          location: Schema.optionalKey(LocationSchema.annotate({ description: 'location' })),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Metadata',
              jsonSchemaExamples: [{ key: 'value' }],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name', jsonSchemaExamples: ['a string value'] }),
          ),
          projection: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'projection',
              jsonSchemaExamples: [{ key: 'value' }],
            }),
          ),
          sendWorkers: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'send workers',
              jsonSchemaExamples: [123123],
            }),
          ),
          typ: Schema.optionalKey(
            Schema.Literals([
              'kafka',
              'pulsar',
              'file',
              'mailer',
              'elastic',
              'console',
              'custom',
            ]).annotate({ description: 'Type of data exporter' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataExporterConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataExporterConfigsDataExporterConfigId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dataExporterConfigId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataExporterConfigsDataExporterConfigId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataExporterConfigId: Schema.String, body: PatchSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataExporterConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGlobalconfig: t.procedure
    .output(Schema.toStandardSchemaV1(GlobalConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiGlobalconfig: t.procedure
    .input(Schema.toStandardSchemaV1(GlobalConfigSchema))
    .output(Schema.toStandardSchemaV1(GlobalConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiGlobalconfig: t.procedure
    .input(Schema.toStandardSchemaV1(PatchSchema))
    .output(Schema.toStandardSchemaV1(GlobalConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroups: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGroups: t.procedure
    .input(Schema.toStandardSchemaV1(GroupSchema))
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupsGroupIdApikeys: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ApiKeySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGroupsGroupIdApikeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String,
          authorizedEntities: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: ['a string value'] }),
          ).annotate({
            description:
              'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
            jsonSchemaExamples: [['a string value']],
          }),
          clientId: Schema.String.annotate({
            description:
              'The unique id of the Api Key. Usually 16 random alpha numerical characters, but can be anything',
            jsonSchemaExamples: ['a string value'],
          }),
          clientName: Schema.String.annotate({
            description: 'The name of the api key, for humans ;-)',
            jsonSchemaExamples: ['a string value'],
          }),
          clientSecret: Schema.String.annotate({
            description:
              'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
            jsonSchemaExamples: ['a string value'],
          }),
          dailyQuota: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Authorized number of calls per day',
                jsonSchemaExamples: [123],
              }),
          ),
          enabled: Schema.Boolean.annotate({
            description:
              "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
            jsonSchemaExamples: [true],
          }),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Bunch of metadata for the key',
              jsonSchemaExamples: [{ key: 'value' }],
            }),
          ),
          monthlyQuota: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Authorized number of calls per month',
                jsonSchemaExamples: [123],
              }),
          ),
          throttlingQuota: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Authorized number of calls per second, measured on 10 seconds',
                jsonSchemaExamples: [123],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupsGroupIdApikeysClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String, clientId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ApiKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiGroupsGroupIdApikeysClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String,
          clientId: Schema.String,
          authorizedEntities: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: ['a string value'] }),
          ).annotate({
            description:
              'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
            jsonSchemaExamples: [['a string value']],
          }),
          clientName: Schema.String.annotate({
            description: 'The name of the api key, for humans ;-)',
            jsonSchemaExamples: ['a string value'],
          }),
          clientSecret: Schema.String.annotate({
            description:
              'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
            jsonSchemaExamples: ['a string value'],
          }),
          dailyQuota: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Authorized number of calls per day',
                jsonSchemaExamples: [123],
              }),
          ),
          enabled: Schema.Boolean.annotate({
            description:
              "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
            jsonSchemaExamples: [true],
          }),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Bunch of metadata for the key',
              jsonSchemaExamples: [{ key: 'value' }],
            }),
          ),
          monthlyQuota: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Authorized number of calls per month',
                jsonSchemaExamples: [123],
              }),
          ),
          throttlingQuota: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Authorized number of calls per second, measured on 10 seconds',
                jsonSchemaExamples: [123],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiGroupsGroupIdApikeysClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String, clientId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(DeletedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiGroupsGroupIdApikeysClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String, clientId: Schema.String, body: PatchSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupsGroupIdApikeysClientIdQuotas: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String, clientId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(QuotasSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiGroupsGroupIdApikeysClientIdQuotas: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String, clientId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(QuotasSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupsServiceGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceGroupId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiGroupsServiceGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceGroupId: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The descriptoin of the group',
              jsonSchemaExamples: ['a string value'],
            }),
          ),
          id: Schema.String.annotate({
            description:
              'The unique id of the group. Usually 64 random alpha numerical characters, but can be anything',
            jsonSchemaExamples: ['a string value'],
          }),
          name: Schema.String.annotate({
            description: 'The name of the group',
            jsonSchemaExamples: ['a string value'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiGroupsServiceGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceGroupId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiGroupsServiceGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceGroupId: Schema.String, body: PatchSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupsServiceGroupIdServices: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceGroupId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ApiKeySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiImport: t.procedure
    .input(Schema.toStandardSchemaV1(ImportExportSchema))
    .output(Schema.toStandardSchemaV1(DoneSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLive: t.procedure.output(Schema.toStandardSchemaV1(StatsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLiveId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(StatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOtoroshiJson: t.procedure
    .output(Schema.toStandardSchemaV1(ImportExportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOtoroshiJson: t.procedure
    .input(Schema.toStandardSchemaV1(ImportExportSchema))
    .output(Schema.toStandardSchemaV1(DoneSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScripts: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ScriptSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScripts: t.procedure
    .input(Schema.toStandardSchemaV1(ScriptSchema))
    .output(Schema.toStandardSchemaV1(ScriptSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScriptsCompile: t.procedure
    .input(Schema.toStandardSchemaV1(ScriptSchema))
    .output(Schema.toStandardSchemaV1(ScriptCompilationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScriptsScriptId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ScriptSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiScriptsScriptId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scriptId: Schema.String,
          code: Schema.Record(Schema.String, Schema.String).annotate({
            description: 'The code of the script',
            jsonSchemaExamples: [{ key: 'value' }],
          }),
          desc: Schema.Record(Schema.String, Schema.String).annotate({
            description: 'The description of the script',
            jsonSchemaExamples: [{ key: 'value' }],
          }),
          id: Schema.String.annotate({
            description: 'The id of the script',
            jsonSchemaExamples: ['a string value'],
          }),
          name: Schema.String.annotate({
            description: 'The name of the script',
            jsonSchemaExamples: ['a string value'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScriptSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiScriptsScriptId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiScriptsScriptId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String, body: PatchSchema })))
    .output(Schema.toStandardSchemaV1(ScriptSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServices: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ServiceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiServices: t.procedure
    .input(Schema.toStandardSchemaV1(ServiceSchema))
    .output(Schema.toStandardSchemaV1(ServiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiServicesServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          Canary: Schema.optionalKey(CanarySchema),
          additionalHeaders: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Specify headers that will be added to each client request. Useful to add authentication',
              jsonSchemaExamples: [{ key: 'value' }],
            }),
          ),
          api: Schema.optionalKey(ExposedApiSchema),
          authConfigRef: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A reference to a global auth module config',
              jsonSchemaExamples: ['a string value'],
            }),
          ),
          buildMode: Schema.Boolean.annotate({
            description: 'Display a construction page when a user try to use the service',
            jsonSchemaExamples: [true],
          }),
          chaosConfig: Schema.optionalKey(ChaosConfigSchema),
          clientConfig: Schema.optionalKey(ClientConfigSchema),
          clientValidatorRef: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A reference to validation authority',
              jsonSchemaExamples: ['a string value'],
            }),
          ),
          cors: Schema.optionalKey(CorsSettingsSchema),
          domain: Schema.String.annotate({
            description: 'The domain on which the service is available.',
            jsonSchemaExamples: ['a string value'],
          }),
          enabled: Schema.Boolean.annotate({
            description:
              'Activate or deactivate your service. Once disabled, users will get an error page saying the service does not exist',
            jsonSchemaExamples: [true],
          }),
          enforceSecureCommunication: Schema.Boolean.annotate({
            description:
              'When enabled, Otoroshi will try to exchange headers with downstream service to ensure no one else can use the service from outside',
            jsonSchemaExamples: [true],
          }),
          env: Schema.String.annotate({
            description:
              "The line on which the service is available. Based on that value, the name of the line will be appended to the subdomain. For line prod, nothing will be appended. For example, if the subdomain is 'foo' and line is 'preprod', then the exposed service will be available at 'foo.preprod.mydomain'",
            jsonSchemaExamples: ['a string value'],
          }),
          forceHttps: Schema.Boolean.annotate({
            description: 'Will force redirection to https:// if not present',
            jsonSchemaExamples: [true],
          }),
          groups: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: ['a string value'] }),
          ).annotate({
            description:
              'Each service descriptor is attached to groups. A group can have one or more services. Each API key is linked to a group and allow access to every service in the group',
            jsonSchemaExamples: [['a string value']],
          }),
          gzip: Schema.optionalKey(GzipSchema),
          headersVerification: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Specify headers that will be verified after routing.',
              jsonSchemaExamples: [{ key: 'value' }],
            }),
          ),
          healthCheck: Schema.optionalKey(HealthCheckSchema),
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A unique random string to identify your service',
            jsonSchemaExamples: ['110e8400-e29b-11d4-a716-446655440000'],
          }),
          ipFiltering: Schema.optionalKey(IpFilteringSchema),
          jwtVerifier: Schema.optionalKey(
            Schema.Union([LocalJwtVerifierSchema, RefJwtVerifierSchema]),
          ),
          localHost: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The host used localy, mainly localhost:xxxx',
              jsonSchemaExamples: ['a string value'],
            }),
          ),
          localScheme: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The scheme used localy, mainly http',
              jsonSchemaExamples: ['a string value'],
            }),
          ),
          maintenanceMode: Schema.Boolean.annotate({
            description: 'Display a maintainance page when a user try to use the service',
            jsonSchemaExamples: [true],
          }),
          matchingHeaders: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Specify headers that MUST be present on client request to route it. Useful to implement versioning',
              jsonSchemaExamples: [{ key: 'value' }],
            }),
          ),
          matchingRoot: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The root path on which the service is available',
              jsonSchemaExamples: ['a string value'],
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Just a bunch of random properties',
              jsonSchemaExamples: [{ key: 'value' }],
            }),
          ),
          name: Schema.String.annotate({
            description: 'The name of your service. Only for debug and human readability purposes',
            jsonSchemaExamples: ['a string value'],
          }),
          overrideHost: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Host header will be overriden with Host of the target',
              jsonSchemaExamples: [true],
            }),
          ),
          privateApp: Schema.Boolean.annotate({
            description:
              'When enabled, user will be allowed to use the service (UI) only if they are registered users of the private apps domain',
            jsonSchemaExamples: [true],
          }),
          privatePatterns: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['a string value'] }),
            ).annotate({
              description:
                'If you define a public pattern that is a little bit too much, you can make some of public URL private again',
            }),
          ),
          publicPatterns: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['a string value'] }),
            ).annotate({
              description:
                "By default, every services are private only and you'll need an API key to access it. However, if you want to expose a public UI, you can define one or more public patterns (regex) to allow access to anybody. For example if you want to allow anybody on any URL, just use '/.*'",
            }),
          ),
          redirectToLocal: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If you work locally with Otoroshi, you may want to use that feature to redirect one particuliar service to a local host. For example, you can relocate https://foo.preprod.bar.com to http://localhost:8080 to make some tests',
              jsonSchemaExamples: [true],
            }),
          ),
          redirection: Schema.optionalKey(RedirectionSettingsSchema),
          root: Schema.String.annotate({
            description:
              "Otoroshi will append this root to any target choosen. If the specified root is '/api/foo', then a request to https://yyyyyyy/bar will actually hit https://xxxxxxxxx/api/foo/bar",
            jsonSchemaExamples: ['a string value'],
          }),
          secComExcludedPatterns: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['a string value'] }),
            ).annotate({ description: 'URI patterns excluded from secured communications' }),
          ),
          secComSettings: Schema.optionalKey(
            Schema.Union([
              HSAlgoSettingsSchema,
              RSAlgoSettingsSchema,
              ESAlgoSettingsSchema,
              JWKSAlgoSettingsSchema,
            ]),
          ),
          sendOtoroshiHeadersBack: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, Otoroshi will send headers to consumer like request id, client latency, overhead, etc ...',
              jsonSchemaExamples: [true],
            }),
          ),
          statsdConfig: Schema.optionalKey(StatsdConfigSchema),
          subdomain: Schema.String.annotate({
            description: 'The subdomain on which the service is available',
            jsonSchemaExamples: ['a string value'],
          }),
          targets: Schema.Array(TargetSchema).annotate({
            description:
              'The list of target that Otoroshi will proxy and expose through the subdomain defined before. Otoroshi will do round-robin load balancing between all those targets with circuit breaker mecanism to avoid cascading failures',
          }),
          transformerRef: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A reference to a request transformer',
              jsonSchemaExamples: ['a string value'],
            }),
          ),
          userFacing: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'The fact that this service will be seen by users and cannot be impacted by the Snow Monkey',
              jsonSchemaExamples: [true],
            }),
          ),
          xForwardedHeaders: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Send X-Forwarded-* headers',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServicesServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiServicesServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String, body: PatchSchema })),
    )
    .output(Schema.toStandardSchemaV1(ServiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdApikeys: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ApiKeySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiServicesServiceIdApikeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          authorizedEntities: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: ['a string value'] }),
          ).annotate({
            description:
              'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
            jsonSchemaExamples: [['a string value']],
          }),
          clientId: Schema.String.annotate({
            description:
              'The unique id of the Api Key. Usually 16 random alpha numerical characters, but can be anything',
            jsonSchemaExamples: ['a string value'],
          }),
          clientName: Schema.String.annotate({
            description: 'The name of the api key, for humans ;-)',
            jsonSchemaExamples: ['a string value'],
          }),
          clientSecret: Schema.String.annotate({
            description:
              'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
            jsonSchemaExamples: ['a string value'],
          }),
          dailyQuota: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Authorized number of calls per day',
                jsonSchemaExamples: [123],
              }),
          ),
          enabled: Schema.Boolean.annotate({
            description:
              "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
            jsonSchemaExamples: [true],
          }),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Bunch of metadata for the key',
              jsonSchemaExamples: [{ key: 'value' }],
            }),
          ),
          monthlyQuota: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Authorized number of calls per month',
                jsonSchemaExamples: [123],
              }),
          ),
          throttlingQuota: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Authorized number of calls per second, measured on 10 seconds',
                jsonSchemaExamples: [123],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdApikeysClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, clientId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiServicesServiceIdApikeysClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          clientId: Schema.String,
          authorizedEntities: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: ['a string value'] }),
          ).annotate({
            description:
              'The group/service ids (prefixed by group_ or service_ on which the key is authorized',
            jsonSchemaExamples: [['a string value']],
          }),
          clientName: Schema.String.annotate({
            description: 'The name of the api key, for humans ;-)',
            jsonSchemaExamples: ['a string value'],
          }),
          clientSecret: Schema.String.annotate({
            description:
              'The secret of the Api Key. Usually 64 random alpha numerical characters, but can be anything',
            jsonSchemaExamples: ['a string value'],
          }),
          dailyQuota: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Authorized number of calls per day',
                jsonSchemaExamples: [123],
              }),
          ),
          enabled: Schema.Boolean.annotate({
            description:
              "Whether or not the key is enabled. If disabled, resources won't be available to calls using this key",
            jsonSchemaExamples: [true],
          }),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Bunch of metadata for the key',
              jsonSchemaExamples: [{ key: 'value' }],
            }),
          ),
          monthlyQuota: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Authorized number of calls per month',
                jsonSchemaExamples: [123],
              }),
          ),
          throttlingQuota: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Authorized number of calls per second, measured on 10 seconds',
                jsonSchemaExamples: [123],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServicesServiceIdApikeysClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, clientId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiServicesServiceIdApikeysClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, clientId: Schema.String, body: PatchSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdApikeysClientIdGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, clientId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdApikeysClientIdQuotas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, clientId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuotasSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServicesServiceIdApikeysClientIdQuotas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, clientId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuotasSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdTargets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TargetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiServicesServiceIdTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          host: Schema.String.check(
            Schema.isPattern(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ).annotate({
            description:
              'The host on which the HTTP call will be forwarded. Can be a domain name, or an IP address. Can also have a port',
            jsonSchemaExamples: ['www.google.com'],
          }),
          scheme: Schema.String.annotate({
            description: 'The protocol used for communication. Can be http or https',
            jsonSchemaExamples: ['a string value'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TargetSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServicesServiceIdTargets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TargetSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiServicesServiceIdTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String, body: PatchSchema })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TargetSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesServiceIdTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ErrorTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiServicesServiceIdTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          messages: Schema.Record(Schema.String, Schema.String).annotate({
            description: 'Map for custom messages',
            jsonSchemaExamples: [{ key: 'value' }],
          }),
          template40x: Schema.String.annotate({
            description: 'The html template for 40x errors',
            jsonSchemaExamples: ['a string value'],
          }),
          template50x: Schema.String.annotate({
            description: 'The html template for 50x errors',
            jsonSchemaExamples: ['a string value'],
          }),
          templateBuild: Schema.String.annotate({
            description: 'The html template for build page',
            jsonSchemaExamples: ['a string value'],
          }),
          templateMaintenance: Schema.String.annotate({
            description: 'The html template for maintenance page',
            jsonSchemaExamples: ['a string value'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ErrorTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiServicesServiceIdTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          messages: Schema.Record(Schema.String, Schema.String).annotate({
            description: 'Map for custom messages',
            jsonSchemaExamples: [{ key: 'value' }],
          }),
          template40x: Schema.String.annotate({
            description: 'The html template for 40x errors',
            jsonSchemaExamples: ['a string value'],
          }),
          template50x: Schema.String.annotate({
            description: 'The html template for 50x errors',
            jsonSchemaExamples: ['a string value'],
          }),
          templateBuild: Schema.String.annotate({
            description: 'The html template for build page',
            jsonSchemaExamples: ['a string value'],
          }),
          templateMaintenance: Schema.String.annotate({
            description: 'The html template for maintenance page',
            jsonSchemaExamples: ['a string value'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ErrorTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiServicesServiceIdTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSnowmonkeyStart: t.procedure.output(Schema.toStandardSchemaV1(DoneSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSnowmonkeyStop: t.procedure.output(Schema.toStandardSchemaV1(DoneSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSnowmonkeyConfig: t.procedure
    .output(Schema.toStandardSchemaV1(SnowMonkeyConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSnowmonkeyConfig: t.procedure
    .input(Schema.toStandardSchemaV1(GroupSchema))
    .output(Schema.toStandardSchemaV1(SnowMonkeyConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSnowmonkeyConfig: t.procedure
    .input(Schema.toStandardSchemaV1(GroupSchema))
    .output(Schema.toStandardSchemaV1(SnowMonkeyConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSnowmonkeyOutages: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(OutageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSnowmonkeyOutages: t.procedure
    .output(Schema.toStandardSchemaV1(DoneSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVerifiers: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(GlobalJwtVerifierSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiVerifiers: t.procedure
    .input(Schema.toStandardSchemaV1(GlobalJwtVerifierSchema))
    .output(Schema.toStandardSchemaV1(GlobalJwtVerifierSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVerifiersVerifierId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ verifierId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GlobalJwtVerifierSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiVerifiersVerifierId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            verifierId: Schema.String,
            algoSettings: Schema.Union([
              HSAlgoSettingsSchema,
              RSAlgoSettingsSchema,
              ESAlgoSettingsSchema,
              JWKSAlgoSettingsSchema,
            ]),
            desc: Schema.String.annotate({
              description: 'Verifier description',
              jsonSchemaExamples: ['a string value'],
            }),
            enabled: Schema.Boolean.annotate({
              description: 'Is it enabled',
              jsonSchemaExamples: [true],
            }),
            id: Schema.String.annotate({
              description: 'Verifier id',
              jsonSchemaExamples: ['a string value'],
            }),
            name: Schema.String.annotate({
              description: 'Verifier name',
              jsonSchemaExamples: ['a string value'],
            }),
            source: Schema.Union([InQueryParamSchema, InHeaderSchema, InCookieSchema]),
            strategy: Schema.Union([PassThroughSchema, SignSchema, TransformSchema]),
            strict: Schema.Boolean.annotate({
              description: 'Does it fail if JWT not found',
              jsonSchemaExamples: [true],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['type'].every((key) => key in input))),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalJwtVerifierSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiVerifiersVerifierId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ verifierId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiVerifiersVerifierId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ verifierId: Schema.String, body: PatchSchema })),
    )
    .output(Schema.toStandardSchemaV1(GlobalJwtVerifierSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
