import { oc } from '@orpc/contract'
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
  ListTagsForResourceResponseSchema,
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
} from './components'

export const contract = {
  getGreengrassGroupsGroupIdRole: oc
    .route({
      method: 'GET',
      path: '/greengrass/groups/{GroupId}/role',
      description: 'Retrieves the role associated with a particular group.',
      successDescription: 'Success',
    })
    .input(z.object({ GroupId: z.string() }))
    .output(GetAssociatedRoleResponseSchema),
  putGreengrassGroupsGroupIdRole: oc
    .route({
      method: 'PUT',
      path: '/greengrass/groups/{GroupId}/role',
      description:
        "Associates a role with a group. Your Greengrass core will use the role to access AWS cloud services. The role's permissions should allow Greengrass core Lambda functions to perform actions against the cloud.",
      successDescription: 'Success',
    })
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
    .output(AssociateRoleToGroupResponseSchema),
  deleteGreengrassGroupsGroupIdRole: oc
    .route({
      method: 'DELETE',
      path: '/greengrass/groups/{GroupId}/role',
      description: 'Disassociates the role from a group.',
      successDescription: 'Success',
    })
    .input(z.object({ GroupId: z.string() }))
    .output(DisassociateRoleFromGroupResponseSchema),
  getGreengrassServicerole: oc
    .route({
      method: 'GET',
      path: '/greengrass/servicerole',
      description: 'Retrieves the service role that is attached to your account.',
      successDescription: 'Success',
    })
    .output(GetServiceRoleForAccountResponseSchema),
  putGreengrassServicerole: oc
    .route({
      method: 'PUT',
      path: '/greengrass/servicerole',
      description:
        "Associates a role with your account. AWS IoT Greengrass will use the role to access your Lambda functions and AWS IoT resources. This is necessary for deployments to succeed. The role must have at least minimum permissions in the policy ''AWSGreengrassResourceAccessRolePolicy''.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        RoleArn: z
          .string()
          .meta({
            description: 'The ARN of the service role you wish to associate with your account.',
          }),
      }),
    )
    .output(AssociateServiceRoleToAccountResponseSchema),
  deleteGreengrassServicerole: oc
    .route({
      method: 'DELETE',
      path: '/greengrass/servicerole',
      description:
        'Disassociates the service role from your account. Without a service role, deployments will not work.',
      successDescription: 'Success',
    })
    .output(DisassociateServiceRoleFromAccountResponseSchema),
  getGreengrassDefinitionConnectors: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/connectors',
      description: 'Retrieves a list of connector definitions.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListConnectorDefinitionsResponseSchema),
  postGreengrassDefinitionConnectors: oc
    .route({
      method: 'POST',
      path: '/greengrass/definition/connectors',
      description:
        "Creates a connector definition. You may provide the initial version of the connector definition now or use ''CreateConnectorDefinitionVersion'' at a later time.",
      successDescription: 'Success',
    })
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
    .output(CreateConnectorDefinitionResponseSchema),
  getGreengrassDefinitionConnectorsConnectorDefinitionIdVersions: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/connectors/{ConnectorDefinitionId}/versions',
      description:
        'Lists the versions of a connector definition, which are containers for connectors. Connectors run on the Greengrass core and contain built-in integration with local infrastructure, device protocols, AWS, and other cloud services.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ConnectorDefinitionId: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListConnectorDefinitionVersionsResponseSchema),
  postGreengrassDefinitionConnectorsConnectorDefinitionIdVersions: oc
    .route({
      method: 'POST',
      path: '/greengrass/definition/connectors/{ConnectorDefinitionId}/versions',
      description: 'Creates a version of a connector definition which has already been defined.',
      successDescription: 'Success',
    })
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
    .output(CreateConnectorDefinitionVersionResponseSchema),
  getGreengrassDefinitionCores: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/cores',
      description: 'Retrieves a list of core definitions.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListCoreDefinitionsResponseSchema),
  postGreengrassDefinitionCores: oc
    .route({
      method: 'POST',
      path: '/greengrass/definition/cores',
      description:
        "Creates a core definition. You may provide the initial version of the core definition now or use ''CreateCoreDefinitionVersion'' at a later time. Greengrass groups must each contain exactly one Greengrass core.",
      successDescription: 'Success',
    })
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
    .output(CreateCoreDefinitionResponseSchema),
  getGreengrassDefinitionCoresCoreDefinitionIdVersions: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/cores/{CoreDefinitionId}/versions',
      description: 'Lists the versions of a core definition.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        CoreDefinitionId: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListCoreDefinitionVersionsResponseSchema),
  postGreengrassDefinitionCoresCoreDefinitionIdVersions: oc
    .route({
      method: 'POST',
      path: '/greengrass/definition/cores/{CoreDefinitionId}/versions',
      description:
        'Creates a version of a core definition that has already been defined. Greengrass groups must each contain exactly one Greengrass core.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        CoreDefinitionId: z.string(),
        Cores: z
          .array(CoreSchema)
          .meta({ description: 'A list of cores in the core definition version.' })
          .exactOptional(),
      }),
    )
    .output(CreateCoreDefinitionVersionResponseSchema),
  getGreengrassGroupsGroupIdDeployments: oc
    .route({
      method: 'GET',
      path: '/greengrass/groups/{GroupId}/deployments',
      description: 'Returns a history of deployments for the group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        GroupId: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListDeploymentsResponseSchema),
  postGreengrassGroupsGroupIdDeployments: oc
    .route({
      method: 'POST',
      path: '/greengrass/groups/{GroupId}/deployments',
      description:
        "Creates a deployment. ''CreateDeployment'' requests are idempotent with respect to the ''X-Amzn-Client-Token'' token and the request parameters.",
      successDescription: 'Success',
    })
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
    .output(CreateDeploymentResponseSchema),
  getGreengrassDefinitionDevices: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/devices',
      description: 'Retrieves a list of device definitions.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListDeviceDefinitionsResponseSchema),
  postGreengrassDefinitionDevices: oc
    .route({
      method: 'POST',
      path: '/greengrass/definition/devices',
      description:
        "Creates a device definition. You may provide the initial version of the device definition now or use ''CreateDeviceDefinitionVersion'' at a later time.",
      successDescription: 'Success',
    })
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
    .output(CreateDeviceDefinitionResponseSchema),
  getGreengrassDefinitionDevicesDeviceDefinitionIdVersions: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/devices/{DeviceDefinitionId}/versions',
      description: 'Lists the versions of a device definition.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DeviceDefinitionId: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListDeviceDefinitionVersionsResponseSchema),
  postGreengrassDefinitionDevicesDeviceDefinitionIdVersions: oc
    .route({
      method: 'POST',
      path: '/greengrass/definition/devices/{DeviceDefinitionId}/versions',
      description: 'Creates a version of a device definition that has already been defined.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DeviceDefinitionId: z.string(),
        Devices: z
          .array(DeviceSchema)
          .meta({ description: 'A list of devices in the definition version.' })
          .exactOptional(),
      }),
    )
    .output(CreateDeviceDefinitionVersionResponseSchema),
  getGreengrassDefinitionFunctions: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/functions',
      description: 'Retrieves a list of Lambda function definitions.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListFunctionDefinitionsResponseSchema),
  postGreengrassDefinitionFunctions: oc
    .route({
      method: 'POST',
      path: '/greengrass/definition/functions',
      description:
        "Creates a Lambda function definition which contains a list of Lambda functions and their configurations to be used in a group. You can create an initial version of the definition by providing a list of Lambda functions and their configurations now, or use ''CreateFunctionDefinitionVersion'' later.",
      successDescription: 'Success',
    })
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
    .output(CreateFunctionDefinitionResponseSchema),
  getGreengrassDefinitionFunctionsFunctionDefinitionIdVersions: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/functions/{FunctionDefinitionId}/versions',
      description: 'Lists the versions of a Lambda function definition.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        FunctionDefinitionId: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListFunctionDefinitionVersionsResponseSchema),
  postGreengrassDefinitionFunctionsFunctionDefinitionIdVersions: oc
    .route({
      method: 'POST',
      path: '/greengrass/definition/functions/{FunctionDefinitionId}/versions',
      description:
        'Creates a version of a Lambda function definition that has already been defined.',
      successDescription: 'Success',
    })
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
    .output(CreateFunctionDefinitionVersionResponseSchema),
  getGreengrassGroups: oc
    .route({
      method: 'GET',
      path: '/greengrass/groups',
      description: 'Retrieves a list of groups.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListGroupsResponseSchema),
  postGreengrassGroups: oc
    .route({
      method: 'POST',
      path: '/greengrass/groups',
      description:
        "Creates a group. You may provide the initial version of the group or use ''CreateGroupVersion'' at a later time. Tip: You can use the ''gg_group_setup'' package (https://github.com/awslabs/aws-greengrass-group-setup) as a library or command-line application to create and deploy Greengrass groups.",
      successDescription: 'Success',
    })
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
    .output(CreateGroupResponseSchema),
  getGreengrassGroupsGroupIdCertificateauthorities: oc
    .route({
      method: 'GET',
      path: '/greengrass/groups/{GroupId}/certificateauthorities',
      description: 'Retrieves the current CAs for a group.',
      successDescription: 'Success',
    })
    .input(z.object({ GroupId: z.string() }))
    .output(ListGroupCertificateAuthoritiesResponseSchema),
  postGreengrassGroupsGroupIdCertificateauthorities: oc
    .route({
      method: 'POST',
      path: '/greengrass/groups/{GroupId}/certificateauthorities',
      description:
        'Creates a CA for the group. If a CA already exists, it will rotate the existing CA.',
      successDescription: 'Success',
    })
    .input(z.object({ GroupId: z.string() }))
    .output(CreateGroupCertificateAuthorityResponseSchema),
  getGreengrassGroupsGroupIdVersions: oc
    .route({
      method: 'GET',
      path: '/greengrass/groups/{GroupId}/versions',
      description: 'Lists the versions of a group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        GroupId: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListGroupVersionsResponseSchema),
  postGreengrassGroupsGroupIdVersions: oc
    .route({
      method: 'POST',
      path: '/greengrass/groups/{GroupId}/versions',
      description: 'Creates a version of a group which has already been defined.',
      successDescription: 'Success',
    })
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
    .output(CreateGroupVersionResponseSchema),
  getGreengrassDefinitionLoggers: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/loggers',
      description: 'Retrieves a list of logger definitions.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListLoggerDefinitionsResponseSchema),
  postGreengrassDefinitionLoggers: oc
    .route({
      method: 'POST',
      path: '/greengrass/definition/loggers',
      description:
        "Creates a logger definition. You may provide the initial version of the logger definition now or use ''CreateLoggerDefinitionVersion'' at a later time.",
      successDescription: 'Success',
    })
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
    .output(CreateLoggerDefinitionResponseSchema),
  getGreengrassDefinitionLoggersLoggerDefinitionIdVersions: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/loggers/{LoggerDefinitionId}/versions',
      description: 'Lists the versions of a logger definition.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        LoggerDefinitionId: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListLoggerDefinitionVersionsResponseSchema),
  postGreengrassDefinitionLoggersLoggerDefinitionIdVersions: oc
    .route({
      method: 'POST',
      path: '/greengrass/definition/loggers/{LoggerDefinitionId}/versions',
      description: 'Creates a version of a logger definition that has already been defined.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        LoggerDefinitionId: z.string(),
        Loggers: z.array(LoggerSchema).meta({ description: 'A list of loggers.' }).exactOptional(),
      }),
    )
    .output(CreateLoggerDefinitionVersionResponseSchema),
  getGreengrassDefinitionResources: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/resources',
      description: 'Retrieves a list of resource definitions.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListResourceDefinitionsResponseSchema),
  postGreengrassDefinitionResources: oc
    .route({
      method: 'POST',
      path: '/greengrass/definition/resources',
      description:
        "Creates a resource definition which contains a list of resources to be used in a group. You can create an initial version of the definition by providing a list of resources now, or use ''CreateResourceDefinitionVersion'' later.",
      successDescription: 'Success',
    })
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
    .output(CreateResourceDefinitionResponseSchema),
  getGreengrassDefinitionResourcesResourceDefinitionIdVersions: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/resources/{ResourceDefinitionId}/versions',
      description: 'Lists the versions of a resource definition.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceDefinitionId: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListResourceDefinitionVersionsResponseSchema),
  postGreengrassDefinitionResourcesResourceDefinitionIdVersions: oc
    .route({
      method: 'POST',
      path: '/greengrass/definition/resources/{ResourceDefinitionId}/versions',
      description: 'Creates a version of a resource definition that has already been defined.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceDefinitionId: z.string(),
        Resources: z
          .array(ResourceSchema)
          .meta({ description: 'A list of resources.' })
          .exactOptional(),
      }),
    )
    .output(CreateResourceDefinitionVersionResponseSchema),
  postGreengrassUpdates: oc
    .route({
      method: 'POST',
      path: '/greengrass/updates',
      description:
        'Creates a software update for a core or group of cores (specified as an IoT thing group.) Use this to update the OTA Agent as well as the Greengrass core software. It makes use of the IoT Jobs feature which provides additional commands to manage a Greengrass core software update job.',
      successDescription: 'Success',
    })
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
    .output(CreateSoftwareUpdateJobResponseSchema),
  getGreengrassDefinitionSubscriptions: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/subscriptions',
      description: 'Retrieves a list of subscription definitions.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListSubscriptionDefinitionsResponseSchema),
  postGreengrassDefinitionSubscriptions: oc
    .route({
      method: 'POST',
      path: '/greengrass/definition/subscriptions',
      description:
        "Creates a subscription definition. You may provide the initial version of the subscription definition now or use ''CreateSubscriptionDefinitionVersion'' at a later time.",
      successDescription: 'Success',
    })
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
    .output(CreateSubscriptionDefinitionResponseSchema),
  getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersions: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}/versions',
      description: 'Lists the versions of a subscription definition.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SubscriptionDefinitionId: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListSubscriptionDefinitionVersionsResponseSchema),
  postGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersions: oc
    .route({
      method: 'POST',
      path: '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}/versions',
      description: 'Creates a version of a subscription definition which has already been defined.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SubscriptionDefinitionId: z.string(),
        Subscriptions: z
          .array(SubscriptionSchema)
          .meta({ description: 'A list of subscriptions.' })
          .exactOptional(),
      }),
    )
    .output(CreateSubscriptionDefinitionVersionResponseSchema),
  getGreengrassDefinitionConnectorsConnectorDefinitionId: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/connectors/{ConnectorDefinitionId}',
      description: 'Retrieves information about a connector definition.',
      successDescription: 'Success',
    })
    .input(z.object({ ConnectorDefinitionId: z.string() }))
    .output(GetConnectorDefinitionResponseSchema),
  putGreengrassDefinitionConnectorsConnectorDefinitionId: oc
    .route({
      method: 'PUT',
      path: '/greengrass/definition/connectors/{ConnectorDefinitionId}',
      description: 'Updates a connector definition.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ConnectorDefinitionId: z.string(),
        Name: z.string().meta({ description: 'The name of the definition.' }).exactOptional(),
      }),
    )
    .output(UpdateConnectorDefinitionResponseSchema),
  deleteGreengrassDefinitionConnectorsConnectorDefinitionId: oc
    .route({
      method: 'DELETE',
      path: '/greengrass/definition/connectors/{ConnectorDefinitionId}',
      description: 'Deletes a connector definition.',
      successDescription: 'Success',
    })
    .input(z.object({ ConnectorDefinitionId: z.string() }))
    .output(DeleteConnectorDefinitionResponseSchema),
  getGreengrassDefinitionCoresCoreDefinitionId: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/cores/{CoreDefinitionId}',
      description: 'Retrieves information about a core definition version.',
      successDescription: 'Success',
    })
    .input(z.object({ CoreDefinitionId: z.string() }))
    .output(GetCoreDefinitionResponseSchema),
  putGreengrassDefinitionCoresCoreDefinitionId: oc
    .route({
      method: 'PUT',
      path: '/greengrass/definition/cores/{CoreDefinitionId}',
      description: 'Updates a core definition.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        CoreDefinitionId: z.string(),
        Name: z.string().meta({ description: 'The name of the definition.' }).exactOptional(),
      }),
    )
    .output(UpdateCoreDefinitionResponseSchema),
  deleteGreengrassDefinitionCoresCoreDefinitionId: oc
    .route({
      method: 'DELETE',
      path: '/greengrass/definition/cores/{CoreDefinitionId}',
      description: 'Deletes a core definition.',
      successDescription: 'Success',
    })
    .input(z.object({ CoreDefinitionId: z.string() }))
    .output(DeleteCoreDefinitionResponseSchema),
  getGreengrassDefinitionDevicesDeviceDefinitionId: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/devices/{DeviceDefinitionId}',
      description: 'Retrieves information about a device definition.',
      successDescription: 'Success',
    })
    .input(z.object({ DeviceDefinitionId: z.string() }))
    .output(GetDeviceDefinitionResponseSchema),
  putGreengrassDefinitionDevicesDeviceDefinitionId: oc
    .route({
      method: 'PUT',
      path: '/greengrass/definition/devices/{DeviceDefinitionId}',
      description: 'Updates a device definition.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DeviceDefinitionId: z.string(),
        Name: z.string().meta({ description: 'The name of the definition.' }).exactOptional(),
      }),
    )
    .output(UpdateDeviceDefinitionResponseSchema),
  deleteGreengrassDefinitionDevicesDeviceDefinitionId: oc
    .route({
      method: 'DELETE',
      path: '/greengrass/definition/devices/{DeviceDefinitionId}',
      description: 'Deletes a device definition.',
      successDescription: 'Success',
    })
    .input(z.object({ DeviceDefinitionId: z.string() }))
    .output(DeleteDeviceDefinitionResponseSchema),
  getGreengrassDefinitionFunctionsFunctionDefinitionId: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/functions/{FunctionDefinitionId}',
      description:
        'Retrieves information about a Lambda function definition, including its creation time and latest version.',
      successDescription: 'Success',
    })
    .input(z.object({ FunctionDefinitionId: z.string() }))
    .output(GetFunctionDefinitionResponseSchema),
  putGreengrassDefinitionFunctionsFunctionDefinitionId: oc
    .route({
      method: 'PUT',
      path: '/greengrass/definition/functions/{FunctionDefinitionId}',
      description: 'Updates a Lambda function definition.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        FunctionDefinitionId: z.string(),
        Name: z.string().meta({ description: 'The name of the definition.' }).exactOptional(),
      }),
    )
    .output(UpdateFunctionDefinitionResponseSchema),
  deleteGreengrassDefinitionFunctionsFunctionDefinitionId: oc
    .route({
      method: 'DELETE',
      path: '/greengrass/definition/functions/{FunctionDefinitionId}',
      description: 'Deletes a Lambda function definition.',
      successDescription: 'Success',
    })
    .input(z.object({ FunctionDefinitionId: z.string() }))
    .output(DeleteFunctionDefinitionResponseSchema),
  getGreengrassGroupsGroupId: oc
    .route({
      method: 'GET',
      path: '/greengrass/groups/{GroupId}',
      description: 'Retrieves information about a group.',
      successDescription: 'Success',
    })
    .input(z.object({ GroupId: z.string() }))
    .output(GetGroupResponseSchema),
  putGreengrassGroupsGroupId: oc
    .route({
      method: 'PUT',
      path: '/greengrass/groups/{GroupId}',
      description: 'Updates a group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        GroupId: z.string(),
        Name: z.string().meta({ description: 'The name of the definition.' }).exactOptional(),
      }),
    )
    .output(UpdateGroupResponseSchema),
  deleteGreengrassGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/greengrass/groups/{GroupId}',
      description: 'Deletes a group.',
      successDescription: 'Success',
    })
    .input(z.object({ GroupId: z.string() }))
    .output(DeleteGroupResponseSchema),
  getGreengrassDefinitionLoggersLoggerDefinitionId: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/loggers/{LoggerDefinitionId}',
      description: 'Retrieves information about a logger definition.',
      successDescription: 'Success',
    })
    .input(z.object({ LoggerDefinitionId: z.string() }))
    .output(GetLoggerDefinitionResponseSchema),
  putGreengrassDefinitionLoggersLoggerDefinitionId: oc
    .route({
      method: 'PUT',
      path: '/greengrass/definition/loggers/{LoggerDefinitionId}',
      description: 'Updates a logger definition.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        LoggerDefinitionId: z.string(),
        Name: z.string().meta({ description: 'The name of the definition.' }).exactOptional(),
      }),
    )
    .output(UpdateLoggerDefinitionResponseSchema),
  deleteGreengrassDefinitionLoggersLoggerDefinitionId: oc
    .route({
      method: 'DELETE',
      path: '/greengrass/definition/loggers/{LoggerDefinitionId}',
      description: 'Deletes a logger definition.',
      successDescription: 'Success',
    })
    .input(z.object({ LoggerDefinitionId: z.string() }))
    .output(DeleteLoggerDefinitionResponseSchema),
  getGreengrassDefinitionResourcesResourceDefinitionId: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/resources/{ResourceDefinitionId}',
      description:
        'Retrieves information about a resource definition, including its creation time and latest version.',
      successDescription: 'Success',
    })
    .input(z.object({ ResourceDefinitionId: z.string() }))
    .output(GetResourceDefinitionResponseSchema),
  putGreengrassDefinitionResourcesResourceDefinitionId: oc
    .route({
      method: 'PUT',
      path: '/greengrass/definition/resources/{ResourceDefinitionId}',
      description: 'Updates a resource definition.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceDefinitionId: z.string(),
        Name: z.string().meta({ description: 'The name of the definition.' }).exactOptional(),
      }),
    )
    .output(UpdateResourceDefinitionResponseSchema),
  deleteGreengrassDefinitionResourcesResourceDefinitionId: oc
    .route({
      method: 'DELETE',
      path: '/greengrass/definition/resources/{ResourceDefinitionId}',
      description: 'Deletes a resource definition.',
      successDescription: 'Success',
    })
    .input(z.object({ ResourceDefinitionId: z.string() }))
    .output(DeleteResourceDefinitionResponseSchema),
  getGreengrassDefinitionSubscriptionsSubscriptionDefinitionId: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}',
      description: 'Retrieves information about a subscription definition.',
      successDescription: 'Success',
    })
    .input(z.object({ SubscriptionDefinitionId: z.string() }))
    .output(GetSubscriptionDefinitionResponseSchema),
  putGreengrassDefinitionSubscriptionsSubscriptionDefinitionId: oc
    .route({
      method: 'PUT',
      path: '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}',
      description: 'Updates a subscription definition.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SubscriptionDefinitionId: z.string(),
        Name: z.string().meta({ description: 'The name of the definition.' }).exactOptional(),
      }),
    )
    .output(UpdateSubscriptionDefinitionResponseSchema),
  deleteGreengrassDefinitionSubscriptionsSubscriptionDefinitionId: oc
    .route({
      method: 'DELETE',
      path: '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}',
      description: 'Deletes a subscription definition.',
      successDescription: 'Success',
    })
    .input(z.object({ SubscriptionDefinitionId: z.string() }))
    .output(DeleteSubscriptionDefinitionResponseSchema),
  getGreengrassBulkDeploymentsBulkDeploymentIdStatus: oc
    .route({
      method: 'GET',
      path: '/greengrass/bulk/deployments/{BulkDeploymentId}/status',
      description: 'Returns the status of a bulk deployment.',
      successDescription: 'Success',
    })
    .input(z.object({ BulkDeploymentId: z.string() }))
    .output(GetBulkDeploymentStatusResponseSchema),
  getGreengrassThingsThingNameConnectivityInfo: oc
    .route({
      method: 'GET',
      path: '/greengrass/things/{ThingName}/connectivityInfo',
      description: 'Retrieves the connectivity information for a core.',
      successDescription: 'Success',
    })
    .input(z.object({ ThingName: z.string() }))
    .output(GetConnectivityInfoResponseSchema),
  putGreengrassThingsThingNameConnectivityInfo: oc
    .route({
      method: 'PUT',
      path: '/greengrass/things/{ThingName}/connectivityInfo',
      description:
        'Updates the connectivity information for the core. Any devices that belong to the group which has this core will receive this information in order to find the location of the core and connect to it.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ThingName: z.string(),
        ConnectivityInfo: z
          .array(ConnectivityInfoSchema)
          .meta({ description: 'A list of connectivity info.' })
          .exactOptional(),
      }),
    )
    .output(UpdateConnectivityInfoResponseSchema),
  getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionId: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/connectors/{ConnectorDefinitionId}/versions/{ConnectorDefinitionVersionId}',
      description:
        'Retrieves information about a connector definition version, including the connectors that the version contains. Connectors are prebuilt modules that interact with local infrastructure, device protocols, AWS, and other cloud services.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ConnectorDefinitionId: z.string(),
        ConnectorDefinitionVersionId: z.string(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(GetConnectorDefinitionVersionResponseSchema),
  getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionId: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/cores/{CoreDefinitionId}/versions/{CoreDefinitionVersionId}',
      description: 'Retrieves information about a core definition version.',
      successDescription: 'Success',
    })
    .input(z.object({ CoreDefinitionId: z.string(), CoreDefinitionVersionId: z.string() }))
    .output(GetCoreDefinitionVersionResponseSchema),
  getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatus: oc
    .route({
      method: 'GET',
      path: '/greengrass/groups/{GroupId}/deployments/{DeploymentId}/status',
      description: 'Returns the status of a deployment.',
      successDescription: 'Success',
    })
    .input(z.object({ DeploymentId: z.string(), GroupId: z.string() }))
    .output(GetDeploymentStatusResponseSchema),
  getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionId: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/devices/{DeviceDefinitionId}/versions/{DeviceDefinitionVersionId}',
      description: 'Retrieves information about a device definition version.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DeviceDefinitionId: z.string(),
        DeviceDefinitionVersionId: z.string(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(GetDeviceDefinitionVersionResponseSchema),
  getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionId: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/functions/{FunctionDefinitionId}/versions/{FunctionDefinitionVersionId}',
      description:
        'Retrieves information about a Lambda function definition version, including which Lambda functions are included in the version and their configurations.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        FunctionDefinitionId: z.string(),
        FunctionDefinitionVersionId: z.string(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(GetFunctionDefinitionVersionResponseSchema),
  getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityId: oc
    .route({
      method: 'GET',
      path: '/greengrass/groups/{GroupId}/certificateauthorities/{CertificateAuthorityId}',
      description: 'Retreives the CA associated with a group. Returns the public key of the CA.',
      successDescription: 'Success',
    })
    .input(z.object({ CertificateAuthorityId: z.string(), GroupId: z.string() }))
    .output(GetGroupCertificateAuthorityResponseSchema),
  getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiry: oc
    .route({
      method: 'GET',
      path: '/greengrass/groups/{GroupId}/certificateauthorities/configuration/expiry',
      description: 'Retrieves the current configuration for the CA used by the group.',
      successDescription: 'Success',
    })
    .input(z.object({ GroupId: z.string() }))
    .output(GetGroupCertificateConfigurationResponseSchema),
  putGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiry: oc
    .route({
      method: 'PUT',
      path: '/greengrass/groups/{GroupId}/certificateauthorities/configuration/expiry',
      description: 'Updates the Certificate expiry time for a group.',
      successDescription: 'Success',
    })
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
    .output(UpdateGroupCertificateConfigurationResponseSchema),
  getGreengrassGroupsGroupIdVersionsGroupVersionId: oc
    .route({
      method: 'GET',
      path: '/greengrass/groups/{GroupId}/versions/{GroupVersionId}',
      description: 'Retrieves information about a group version.',
      successDescription: 'Success',
    })
    .input(z.object({ GroupId: z.string(), GroupVersionId: z.string() }))
    .output(GetGroupVersionResponseSchema),
  getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionId: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/loggers/{LoggerDefinitionId}/versions/{LoggerDefinitionVersionId}',
      description: 'Retrieves information about a logger definition version.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        LoggerDefinitionId: z.string(),
        LoggerDefinitionVersionId: z.string(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(GetLoggerDefinitionVersionResponseSchema),
  getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionId: oc
    .route({
      method: 'GET',
      path: '/greengrass/definition/resources/{ResourceDefinitionId}/versions/{ResourceDefinitionVersionId}',
      description:
        'Retrieves information about a resource definition version, including which resources are included in the version.',
      successDescription: 'Success',
    })
    .input(z.object({ ResourceDefinitionId: z.string(), ResourceDefinitionVersionId: z.string() }))
    .output(GetResourceDefinitionVersionResponseSchema),
  getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionId:
    oc
      .route({
        method: 'GET',
        path: '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}/versions/{SubscriptionDefinitionVersionId}',
        description: 'Retrieves information about a subscription definition version.',
        successDescription: 'Success',
      })
      .input(
        z.object({
          SubscriptionDefinitionId: z.string(),
          SubscriptionDefinitionVersionId: z.string(),
          NextToken: z.string().exactOptional(),
        }),
      )
      .output(GetSubscriptionDefinitionVersionResponseSchema),
  getGreengrassThingsThingNameRuntimeconfig: oc
    .route({
      method: 'GET',
      path: '/greengrass/things/{ThingName}/runtimeconfig',
      description: 'Get the runtime configuration of a thing.',
      successDescription: 'Success',
    })
    .input(z.object({ ThingName: z.string() }))
    .output(GetThingRuntimeConfigurationResponseSchema),
  putGreengrassThingsThingNameRuntimeconfig: oc
    .route({
      method: 'PUT',
      path: '/greengrass/things/{ThingName}/runtimeconfig',
      description: 'Updates the runtime configuration of a thing.',
      successDescription: 'Success',
    })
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
    .output(UpdateThingRuntimeConfigurationResponseSchema),
  getGreengrassBulkDeploymentsBulkDeploymentIdDetailedReports: oc
    .route({
      method: 'GET',
      path: '/greengrass/bulk/deployments/{BulkDeploymentId}/detailed-reports',
      description:
        'Gets a paginated list of the deployments that have been started in a bulk deployment operation, and their current deployment status.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        BulkDeploymentId: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListBulkDeploymentDetailedReportsResponseSchema),
  getGreengrassBulkDeployments: oc
    .route({
      method: 'GET',
      path: '/greengrass/bulk/deployments',
      description: 'Returns a list of bulk deployments.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListBulkDeploymentsResponseSchema),
  postGreengrassBulkDeployments: oc
    .route({
      method: 'POST',
      path: '/greengrass/bulk/deployments',
      description:
        "Deploys multiple groups in one operation. This action starts the bulk deployment of a specified set of group versions. Each group version deployment will be triggered with an adaptive rate that has a fixed upper limit. We recommend that you include an ''X-Amzn-Client-Token'' token in every ''StartBulkDeployment'' request. These requests are idempotent with respect to the token and the request parameters.",
      successDescription: 'Success',
    })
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
    .output(StartBulkDeploymentResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resource-arn}',
      description: 'Retrieves a list of resource tags for a resource arn.',
      successDescription: 'Success',
    })
    .input(z.object({ 'resource-arn': z.string() }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resource-arn}',
      description:
        "Adds tags to a Greengrass resource. Valid resources are 'Group', 'ConnectorDefinition', 'CoreDefinition', 'DeviceDefinition', 'FunctionDefinition', 'LoggerDefinition', 'SubscriptionDefinition', 'ResourceDefinition', and 'BulkDeployment'.",
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        'resource-arn': z.string(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'The key-value pair for the resource tag.' })
          .exactOptional(),
      }),
    ),
  postGreengrassGroupsGroupIdDeploymentsReset: oc
    .route({
      method: 'POST',
      path: '/greengrass/groups/{GroupId}/deployments/$reset',
      description: "Resets a group's deployments.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        GroupId: z.string(),
        Force: z
          .boolean()
          .meta({ description: 'If true, performs a best-effort only core reset.' })
          .exactOptional(),
      }),
    )
    .output(ResetDeploymentsResponseSchema),
  putGreengrassBulkDeploymentsBulkDeploymentIdStop: oc
    .route({
      method: 'PUT',
      path: '/greengrass/bulk/deployments/{BulkDeploymentId}/$stop',
      description:
        "Stops the execution of a bulk deployment. This action returns a status of ''Stopping'' until the deployment is stopped. You cannot start a new bulk deployment while a previous deployment is in the ''Stopping'' state. This action doesn't rollback completed deployments or cancel pending deployments.",
      successDescription: 'Success',
    })
    .input(z.object({ BulkDeploymentId: z.string() }))
    .output(StopBulkDeploymentResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resource-arn}#tagKeys',
      description: 'Remove resource tags from a Greengrass Resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        'resource-arn': z.string(),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        ),
      }),
    ),
}
