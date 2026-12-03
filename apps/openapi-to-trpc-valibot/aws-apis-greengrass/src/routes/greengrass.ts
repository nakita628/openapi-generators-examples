import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ GroupId: v.string() }))
    .output(GetAssociatedRoleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassGroupsGroupIdRole: t.procedure
    .input(
      v.object({
        GroupId: v.string(),
        RoleArn: v.pipe(
          v.string(),
          v.description(
            'The ARN of the role you wish to associate with this group. The existence of the role is not validated.',
          ),
        ),
      }),
    )
    .output(AssociateRoleToGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassGroupsGroupIdRole: t.procedure
    .input(v.object({ GroupId: v.string() }))
    .output(DisassociateRoleFromGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassServicerole: t.procedure.output(GetServiceRoleForAccountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putGreengrassServicerole: t.procedure
    .input(
      v.object({
        RoleArn: v.pipe(
          v.string(),
          v.description('The ARN of the service role you wish to associate with your account.'),
        ),
      }),
    )
    .output(AssociateServiceRoleToAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassServicerole: t.procedure
    .output(DisassociateServiceRoleFromAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionConnectors: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListConnectorDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionConnectors: t.procedure
    .input(
      v.partial(
        v.object({
          InitialVersion: v.pipe(
            v.partial(
              v.object({
                Connectors: v.intersect([
                  ListOfConnectorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of references to connectors in this version, with their corresponding configuration settings.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Information about the connector definition version, which is a container for connectors.',
            ),
          ),
          Name: v.pipe(v.string(), v.description('The name of the connector definition.')),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('The key-value pair for the resource tag.'),
          ),
        }),
      ),
    )
    .output(CreateConnectorDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionConnectorsConnectorDefinitionIdVersions: t.procedure
    .input(
      v.object({
        ConnectorDefinitionId: v.string(),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListConnectorDefinitionVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionConnectorsConnectorDefinitionIdVersions: t.procedure
    .input(
      v.object({
        ConnectorDefinitionId: v.string(),
        Connectors: v.optional(
          v.pipe(
            v.array(ConnectorSchema),
            v.description(
              'A list of references to connectors in this version, with their corresponding configuration settings.',
            ),
          ),
        ),
      }),
    )
    .output(CreateConnectorDefinitionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionCores: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListCoreDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionCores: t.procedure
    .input(
      v.partial(
        v.object({
          InitialVersion: v.pipe(
            v.partial(
              v.object({
                Cores: v.intersect([
                  ListOfCoreSchema,
                  v.pipe(v.any(), v.description('A list of cores in the core definition version.')),
                ]),
              }),
            ),
            v.description('Information about a core definition version.'),
          ),
          Name: v.pipe(v.string(), v.description('The name of the core definition.')),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('The key-value pair for the resource tag.'),
          ),
        }),
      ),
    )
    .output(CreateCoreDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionCoresCoreDefinitionIdVersions: t.procedure
    .input(
      v.object({
        CoreDefinitionId: v.string(),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListCoreDefinitionVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionCoresCoreDefinitionIdVersions: t.procedure
    .input(
      v.object({
        CoreDefinitionId: v.string(),
        Cores: v.optional(
          v.pipe(
            v.array(CoreSchema),
            v.description('A list of cores in the core definition version.'),
          ),
        ),
      }),
    )
    .output(CreateCoreDefinitionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdDeployments: t.procedure
    .input(
      v.object({
        GroupId: v.string(),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassGroupsGroupIdDeployments: t.procedure
    .input(
      v.object({
        GroupId: v.string(),
        DeploymentId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the deployment if you wish to redeploy a previous deployment.',
            ),
          ),
        ),
        DeploymentType: v.pipe(
          v.picklist(['NewDeployment', 'Redeployment', 'ResetDeployment', 'ForceResetDeployment']),
          v.description(
            "The type of deployment. When used for ''CreateDeployment'', only ''NewDeployment'' and ''Redeployment'' are valid.",
          ),
        ),
        GroupVersionId: v.optional(
          v.pipe(v.string(), v.description('The ID of the group version to be deployed.')),
        ),
      }),
    )
    .output(CreateDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionDevices: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListDeviceDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionDevices: t.procedure
    .input(
      v.partial(
        v.object({
          InitialVersion: v.pipe(
            v.partial(
              v.object({
                Devices: v.intersect([
                  ListOfDeviceSchema,
                  v.pipe(v.any(), v.description('A list of devices in the definition version.')),
                ]),
              }),
            ),
            v.description('Information about a device definition version.'),
          ),
          Name: v.pipe(v.string(), v.description('The name of the device definition.')),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('The key-value pair for the resource tag.'),
          ),
        }),
      ),
    )
    .output(CreateDeviceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionDevicesDeviceDefinitionIdVersions: t.procedure
    .input(
      v.object({
        DeviceDefinitionId: v.string(),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListDeviceDefinitionVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionDevicesDeviceDefinitionIdVersions: t.procedure
    .input(
      v.object({
        DeviceDefinitionId: v.string(),
        Devices: v.optional(
          v.pipe(
            v.array(DeviceSchema),
            v.description('A list of devices in the definition version.'),
          ),
        ),
      }),
    )
    .output(CreateDeviceDefinitionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionFunctions: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListFunctionDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionFunctions: t.procedure
    .input(
      v.partial(
        v.object({
          InitialVersion: v.pipe(
            v.partial(
              v.object({
                DefaultConfig: v.intersect([
                  FunctionDefaultConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The default configuration that applies to all Lambda functions in this function definition version. Individual Lambda functions can override these settings.',
                    ),
                  ),
                ]),
                Functions: v.intersect([
                  ListOfFunctionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of Lambda functions in this function definition version.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Information about a function definition version.'),
          ),
          Name: v.pipe(v.string(), v.description('The name of the function definition.')),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('The key-value pair for the resource tag.'),
          ),
        }),
      ),
    )
    .output(CreateFunctionDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionFunctionsFunctionDefinitionIdVersions: t.procedure
    .input(
      v.object({
        FunctionDefinitionId: v.string(),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListFunctionDefinitionVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionFunctionsFunctionDefinitionIdVersions: t.procedure
    .input(
      v.object({
        FunctionDefinitionId: v.string(),
        DefaultConfig: v.optional(
          v.pipe(
            v.partial(v.object({ Execution: FunctionDefaultExecutionConfigSchema })),
            v.description(
              'The default configuration that applies to all Lambda functions in the group. Individual Lambda functions can override these settings.',
            ),
          ),
        ),
        Functions: v.optional(
          v.pipe(
            v.array(FunctionSchema),
            v.description('A list of Lambda functions in this function definition version.'),
          ),
        ),
      }),
    )
    .output(CreateFunctionDefinitionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroups: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassGroups: t.procedure
    .input(
      v.object({
        InitialVersion: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ConnectorDefinitionVersionArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the connector definition version for this group.'),
                  ),
                ]),
                CoreDefinitionVersionArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the core definition version for this group.'),
                  ),
                ]),
                DeviceDefinitionVersionArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the device definition version for this group.'),
                  ),
                ]),
                FunctionDefinitionVersionArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the function definition version for this group.'),
                  ),
                ]),
                LoggerDefinitionVersionArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the logger definition version for this group.'),
                  ),
                ]),
                ResourceDefinitionVersionArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the resource definition version for this group.'),
                  ),
                ]),
                SubscriptionDefinitionVersionArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the subscription definition version for this group.'),
                  ),
                ]),
              }),
            ),
            v.description('Information about a group version.'),
          ),
        ),
        Name: v.pipe(v.string(), v.description('The name of the group.')),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('The key-value pair for the resource tag.'),
          ),
        ),
      }),
    )
    .output(CreateGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdCertificateauthorities: t.procedure
    .input(v.object({ GroupId: v.string() }))
    .output(ListGroupCertificateAuthoritiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassGroupsGroupIdCertificateauthorities: t.procedure
    .input(v.object({ GroupId: v.string() }))
    .output(CreateGroupCertificateAuthorityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdVersions: t.procedure
    .input(
      v.object({
        GroupId: v.string(),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListGroupVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassGroupsGroupIdVersions: t.procedure
    .input(
      v.object({
        GroupId: v.string(),
        ConnectorDefinitionVersionArn: v.optional(
          v.pipe(
            v.string(),
            v.description('The ARN of the connector definition version for this group.'),
          ),
        ),
        CoreDefinitionVersionArn: v.optional(
          v.pipe(
            v.string(),
            v.description('The ARN of the core definition version for this group.'),
          ),
        ),
        DeviceDefinitionVersionArn: v.optional(
          v.pipe(
            v.string(),
            v.description('The ARN of the device definition version for this group.'),
          ),
        ),
        FunctionDefinitionVersionArn: v.optional(
          v.pipe(
            v.string(),
            v.description('The ARN of the function definition version for this group.'),
          ),
        ),
        LoggerDefinitionVersionArn: v.optional(
          v.pipe(
            v.string(),
            v.description('The ARN of the logger definition version for this group.'),
          ),
        ),
        ResourceDefinitionVersionArn: v.optional(
          v.pipe(
            v.string(),
            v.description('The ARN of the resource definition version for this group.'),
          ),
        ),
        SubscriptionDefinitionVersionArn: v.optional(
          v.pipe(
            v.string(),
            v.description('The ARN of the subscription definition version for this group.'),
          ),
        ),
      }),
    )
    .output(CreateGroupVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionLoggers: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListLoggerDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionLoggers: t.procedure
    .input(
      v.partial(
        v.object({
          InitialVersion: v.pipe(
            v.partial(
              v.object({
                Loggers: v.intersect([
                  ListOfLoggerSchema,
                  v.pipe(v.any(), v.description('A list of loggers.')),
                ]),
              }),
            ),
            v.description('Information about a logger definition version.'),
          ),
          Name: v.pipe(v.string(), v.description('The name of the logger definition.')),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('The key-value pair for the resource tag.'),
          ),
        }),
      ),
    )
    .output(CreateLoggerDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionLoggersLoggerDefinitionIdVersions: t.procedure
    .input(
      v.object({
        LoggerDefinitionId: v.string(),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListLoggerDefinitionVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionLoggersLoggerDefinitionIdVersions: t.procedure
    .input(
      v.object({
        LoggerDefinitionId: v.string(),
        Loggers: v.optional(v.pipe(v.array(LoggerSchema), v.description('A list of loggers.'))),
      }),
    )
    .output(CreateLoggerDefinitionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionResources: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListResourceDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionResources: t.procedure
    .input(
      v.partial(
        v.object({
          InitialVersion: v.pipe(
            v.partial(
              v.object({
                Resources: v.intersect([
                  ListOfResourceSchema,
                  v.pipe(v.any(), v.description('A list of resources.')),
                ]),
              }),
            ),
            v.description('Information about a resource definition version.'),
          ),
          Name: v.pipe(v.string(), v.description('The name of the resource definition.')),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('The key-value pair for the resource tag.'),
          ),
        }),
      ),
    )
    .output(CreateResourceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionResourcesResourceDefinitionIdVersions: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ResourceDefinitionId: v.string(),
      }),
    )
    .output(ListResourceDefinitionVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionResourcesResourceDefinitionIdVersions: t.procedure
    .input(
      v.object({
        ResourceDefinitionId: v.string(),
        Resources: v.optional(
          v.pipe(v.array(ResourceSchema), v.description('A list of resources.')),
        ),
      }),
    )
    .output(CreateResourceDefinitionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassUpdates: t.procedure
    .input(
      v.object({
        S3UrlSignerRole: v.pipe(
          v.string(),
          v.description(
            'The IAM Role that Greengrass will use to create pre-signed URLs pointing towards the update artifact.',
          ),
        ),
        SoftwareToUpdate: v.pipe(
          v.picklist(['core', 'ota_agent']),
          v.description('The piece of software on the Greengrass core that will be updated.'),
        ),
        UpdateAgentLogLevel: v.optional(
          v.pipe(
            v.picklist(['NONE', 'TRACE', 'DEBUG', 'VERBOSE', 'INFO', 'WARN', 'ERROR', 'FATAL']),
            v.description(
              'The minimum level of log statements that should be logged by the OTA Agent during an update.',
            ),
          ),
        ),
        UpdateTargets: v.pipe(
          v.array(StringSchema),
          v.description(
            'The ARNs of the targets (IoT things or IoT thing groups) that this update will be applied to.',
          ),
        ),
        UpdateTargetsArchitecture: v.pipe(
          v.picklist(['armv6l', 'armv7l', 'x86_64', 'aarch64']),
          v.description('The architecture of the cores which are the targets of an update.'),
        ),
        UpdateTargetsOperatingSystem: v.pipe(
          v.picklist(['ubuntu', 'raspbian', 'amazon_linux', 'openwrt']),
          v.description('The operating system of the cores which are the targets of an update.'),
        ),
      }),
    )
    .output(CreateSoftwareUpdateJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionSubscriptions: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListSubscriptionDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionSubscriptions: t.procedure
    .input(
      v.partial(
        v.object({
          InitialVersion: v.pipe(
            v.partial(
              v.object({
                Subscriptions: v.intersect([
                  ListOfSubscriptionSchema,
                  v.pipe(v.any(), v.description('A list of subscriptions.')),
                ]),
              }),
            ),
            v.description('Information about a subscription definition version.'),
          ),
          Name: v.pipe(v.string(), v.description('The name of the subscription definition.')),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('The key-value pair for the resource tag.'),
          ),
        }),
      ),
    )
    .output(CreateSubscriptionDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersions: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        SubscriptionDefinitionId: v.string(),
      }),
    )
    .output(ListSubscriptionDefinitionVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersions: t.procedure
    .input(
      v.object({
        SubscriptionDefinitionId: v.string(),
        Subscriptions: v.optional(
          v.pipe(v.array(SubscriptionSchema), v.description('A list of subscriptions.')),
        ),
      }),
    )
    .output(CreateSubscriptionDefinitionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionConnectorsConnectorDefinitionId: t.procedure
    .input(v.object({ ConnectorDefinitionId: v.string() }))
    .output(GetConnectorDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionConnectorsConnectorDefinitionId: t.procedure
    .input(
      v.object({
        ConnectorDefinitionId: v.string(),
        Name: v.optional(v.pipe(v.string(), v.description('The name of the definition.'))),
      }),
    )
    .output(UpdateConnectorDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionConnectorsConnectorDefinitionId: t.procedure
    .input(v.object({ ConnectorDefinitionId: v.string() }))
    .output(DeleteConnectorDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionCoresCoreDefinitionId: t.procedure
    .input(v.object({ CoreDefinitionId: v.string() }))
    .output(GetCoreDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionCoresCoreDefinitionId: t.procedure
    .input(
      v.object({
        CoreDefinitionId: v.string(),
        Name: v.optional(v.pipe(v.string(), v.description('The name of the definition.'))),
      }),
    )
    .output(UpdateCoreDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionCoresCoreDefinitionId: t.procedure
    .input(v.object({ CoreDefinitionId: v.string() }))
    .output(DeleteCoreDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionDevicesDeviceDefinitionId: t.procedure
    .input(v.object({ DeviceDefinitionId: v.string() }))
    .output(GetDeviceDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionDevicesDeviceDefinitionId: t.procedure
    .input(
      v.object({
        DeviceDefinitionId: v.string(),
        Name: v.optional(v.pipe(v.string(), v.description('The name of the definition.'))),
      }),
    )
    .output(UpdateDeviceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionDevicesDeviceDefinitionId: t.procedure
    .input(v.object({ DeviceDefinitionId: v.string() }))
    .output(DeleteDeviceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionFunctionsFunctionDefinitionId: t.procedure
    .input(v.object({ FunctionDefinitionId: v.string() }))
    .output(GetFunctionDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionFunctionsFunctionDefinitionId: t.procedure
    .input(
      v.object({
        FunctionDefinitionId: v.string(),
        Name: v.optional(v.pipe(v.string(), v.description('The name of the definition.'))),
      }),
    )
    .output(UpdateFunctionDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionFunctionsFunctionDefinitionId: t.procedure
    .input(v.object({ FunctionDefinitionId: v.string() }))
    .output(DeleteFunctionDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupId: t.procedure
    .input(v.object({ GroupId: v.string() }))
    .output(GetGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassGroupsGroupId: t.procedure
    .input(
      v.object({
        GroupId: v.string(),
        Name: v.optional(v.pipe(v.string(), v.description('The name of the definition.'))),
      }),
    )
    .output(UpdateGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassGroupsGroupId: t.procedure
    .input(v.object({ GroupId: v.string() }))
    .output(DeleteGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionLoggersLoggerDefinitionId: t.procedure
    .input(v.object({ LoggerDefinitionId: v.string() }))
    .output(GetLoggerDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionLoggersLoggerDefinitionId: t.procedure
    .input(
      v.object({
        LoggerDefinitionId: v.string(),
        Name: v.optional(v.pipe(v.string(), v.description('The name of the definition.'))),
      }),
    )
    .output(UpdateLoggerDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionLoggersLoggerDefinitionId: t.procedure
    .input(v.object({ LoggerDefinitionId: v.string() }))
    .output(DeleteLoggerDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionResourcesResourceDefinitionId: t.procedure
    .input(v.object({ ResourceDefinitionId: v.string() }))
    .output(GetResourceDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionResourcesResourceDefinitionId: t.procedure
    .input(
      v.object({
        ResourceDefinitionId: v.string(),
        Name: v.optional(v.pipe(v.string(), v.description('The name of the definition.'))),
      }),
    )
    .output(UpdateResourceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionResourcesResourceDefinitionId: t.procedure
    .input(v.object({ ResourceDefinitionId: v.string() }))
    .output(DeleteResourceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionSubscriptionsSubscriptionDefinitionId: t.procedure
    .input(v.object({ SubscriptionDefinitionId: v.string() }))
    .output(GetSubscriptionDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionSubscriptionsSubscriptionDefinitionId: t.procedure
    .input(
      v.object({
        SubscriptionDefinitionId: v.string(),
        Name: v.optional(v.pipe(v.string(), v.description('The name of the definition.'))),
      }),
    )
    .output(UpdateSubscriptionDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionSubscriptionsSubscriptionDefinitionId: t.procedure
    .input(v.object({ SubscriptionDefinitionId: v.string() }))
    .output(DeleteSubscriptionDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassBulkDeploymentsBulkDeploymentIdStatus: t.procedure
    .input(v.object({ BulkDeploymentId: v.string() }))
    .output(GetBulkDeploymentStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassThingsThingNameConnectivityInfo: t.procedure
    .input(v.object({ ThingName: v.string() }))
    .output(GetConnectivityInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassThingsThingNameConnectivityInfo: t.procedure
    .input(
      v.object({
        ThingName: v.string(),
        ConnectivityInfo: v.optional(
          v.pipe(v.array(ConnectivityInfoSchema), v.description('A list of connectivity info.')),
        ),
      }),
    )
    .output(UpdateConnectivityInfoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionId:
    t.procedure
      .input(
        v.object({
          ConnectorDefinitionId: v.string(),
          ConnectorDefinitionVersionId: v.string(),
          NextToken: v.optional(v.string()),
        }),
      )
      .output(GetConnectorDefinitionVersionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionId: t.procedure
    .input(v.object({ CoreDefinitionId: v.string(), CoreDefinitionVersionId: v.string() }))
    .output(GetCoreDefinitionVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatus: t.procedure
    .input(v.object({ DeploymentId: v.string(), GroupId: v.string() }))
    .output(GetDeploymentStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionId: t.procedure
    .input(
      v.object({
        DeviceDefinitionId: v.string(),
        DeviceDefinitionVersionId: v.string(),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(GetDeviceDefinitionVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionId:
    t.procedure
      .input(
        v.object({
          FunctionDefinitionId: v.string(),
          FunctionDefinitionVersionId: v.string(),
          NextToken: v.optional(v.string()),
        }),
      )
      .output(GetFunctionDefinitionVersionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityId: t.procedure
    .input(v.object({ CertificateAuthorityId: v.string(), GroupId: v.string() }))
    .output(GetGroupCertificateAuthorityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiry: t.procedure
    .input(v.object({ GroupId: v.string() }))
    .output(GetGroupCertificateConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiry: t.procedure
    .input(
      v.object({
        GroupId: v.string(),
        CertificateExpiryInMilliseconds: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The amount of time remaining before the certificate expires, in milliseconds.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateGroupCertificateConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdVersionsGroupVersionId: t.procedure
    .input(v.object({ GroupId: v.string(), GroupVersionId: v.string() }))
    .output(GetGroupVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionId: t.procedure
    .input(
      v.object({
        LoggerDefinitionId: v.string(),
        LoggerDefinitionVersionId: v.string(),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(GetLoggerDefinitionVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionId:
    t.procedure
      .input(
        v.object({ ResourceDefinitionId: v.string(), ResourceDefinitionVersionId: v.string() }),
      )
      .output(GetResourceDefinitionVersionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionId:
    t.procedure
      .input(
        v.object({
          NextToken: v.optional(v.string()),
          SubscriptionDefinitionId: v.string(),
          SubscriptionDefinitionVersionId: v.string(),
        }),
      )
      .output(GetSubscriptionDefinitionVersionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGreengrassThingsThingNameRuntimeconfig: t.procedure
    .input(v.object({ ThingName: v.string() }))
    .output(GetThingRuntimeConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassThingsThingNameRuntimeconfig: t.procedure
    .input(
      v.object({
        ThingName: v.string(),
        TelemetryConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Telemetry: v.intersect([
                  TelemetrySchema,
                  v.pipe(v.any(), v.description('Configure telemetry to be on or off.')),
                ]),
              }),
            ),
            v.description('Configuration settings for running telemetry.'),
          ),
        ),
      }),
    )
    .output(UpdateThingRuntimeConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassBulkDeploymentsBulkDeploymentIdDetailedReports: t.procedure
    .input(
      v.object({
        BulkDeploymentId: v.string(),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListBulkDeploymentDetailedReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassBulkDeployments: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListBulkDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassBulkDeployments: t.procedure
    .input(
      v.object({
        ExecutionRoleArn: v.pipe(
          v.string(),
          v.description(
            "The ARN of the execution role to associate with the bulk deployment operation. This IAM role must allow the ''greengrass:CreateDeployment'' action for all group versions that are listed in the input file. This IAM role must have access to the S3 bucket containing the input file.",
          ),
        ),
        InputFileUri: v.pipe(
          v.string(),
          v.description(
            "The URI of the input file contained in the S3 bucket. The execution role must have ''getObject'' permissions on this bucket to access the input file. The input file is a JSON-serialized, line delimited file with UTF-8 encoding that provides a list of group and version IDs and the deployment type. This file must be less than 100 MB. Currently, AWS IoT Greengrass supports only ''NewDeployment'' deployment types.",
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('The key-value pair for the resource tag.'),
          ),
        ),
      }),
    )
    .output(StartBulkDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassGroupsGroupIdDeploymentsReset: t.procedure
    .input(
      v.object({
        GroupId: v.string(),
        Force: v.optional(
          v.pipe(v.boolean(), v.description('If true, performs a best-effort only core reset.')),
        ),
      }),
    )
    .output(ResetDeploymentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassBulkDeploymentsBulkDeploymentIdStop: t.procedure
    .input(v.object({ BulkDeploymentId: v.string() }))
    .output(StopBulkDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
