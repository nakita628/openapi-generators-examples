import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ GroupId: z.string() }))
    .output(GetAssociatedRoleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassGroupsGroupIdRole: t.procedure
    .input(
      z.object({
        GroupId: z.string(),
        RoleArn: z
          .string()
          .meta({
            description:
              'The ARN of the role you wish to associate with this group. The existence of the role is not validated.',
          }),
      }),
    )
    .output(AssociateRoleToGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassGroupsGroupIdRole: t.procedure
    .input(z.object({ GroupId: z.string() }))
    .output(DisassociateRoleFromGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassServicerole: t.procedure.output(GetServiceRoleForAccountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putGreengrassServicerole: t.procedure
    .input(
      z.object({
        RoleArn: z
          .string()
          .meta({
            description: 'The ARN of the service role you wish to associate with your account.',
          }),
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
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListConnectorDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionConnectors: t.procedure
    .input(
      z.object({
        InitialVersion: z
          .object({
            Connectors: z
              .intersection(
                ListOfConnectorSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of references to connectors in this version, with their corresponding configuration settings.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Information about the connector definition version, which is a container for connectors.',
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({ description: 'The name of the connector definition.' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'The key-value pair for the resource tag.' })
          .exactOptional(),
      }),
    )
    .output(CreateConnectorDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionConnectorsConnectorDefinitionIdVersions: t.procedure
    .input(
      z.object({
        ConnectorDefinitionId: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListConnectorDefinitionVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionConnectorsConnectorDefinitionIdVersions: t.procedure
    .input(
      z.object({
        ConnectorDefinitionId: z.string(),
        Connectors: z
          .array(ConnectorSchema)
          .meta({
            description:
              'A list of references to connectors in this version, with their corresponding configuration settings.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateConnectorDefinitionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionCores: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListCoreDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionCores: t.procedure
    .input(
      z.object({
        InitialVersion: z
          .object({
            Cores: z
              .intersection(
                ListOfCoreSchema,
                z.any().meta({ description: 'A list of cores in the core definition version.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a core definition version.' })
          .exactOptional(),
        Name: z.string().meta({ description: 'The name of the core definition.' }).exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'The key-value pair for the resource tag.' })
          .exactOptional(),
      }),
    )
    .output(CreateCoreDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionCoresCoreDefinitionIdVersions: t.procedure
    .input(
      z.object({
        CoreDefinitionId: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListCoreDefinitionVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionCoresCoreDefinitionIdVersions: t.procedure
    .input(
      z.object({
        CoreDefinitionId: z.string(),
        Cores: z
          .array(CoreSchema)
          .meta({ description: 'A list of cores in the core definition version.' })
          .exactOptional(),
      }),
    )
    .output(CreateCoreDefinitionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdDeployments: t.procedure
    .input(
      z.object({
        GroupId: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassGroupsGroupIdDeployments: t.procedure
    .input(
      z.object({
        GroupId: z.string(),
        DeploymentId: z
          .string()
          .meta({
            description: 'The ID of the deployment if you wish to redeploy a previous deployment.',
          })
          .exactOptional(),
        DeploymentType: z
          .enum(['NewDeployment', 'Redeployment', 'ResetDeployment', 'ForceResetDeployment'])
          .meta({
            description:
              "The type of deployment. When used for ''CreateDeployment'', only ''NewDeployment'' and ''Redeployment'' are valid.",
          }),
        GroupVersionId: z
          .string()
          .meta({ description: 'The ID of the group version to be deployed.' })
          .exactOptional(),
      }),
    )
    .output(CreateDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionDevices: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListDeviceDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionDevices: t.procedure
    .input(
      z.object({
        InitialVersion: z
          .object({
            Devices: z
              .intersection(
                ListOfDeviceSchema,
                z.any().meta({ description: 'A list of devices in the definition version.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a device definition version.' })
          .exactOptional(),
        Name: z
          .string()
          .meta({ description: 'The name of the device definition.' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'The key-value pair for the resource tag.' })
          .exactOptional(),
      }),
    )
    .output(CreateDeviceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionDevicesDeviceDefinitionIdVersions: t.procedure
    .input(
      z.object({
        DeviceDefinitionId: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListDeviceDefinitionVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionDevicesDeviceDefinitionIdVersions: t.procedure
    .input(
      z.object({
        DeviceDefinitionId: z.string(),
        Devices: z
          .array(DeviceSchema)
          .meta({ description: 'A list of devices in the definition version.' })
          .exactOptional(),
      }),
    )
    .output(CreateDeviceDefinitionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionFunctions: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListFunctionDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionFunctions: t.procedure
    .input(
      z.object({
        InitialVersion: z
          .object({
            DefaultConfig: z
              .intersection(
                FunctionDefaultConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The default configuration that applies to all Lambda functions in this function definition version. Individual Lambda functions can override these settings.',
                  }),
              )
              .exactOptional(),
            Functions: z
              .intersection(
                ListOfFunctionSchema,
                z
                  .any()
                  .meta({
                    description: 'A list of Lambda functions in this function definition version.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a function definition version.' })
          .exactOptional(),
        Name: z
          .string()
          .meta({ description: 'The name of the function definition.' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'The key-value pair for the resource tag.' })
          .exactOptional(),
      }),
    )
    .output(CreateFunctionDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionFunctionsFunctionDefinitionIdVersions: t.procedure
    .input(
      z.object({
        FunctionDefinitionId: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListFunctionDefinitionVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionFunctionsFunctionDefinitionIdVersions: t.procedure
    .input(
      z.object({
        FunctionDefinitionId: z.string(),
        DefaultConfig: z
          .object({ Execution: FunctionDefaultExecutionConfigSchema.exactOptional() })
          .meta({
            description:
              'The default configuration that applies to all Lambda functions in the group. Individual Lambda functions can override these settings.',
          })
          .exactOptional(),
        Functions: z
          .array(FunctionSchema)
          .meta({ description: 'A list of Lambda functions in this function definition version.' })
          .exactOptional(),
      }),
    )
    .output(CreateFunctionDefinitionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroups: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassGroups: t.procedure
    .input(
      z.object({
        InitialVersion: z
          .object({
            ConnectorDefinitionVersionArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the connector definition version for this group.',
                  }),
              )
              .exactOptional(),
            CoreDefinitionVersionArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({ description: 'The ARN of the core definition version for this group.' }),
              )
              .exactOptional(),
            DeviceDefinitionVersionArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the device definition version for this group.',
                  }),
              )
              .exactOptional(),
            FunctionDefinitionVersionArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the function definition version for this group.',
                  }),
              )
              .exactOptional(),
            LoggerDefinitionVersionArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the logger definition version for this group.',
                  }),
              )
              .exactOptional(),
            ResourceDefinitionVersionArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the resource definition version for this group.',
                  }),
              )
              .exactOptional(),
            SubscriptionDefinitionVersionArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the subscription definition version for this group.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a group version.' })
          .exactOptional(),
        Name: z.string().meta({ description: 'The name of the group.' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'The key-value pair for the resource tag.' })
          .exactOptional(),
      }),
    )
    .output(CreateGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdCertificateauthorities: t.procedure
    .input(z.object({ GroupId: z.string() }))
    .output(ListGroupCertificateAuthoritiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassGroupsGroupIdCertificateauthorities: t.procedure
    .input(z.object({ GroupId: z.string() }))
    .output(CreateGroupCertificateAuthorityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdVersions: t.procedure
    .input(
      z.object({
        GroupId: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListGroupVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassGroupsGroupIdVersions: t.procedure
    .input(
      z.object({
        GroupId: z.string(),
        ConnectorDefinitionVersionArn: z
          .string()
          .meta({ description: 'The ARN of the connector definition version for this group.' })
          .exactOptional(),
        CoreDefinitionVersionArn: z
          .string()
          .meta({ description: 'The ARN of the core definition version for this group.' })
          .exactOptional(),
        DeviceDefinitionVersionArn: z
          .string()
          .meta({ description: 'The ARN of the device definition version for this group.' })
          .exactOptional(),
        FunctionDefinitionVersionArn: z
          .string()
          .meta({ description: 'The ARN of the function definition version for this group.' })
          .exactOptional(),
        LoggerDefinitionVersionArn: z
          .string()
          .meta({ description: 'The ARN of the logger definition version for this group.' })
          .exactOptional(),
        ResourceDefinitionVersionArn: z
          .string()
          .meta({ description: 'The ARN of the resource definition version for this group.' })
          .exactOptional(),
        SubscriptionDefinitionVersionArn: z
          .string()
          .meta({ description: 'The ARN of the subscription definition version for this group.' })
          .exactOptional(),
      }),
    )
    .output(CreateGroupVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionLoggers: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListLoggerDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionLoggers: t.procedure
    .input(
      z.object({
        InitialVersion: z
          .object({
            Loggers: z
              .intersection(ListOfLoggerSchema, z.any().meta({ description: 'A list of loggers.' }))
              .exactOptional(),
          })
          .meta({ description: 'Information about a logger definition version.' })
          .exactOptional(),
        Name: z
          .string()
          .meta({ description: 'The name of the logger definition.' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'The key-value pair for the resource tag.' })
          .exactOptional(),
      }),
    )
    .output(CreateLoggerDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionLoggersLoggerDefinitionIdVersions: t.procedure
    .input(
      z.object({
        LoggerDefinitionId: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListLoggerDefinitionVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionLoggersLoggerDefinitionIdVersions: t.procedure
    .input(
      z.object({
        LoggerDefinitionId: z.string(),
        Loggers: z.array(LoggerSchema).meta({ description: 'A list of loggers.' }).exactOptional(),
      }),
    )
    .output(CreateLoggerDefinitionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionResources: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListResourceDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionResources: t.procedure
    .input(
      z.object({
        InitialVersion: z
          .object({
            Resources: z
              .intersection(
                ListOfResourceSchema,
                z.any().meta({ description: 'A list of resources.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a resource definition version.' })
          .exactOptional(),
        Name: z
          .string()
          .meta({ description: 'The name of the resource definition.' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'The key-value pair for the resource tag.' })
          .exactOptional(),
      }),
    )
    .output(CreateResourceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionResourcesResourceDefinitionIdVersions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceDefinitionId: z.string(),
      }),
    )
    .output(ListResourceDefinitionVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionResourcesResourceDefinitionIdVersions: t.procedure
    .input(
      z.object({
        ResourceDefinitionId: z.string(),
        Resources: z
          .array(ResourceSchema)
          .meta({ description: 'A list of resources.' })
          .exactOptional(),
      }),
    )
    .output(CreateResourceDefinitionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassUpdates: t.procedure
    .input(
      z.object({
        S3UrlSignerRole: z
          .string()
          .meta({
            description:
              'The IAM Role that Greengrass will use to create pre-signed URLs pointing towards the update artifact.',
          }),
        SoftwareToUpdate: z
          .enum(['core', 'ota_agent'])
          .meta({
            description: 'The piece of software on the Greengrass core that will be updated.',
          }),
        UpdateAgentLogLevel: z
          .enum(['NONE', 'TRACE', 'DEBUG', 'VERBOSE', 'INFO', 'WARN', 'ERROR', 'FATAL'])
          .meta({
            description:
              'The minimum level of log statements that should be logged by the OTA Agent during an update.',
          })
          .exactOptional(),
        UpdateTargets: z
          .array(StringSchema)
          .meta({
            description:
              'The ARNs of the targets (IoT things or IoT thing groups) that this update will be applied to.',
          }),
        UpdateTargetsArchitecture: z
          .enum(['armv6l', 'armv7l', 'x86_64', 'aarch64'])
          .meta({
            description: 'The architecture of the cores which are the targets of an update.',
          }),
        UpdateTargetsOperatingSystem: z
          .enum(['ubuntu', 'raspbian', 'amazon_linux', 'openwrt'])
          .meta({
            description: 'The operating system of the cores which are the targets of an update.',
          }),
      }),
    )
    .output(CreateSoftwareUpdateJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionSubscriptions: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListSubscriptionDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionSubscriptions: t.procedure
    .input(
      z.object({
        InitialVersion: z
          .object({
            Subscriptions: z
              .intersection(
                ListOfSubscriptionSchema,
                z.any().meta({ description: 'A list of subscriptions.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a subscription definition version.' })
          .exactOptional(),
        Name: z
          .string()
          .meta({ description: 'The name of the subscription definition.' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'The key-value pair for the resource tag.' })
          .exactOptional(),
      }),
    )
    .output(CreateSubscriptionDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SubscriptionDefinitionId: z.string(),
      }),
    )
    .output(ListSubscriptionDefinitionVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersions: t.procedure
    .input(
      z.object({
        SubscriptionDefinitionId: z.string(),
        Subscriptions: z
          .array(SubscriptionSchema)
          .meta({ description: 'A list of subscriptions.' })
          .exactOptional(),
      }),
    )
    .output(CreateSubscriptionDefinitionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionConnectorsConnectorDefinitionId: t.procedure
    .input(z.object({ ConnectorDefinitionId: z.string() }))
    .output(GetConnectorDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionConnectorsConnectorDefinitionId: t.procedure
    .input(
      z.object({
        ConnectorDefinitionId: z.string(),
        Name: z.string().meta({ description: 'The name of the definition.' }).exactOptional(),
      }),
    )
    .output(UpdateConnectorDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionConnectorsConnectorDefinitionId: t.procedure
    .input(z.object({ ConnectorDefinitionId: z.string() }))
    .output(DeleteConnectorDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionCoresCoreDefinitionId: t.procedure
    .input(z.object({ CoreDefinitionId: z.string() }))
    .output(GetCoreDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionCoresCoreDefinitionId: t.procedure
    .input(
      z.object({
        CoreDefinitionId: z.string(),
        Name: z.string().meta({ description: 'The name of the definition.' }).exactOptional(),
      }),
    )
    .output(UpdateCoreDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionCoresCoreDefinitionId: t.procedure
    .input(z.object({ CoreDefinitionId: z.string() }))
    .output(DeleteCoreDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionDevicesDeviceDefinitionId: t.procedure
    .input(z.object({ DeviceDefinitionId: z.string() }))
    .output(GetDeviceDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionDevicesDeviceDefinitionId: t.procedure
    .input(
      z.object({
        DeviceDefinitionId: z.string(),
        Name: z.string().meta({ description: 'The name of the definition.' }).exactOptional(),
      }),
    )
    .output(UpdateDeviceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionDevicesDeviceDefinitionId: t.procedure
    .input(z.object({ DeviceDefinitionId: z.string() }))
    .output(DeleteDeviceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionFunctionsFunctionDefinitionId: t.procedure
    .input(z.object({ FunctionDefinitionId: z.string() }))
    .output(GetFunctionDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionFunctionsFunctionDefinitionId: t.procedure
    .input(
      z.object({
        FunctionDefinitionId: z.string(),
        Name: z.string().meta({ description: 'The name of the definition.' }).exactOptional(),
      }),
    )
    .output(UpdateFunctionDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionFunctionsFunctionDefinitionId: t.procedure
    .input(z.object({ FunctionDefinitionId: z.string() }))
    .output(DeleteFunctionDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupId: t.procedure
    .input(z.object({ GroupId: z.string() }))
    .output(GetGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassGroupsGroupId: t.procedure
    .input(
      z.object({
        GroupId: z.string(),
        Name: z.string().meta({ description: 'The name of the definition.' }).exactOptional(),
      }),
    )
    .output(UpdateGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassGroupsGroupId: t.procedure
    .input(z.object({ GroupId: z.string() }))
    .output(DeleteGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionLoggersLoggerDefinitionId: t.procedure
    .input(z.object({ LoggerDefinitionId: z.string() }))
    .output(GetLoggerDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionLoggersLoggerDefinitionId: t.procedure
    .input(
      z.object({
        LoggerDefinitionId: z.string(),
        Name: z.string().meta({ description: 'The name of the definition.' }).exactOptional(),
      }),
    )
    .output(UpdateLoggerDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionLoggersLoggerDefinitionId: t.procedure
    .input(z.object({ LoggerDefinitionId: z.string() }))
    .output(DeleteLoggerDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionResourcesResourceDefinitionId: t.procedure
    .input(z.object({ ResourceDefinitionId: z.string() }))
    .output(GetResourceDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionResourcesResourceDefinitionId: t.procedure
    .input(
      z.object({
        ResourceDefinitionId: z.string(),
        Name: z.string().meta({ description: 'The name of the definition.' }).exactOptional(),
      }),
    )
    .output(UpdateResourceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionResourcesResourceDefinitionId: t.procedure
    .input(z.object({ ResourceDefinitionId: z.string() }))
    .output(DeleteResourceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionSubscriptionsSubscriptionDefinitionId: t.procedure
    .input(z.object({ SubscriptionDefinitionId: z.string() }))
    .output(GetSubscriptionDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassDefinitionSubscriptionsSubscriptionDefinitionId: t.procedure
    .input(
      z.object({
        SubscriptionDefinitionId: z.string(),
        Name: z.string().meta({ description: 'The name of the definition.' }).exactOptional(),
      }),
    )
    .output(UpdateSubscriptionDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassDefinitionSubscriptionsSubscriptionDefinitionId: t.procedure
    .input(z.object({ SubscriptionDefinitionId: z.string() }))
    .output(DeleteSubscriptionDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassBulkDeploymentsBulkDeploymentIdStatus: t.procedure
    .input(z.object({ BulkDeploymentId: z.string() }))
    .output(GetBulkDeploymentStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassThingsThingNameConnectivityInfo: t.procedure
    .input(z.object({ ThingName: z.string() }))
    .output(GetConnectivityInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassThingsThingNameConnectivityInfo: t.procedure
    .input(
      z.object({
        ThingName: z.string(),
        ConnectivityInfo: z
          .array(ConnectivityInfoSchema)
          .meta({ description: 'A list of connectivity info.' })
          .exactOptional(),
      }),
    )
    .output(UpdateConnectivityInfoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionId:
    t.procedure
      .input(
        z.object({
          ConnectorDefinitionId: z.string(),
          ConnectorDefinitionVersionId: z.string(),
          NextToken: z.string().exactOptional(),
        }),
      )
      .output(GetConnectorDefinitionVersionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionId: t.procedure
    .input(z.object({ CoreDefinitionId: z.string(), CoreDefinitionVersionId: z.string() }))
    .output(GetCoreDefinitionVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatus: t.procedure
    .input(z.object({ DeploymentId: z.string(), GroupId: z.string() }))
    .output(GetDeploymentStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionId: t.procedure
    .input(
      z.object({
        DeviceDefinitionId: z.string(),
        DeviceDefinitionVersionId: z.string(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(GetDeviceDefinitionVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionId:
    t.procedure
      .input(
        z.object({
          FunctionDefinitionId: z.string(),
          FunctionDefinitionVersionId: z.string(),
          NextToken: z.string().exactOptional(),
        }),
      )
      .output(GetFunctionDefinitionVersionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityId: t.procedure
    .input(z.object({ CertificateAuthorityId: z.string(), GroupId: z.string() }))
    .output(GetGroupCertificateAuthorityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiry: t.procedure
    .input(z.object({ GroupId: z.string() }))
    .output(GetGroupCertificateConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiry: t.procedure
    .input(
      z.object({
        GroupId: z.string(),
        CertificateExpiryInMilliseconds: z
          .string()
          .meta({
            description:
              'The amount of time remaining before the certificate expires, in milliseconds.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateGroupCertificateConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassGroupsGroupIdVersionsGroupVersionId: t.procedure
    .input(z.object({ GroupId: z.string(), GroupVersionId: z.string() }))
    .output(GetGroupVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionId: t.procedure
    .input(
      z.object({
        LoggerDefinitionId: z.string(),
        LoggerDefinitionVersionId: z.string(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(GetLoggerDefinitionVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionId:
    t.procedure
      .input(
        z.object({ ResourceDefinitionId: z.string(), ResourceDefinitionVersionId: z.string() }),
      )
      .output(GetResourceDefinitionVersionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionId:
    t.procedure
      .input(
        z.object({
          NextToken: z.string().exactOptional(),
          SubscriptionDefinitionId: z.string(),
          SubscriptionDefinitionVersionId: z.string(),
        }),
      )
      .output(GetSubscriptionDefinitionVersionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGreengrassThingsThingNameRuntimeconfig: t.procedure
    .input(z.object({ ThingName: z.string() }))
    .output(GetThingRuntimeConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassThingsThingNameRuntimeconfig: t.procedure
    .input(
      z.object({
        ThingName: z.string(),
        TelemetryConfiguration: z
          .object({
            Telemetry: z
              .intersection(
                TelemetrySchema,
                z.any().meta({ description: 'Configure telemetry to be on or off.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration settings for running telemetry.' })
          .exactOptional(),
      }),
    )
    .output(UpdateThingRuntimeConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassBulkDeploymentsBulkDeploymentIdDetailedReports: t.procedure
    .input(
      z.object({
        BulkDeploymentId: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListBulkDeploymentDetailedReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassBulkDeployments: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListBulkDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassBulkDeployments: t.procedure
    .input(
      z.object({
        ExecutionRoleArn: z
          .string()
          .meta({
            description:
              "The ARN of the execution role to associate with the bulk deployment operation. This IAM role must allow the ''greengrass:CreateDeployment'' action for all group versions that are listed in the input file. This IAM role must have access to the S3 bucket containing the input file.",
          }),
        InputFileUri: z
          .string()
          .meta({
            description:
              "The URI of the input file contained in the S3 bucket. The execution role must have ''getObject'' permissions on this bucket to access the input file. The input file is a JSON-serialized, line delimited file with UTF-8 encoding that provides a list of group and version IDs and the deployment type. This file must be less than 100 MB. Currently, AWS IoT Greengrass supports only ''NewDeployment'' deployment types.",
          }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'The key-value pair for the resource tag.' })
          .exactOptional(),
      }),
    )
    .output(StartBulkDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassGroupsGroupIdDeploymentsReset: t.procedure
    .input(
      z.object({
        GroupId: z.string(),
        Force: z
          .boolean()
          .meta({ description: 'If true, performs a best-effort only core reset.' })
          .exactOptional(),
      }),
    )
    .output(ResetDeploymentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassBulkDeploymentsBulkDeploymentIdStop: t.procedure
    .input(z.object({ BulkDeploymentId: z.string() }))
    .output(StopBulkDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
