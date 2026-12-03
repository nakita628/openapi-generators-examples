import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AssociateRoleToGroupResponseSchema,
  AssociateServiceRoleToAccountResponseSchema,
  ConnectivityInfoSchema,
  ConnectorSchema,
  CoreSchema,
  CreateConnectorDefinitionResponseSchema,
  CreateConnectorDefinitionVersionResponseSchema,
  CreateCoreDefinitionResponseSchema,
  CreateCoreDefinitionVersionResponseSchema,
  CreateDeploymentResponseSchema,
  CreateDeviceDefinitionResponseSchema,
  CreateDeviceDefinitionVersionResponseSchema,
  CreateFunctionDefinitionResponseSchema,
  CreateFunctionDefinitionVersionResponseSchema,
  CreateGroupCertificateAuthorityResponseSchema,
  CreateGroupResponseSchema,
  CreateGroupVersionResponseSchema,
  CreateLoggerDefinitionResponseSchema,
  CreateLoggerDefinitionVersionResponseSchema,
  CreateResourceDefinitionResponseSchema,
  CreateResourceDefinitionVersionResponseSchema,
  CreateSoftwareUpdateJobResponseSchema,
  CreateSubscriptionDefinitionResponseSchema,
  CreateSubscriptionDefinitionVersionResponseSchema,
  DeleteConnectorDefinitionResponseSchema,
  DeleteCoreDefinitionResponseSchema,
  DeleteDeviceDefinitionResponseSchema,
  DeleteFunctionDefinitionResponseSchema,
  DeleteGroupResponseSchema,
  DeleteLoggerDefinitionResponseSchema,
  DeleteResourceDefinitionResponseSchema,
  DeleteSubscriptionDefinitionResponseSchema,
  DeviceSchema,
  DisassociateRoleFromGroupResponseSchema,
  DisassociateServiceRoleFromAccountResponseSchema,
  FunctionDefaultConfigSchema,
  FunctionDefaultExecutionConfigSchema,
  FunctionSchema,
  GetAssociatedRoleResponseSchema,
  GetBulkDeploymentStatusResponseSchema,
  GetConnectivityInfoResponseSchema,
  GetConnectorDefinitionResponseSchema,
  GetConnectorDefinitionVersionResponseSchema,
  GetCoreDefinitionResponseSchema,
  GetCoreDefinitionVersionResponseSchema,
  GetDeploymentStatusResponseSchema,
  GetDeviceDefinitionResponseSchema,
  GetDeviceDefinitionVersionResponseSchema,
  GetFunctionDefinitionResponseSchema,
  GetFunctionDefinitionVersionResponseSchema,
  GetGroupCertificateAuthorityResponseSchema,
  GetGroupCertificateConfigurationResponseSchema,
  GetGroupResponseSchema,
  GetGroupVersionResponseSchema,
  GetLoggerDefinitionResponseSchema,
  GetLoggerDefinitionVersionResponseSchema,
  GetResourceDefinitionResponseSchema,
  GetResourceDefinitionVersionResponseSchema,
  GetServiceRoleForAccountResponseSchema,
  GetSubscriptionDefinitionResponseSchema,
  GetSubscriptionDefinitionVersionResponseSchema,
  GetThingRuntimeConfigurationResponseSchema,
  ListBulkDeploymentDetailedReportsResponseSchema,
  ListBulkDeploymentsResponseSchema,
  ListConnectorDefinitionVersionsResponseSchema,
  ListConnectorDefinitionsResponseSchema,
  ListCoreDefinitionVersionsResponseSchema,
  ListCoreDefinitionsResponseSchema,
  ListDeploymentsResponseSchema,
  ListDeviceDefinitionVersionsResponseSchema,
  ListDeviceDefinitionsResponseSchema,
  ListFunctionDefinitionVersionsResponseSchema,
  ListFunctionDefinitionsResponseSchema,
  ListGroupCertificateAuthoritiesResponseSchema,
  ListGroupVersionsResponseSchema,
  ListGroupsResponseSchema,
  ListLoggerDefinitionVersionsResponseSchema,
  ListLoggerDefinitionsResponseSchema,
  ListOfConnectorSchema,
  ListOfCoreSchema,
  ListOfDeviceSchema,
  ListOfFunctionSchema,
  ListOfLoggerSchema,
  ListOfResourceSchema,
  ListOfSubscriptionSchema,
  ListResourceDefinitionVersionsResponseSchema,
  ListResourceDefinitionsResponseSchema,
  ListSubscriptionDefinitionVersionsResponseSchema,
  ListSubscriptionDefinitionsResponseSchema,
  LoggerSchema,
  ResetDeploymentsResponseSchema,
  ResourceSchema,
  StartBulkDeploymentResponseSchema,
  StopBulkDeploymentResponseSchema,
  StringSchema,
  SubscriptionSchema,
  TelemetrySchema,
  UpdateConnectivityInfoResponseSchema,
  UpdateConnectorDefinitionResponseSchema,
  UpdateCoreDefinitionResponseSchema,
  UpdateDeviceDefinitionResponseSchema,
  UpdateFunctionDefinitionResponseSchema,
  UpdateGroupCertificateConfigurationResponseSchema,
  UpdateGroupResponseSchema,
  UpdateLoggerDefinitionResponseSchema,
  UpdateResourceDefinitionResponseSchema,
  UpdateSubscriptionDefinitionResponseSchema,
  UpdateThingRuntimeConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const greengrassRouter = t.router({
  getGreengrassGroupsGroupIdRole: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetAssociatedRoleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassGroupsGroupIdRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GroupId: Schema.String,
          RoleArn: Schema.String.annotate({
            description:
              'The ARN of the role you wish to associate with this group. The existence of the role is not validated.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociateRoleToGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassGroupsGroupIdRole: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DisassociateRoleFromGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassServicerole: t.procedure
    .output(Schema.toStandardSchemaV1(GetServiceRoleForAccountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassServicerole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RoleArn: Schema.String.annotate({
            description: 'The ARN of the service role you wish to associate with your account.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociateServiceRoleToAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassServicerole: t.procedure
    .output(Schema.toStandardSchemaV1(DisassociateServiceRoleFromAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionConnectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListConnectorDefinitionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionConnectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InitialVersion: Schema.optionalKey(
            Schema.Struct({
              Connectors: Schema.optionalKey(
                (() => {
                  const M0 = ListOfConnectorSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'A list of references to connectors in this version, with their corresponding configuration settings.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Information about the connector definition version, which is a container for connectors.',
            }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the connector definition.' }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: 'The key-value pair for the resource tag.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateConnectorDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionConnectorsConnectorDefinitionIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ConnectorDefinitionId: Schema.String,
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListConnectorDefinitionVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionConnectorsConnectorDefinitionIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ConnectorDefinitionId: Schema.String,
          Connectors: Schema.optionalKey(
            Schema.Array(ConnectorSchema).annotate({
              description:
                'A list of references to connectors in this version, with their corresponding configuration settings.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateConnectorDefinitionVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionCores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCoreDefinitionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionCores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InitialVersion: Schema.optionalKey(
            Schema.Struct({
              Cores: Schema.optionalKey(
                (() => {
                  const M0 = ListOfCoreSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'A list of cores in the core definition version.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Information about a core definition version.' }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the core definition.' }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: 'The key-value pair for the resource tag.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateCoreDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionCoresCoreDefinitionIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CoreDefinitionId: Schema.String,
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCoreDefinitionVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionCoresCoreDefinitionIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CoreDefinitionId: Schema.String,
          Cores: Schema.optionalKey(
            Schema.Array(CoreSchema).annotate({
              description: 'A list of cores in the core definition version.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateCoreDefinitionVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GroupId: Schema.String,
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDeploymentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassGroupsGroupIdDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GroupId: Schema.String,
          DeploymentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the deployment if you wish to redeploy a previous deployment.',
            }),
          ),
          DeploymentType: Schema.Literals([
            'NewDeployment',
            'Redeployment',
            'ResetDeployment',
            'ForceResetDeployment',
          ]).annotate({
            description:
              "The type of deployment. When used for ''CreateDeployment'', only ''NewDeployment'' and ''Redeployment'' are valid.",
          }),
          GroupVersionId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the group version to be deployed.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDeviceDefinitionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InitialVersion: Schema.optionalKey(
            Schema.Struct({
              Devices: Schema.optionalKey(
                (() => {
                  const M0 = ListOfDeviceSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'A list of devices in the definition version.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Information about a device definition version.' }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the device definition.' }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: 'The key-value pair for the resource tag.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateDeviceDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionDevicesDeviceDefinitionIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeviceDefinitionId: Schema.String,
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDeviceDefinitionVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionDevicesDeviceDefinitionIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeviceDefinitionId: Schema.String,
          Devices: Schema.optionalKey(
            Schema.Array(DeviceSchema).annotate({
              description: 'A list of devices in the definition version.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateDeviceDefinitionVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionFunctions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFunctionDefinitionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionFunctions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InitialVersion: Schema.optionalKey(
            Schema.Struct({
              DefaultConfig: Schema.optionalKey(
                (() => {
                  const M0 = FunctionDefaultConfigSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The default configuration that applies to all Lambda functions in this function definition version. Individual Lambda functions can override these settings.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              Functions: Schema.optionalKey(
                (() => {
                  const M0 = ListOfFunctionSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'A list of Lambda functions in this function definition version.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Information about a function definition version.' }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the function definition.' }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: 'The key-value pair for the resource tag.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateFunctionDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionFunctionsFunctionDefinitionIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FunctionDefinitionId: Schema.String,
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFunctionDefinitionVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionFunctionsFunctionDefinitionIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FunctionDefinitionId: Schema.String,
          DefaultConfig: Schema.optionalKey(
            Schema.Struct({
              Execution: Schema.optionalKey(FunctionDefaultExecutionConfigSchema),
            }).annotate({
              description:
                'The default configuration that applies to all Lambda functions in the group. Individual Lambda functions can override these settings.',
            }),
          ),
          Functions: Schema.optionalKey(
            Schema.Array(FunctionSchema).annotate({
              description: 'A list of Lambda functions in this function definition version.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateFunctionDefinitionVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListGroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InitialVersion: Schema.optionalKey(
            Schema.Struct({
              ConnectorDefinitionVersionArn: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The ARN of the connector definition version for this group.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              CoreDefinitionVersionArn: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The ARN of the core definition version for this group.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              DeviceDefinitionVersionArn: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The ARN of the device definition version for this group.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              FunctionDefinitionVersionArn: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The ARN of the function definition version for this group.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              LoggerDefinitionVersionArn: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The ARN of the logger definition version for this group.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              ResourceDefinitionVersionArn: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The ARN of the resource definition version for this group.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              SubscriptionDefinitionVersionArn: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The ARN of the subscription definition version for this group.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Information about a group version.' }),
          ),
          Name: Schema.String.annotate({ description: 'The name of the group.' }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: 'The key-value pair for the resource tag.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdCertificateauthorities: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListGroupCertificateAuthoritiesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassGroupsGroupIdCertificateauthorities: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })))
    .output(Schema.toStandardSchemaV1(CreateGroupCertificateAuthorityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GroupId: Schema.String,
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListGroupVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassGroupsGroupIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GroupId: Schema.String,
          ConnectorDefinitionVersionArn: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ARN of the connector definition version for this group.',
            }),
          ),
          CoreDefinitionVersionArn: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ARN of the core definition version for this group.',
            }),
          ),
          DeviceDefinitionVersionArn: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ARN of the device definition version for this group.',
            }),
          ),
          FunctionDefinitionVersionArn: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ARN of the function definition version for this group.',
            }),
          ),
          LoggerDefinitionVersionArn: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ARN of the logger definition version for this group.',
            }),
          ),
          ResourceDefinitionVersionArn: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ARN of the resource definition version for this group.',
            }),
          ),
          SubscriptionDefinitionVersionArn: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ARN of the subscription definition version for this group.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateGroupVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionLoggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLoggerDefinitionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionLoggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InitialVersion: Schema.optionalKey(
            Schema.Struct({
              Loggers: Schema.optionalKey(
                (() => {
                  const M0 = ListOfLoggerSchema
                  const M1 = Schema.Unknown.annotate({ description: 'A list of loggers.' })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Information about a logger definition version.' }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the logger definition.' }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: 'The key-value pair for the resource tag.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateLoggerDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionLoggersLoggerDefinitionIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoggerDefinitionId: Schema.String,
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLoggerDefinitionVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionLoggersLoggerDefinitionIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoggerDefinitionId: Schema.String,
          Loggers: Schema.optionalKey(
            Schema.Array(LoggerSchema).annotate({ description: 'A list of loggers.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateLoggerDefinitionVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResourceDefinitionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InitialVersion: Schema.optionalKey(
            Schema.Struct({
              Resources: Schema.optionalKey(
                (() => {
                  const M0 = ListOfResourceSchema
                  const M1 = Schema.Unknown.annotate({ description: 'A list of resources.' })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Information about a resource definition version.' }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the resource definition.' }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: 'The key-value pair for the resource tag.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateResourceDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionResourcesResourceDefinitionIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          ResourceDefinitionId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResourceDefinitionVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionResourcesResourceDefinitionIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceDefinitionId: Schema.String,
          Resources: Schema.optionalKey(
            Schema.Array(ResourceSchema).annotate({ description: 'A list of resources.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateResourceDefinitionVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassUpdates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          S3UrlSignerRole: Schema.String.annotate({
            description:
              'The IAM Role that Greengrass will use to create pre-signed URLs pointing towards the update artifact.',
          }),
          SoftwareToUpdate: Schema.Literals(['core', 'ota_agent']).annotate({
            description: 'The piece of software on the Greengrass core that will be updated.',
          }),
          UpdateAgentLogLevel: Schema.optionalKey(
            Schema.Literals([
              'NONE',
              'TRACE',
              'DEBUG',
              'VERBOSE',
              'INFO',
              'WARN',
              'ERROR',
              'FATAL',
            ]).annotate({
              description:
                'The minimum level of log statements that should be logged by the OTA Agent during an update.',
            }),
          ),
          UpdateTargets: Schema.Array(StringSchema).annotate({
            description:
              'The ARNs of the targets (IoT things or IoT thing groups) that this update will be applied to.',
          }),
          UpdateTargetsArchitecture: Schema.Literals([
            'armv6l',
            'armv7l',
            'x86_64',
            'aarch64',
          ]).annotate({
            description: 'The architecture of the cores which are the targets of an update.',
          }),
          UpdateTargetsOperatingSystem: Schema.Literals([
            'ubuntu',
            'raspbian',
            'amazon_linux',
            'openwrt',
          ]).annotate({
            description: 'The operating system of the cores which are the targets of an update.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateSoftwareUpdateJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSubscriptionDefinitionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InitialVersion: Schema.optionalKey(
            Schema.Struct({
              Subscriptions: Schema.optionalKey(
                (() => {
                  const M0 = ListOfSubscriptionSchema
                  const M1 = Schema.Unknown.annotate({ description: 'A list of subscriptions.' })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Information about a subscription definition version.' }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the subscription definition.' }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: 'The key-value pair for the resource tag.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateSubscriptionDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          SubscriptionDefinitionId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSubscriptionDefinitionVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SubscriptionDefinitionId: Schema.String,
          Subscriptions: Schema.optionalKey(
            Schema.Array(SubscriptionSchema).annotate({ description: 'A list of subscriptions.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateSubscriptionDefinitionVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionConnectorsConnectorDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ConnectorDefinitionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetConnectorDefinitionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionConnectorsConnectorDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ConnectorDefinitionId: Schema.String,
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the definition.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateConnectorDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionConnectorsConnectorDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ConnectorDefinitionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteConnectorDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionCoresCoreDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ CoreDefinitionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetCoreDefinitionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionCoresCoreDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CoreDefinitionId: Schema.String,
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the definition.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateCoreDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionCoresCoreDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ CoreDefinitionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteCoreDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionDevicesDeviceDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ DeviceDefinitionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetDeviceDefinitionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionDevicesDeviceDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeviceDefinitionId: Schema.String,
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the definition.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateDeviceDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionDevicesDeviceDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ DeviceDefinitionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteDeviceDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionFunctionsFunctionDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ FunctionDefinitionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetFunctionDefinitionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionFunctionsFunctionDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FunctionDefinitionId: Schema.String,
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the definition.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateFunctionDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionFunctionsFunctionDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ FunctionDefinitionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteFunctionDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GroupId: Schema.String,
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the definition.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassGroupsGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionLoggersLoggerDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ LoggerDefinitionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetLoggerDefinitionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionLoggersLoggerDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoggerDefinitionId: Schema.String,
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the definition.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateLoggerDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionLoggersLoggerDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ LoggerDefinitionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteLoggerDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionResourcesResourceDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ResourceDefinitionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetResourceDefinitionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionResourcesResourceDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceDefinitionId: Schema.String,
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the definition.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateResourceDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionResourcesResourceDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ResourceDefinitionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteResourceDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionSubscriptionsSubscriptionDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ SubscriptionDefinitionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetSubscriptionDefinitionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionSubscriptionsSubscriptionDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SubscriptionDefinitionId: Schema.String,
          Name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the definition.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateSubscriptionDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionSubscriptionsSubscriptionDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ SubscriptionDefinitionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteSubscriptionDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassBulkDeploymentsBulkDeploymentIdStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ BulkDeploymentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetBulkDeploymentStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassThingsThingNameConnectivityInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ThingName: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetConnectivityInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassThingsThingNameConnectivityInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ThingName: Schema.String,
          ConnectivityInfo: Schema.optionalKey(
            Schema.Array(ConnectivityInfoSchema).annotate({
              description: 'A list of connectivity info.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateConnectivityInfoResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            ConnectorDefinitionId: Schema.String,
            ConnectorDefinitionVersionId: Schema.String,
            NextToken: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(GetConnectorDefinitionVersionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ CoreDefinitionId: Schema.String, CoreDefinitionVersionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCoreDefinitionVersionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ DeploymentId: Schema.String, GroupId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDeploymentStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeviceDefinitionId: Schema.String,
          DeviceDefinitionVersionId: Schema.String,
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDeviceDefinitionVersionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            FunctionDefinitionId: Schema.String,
            FunctionDefinitionVersionId: Schema.String,
            NextToken: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(GetFunctionDefinitionVersionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ CertificateAuthorityId: Schema.String, GroupId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetGroupCertificateAuthorityResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetGroupCertificateConfigurationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GroupId: Schema.String,
          CertificateExpiryInMilliseconds: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The amount of time remaining before the certificate expires, in milliseconds.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateGroupCertificateConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdVersionsGroupVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ GroupId: Schema.String, GroupVersionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetGroupVersionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoggerDefinitionId: Schema.String,
          LoggerDefinitionVersionId: Schema.String,
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLoggerDefinitionVersionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            ResourceDefinitionId: Schema.String,
            ResourceDefinitionVersionId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(GetResourceDefinitionVersionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            NextToken: Schema.optionalKey(Schema.String),
            SubscriptionDefinitionId: Schema.String,
            SubscriptionDefinitionVersionId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(GetSubscriptionDefinitionVersionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGreengrassThingsThingNameRuntimeconfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ThingName: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetThingRuntimeConfigurationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassThingsThingNameRuntimeconfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ThingName: Schema.String,
          TelemetryConfiguration: Schema.optionalKey(
            Schema.Struct({
              Telemetry: Schema.optionalKey(
                (() => {
                  const M0 = TelemetrySchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Configure telemetry to be on or off.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Configuration settings for running telemetry.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateThingRuntimeConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassBulkDeploymentsBulkDeploymentIdDetailedReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BulkDeploymentId: Schema.String,
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBulkDeploymentDetailedReportsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassBulkDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBulkDeploymentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassBulkDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ExecutionRoleArn: Schema.String.annotate({
            description:
              "The ARN of the execution role to associate with the bulk deployment operation. This IAM role must allow the ''greengrass:CreateDeployment'' action for all group versions that are listed in the input file. This IAM role must have access to the S3 bucket containing the input file.",
          }),
          InputFileUri: Schema.String.annotate({
            description:
              "The URI of the input file contained in the S3 bucket. The execution role must have ''getObject'' permissions on this bucket to access the input file. The input file is a JSON-serialized, line delimited file with UTF-8 encoding that provides a list of group and version IDs and the deployment type. This file must be less than 100 MB. Currently, AWS IoT Greengrass supports only ''NewDeployment'' deployment types.",
          }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: 'The key-value pair for the resource tag.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartBulkDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassGroupsGroupIdDeploymentsReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GroupId: Schema.String,
          Force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, performs a best-effort only core reset.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResetDeploymentsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassBulkDeploymentsBulkDeploymentIdStop: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ BulkDeploymentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(StopBulkDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
