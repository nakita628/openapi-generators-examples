import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getGreengrassGroupsGroupIdRole = os
  .route({
    method: 'GET',
    path: '/greengrass/groups/{GroupId}/role',
    description: 'Retrieves the role associated with a particular group.',
    successDescription: 'Success',
  })
  .input(type({ GroupId: type('string') }))
  .output(GetAssociatedRoleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGreengrassGroupsGroupIdRole = os
  .route({
    method: 'PUT',
    path: '/greengrass/groups/{GroupId}/role',
    description:
      "Associates a role with a group. Your Greengrass core will use the role to access AWS cloud services. The role's permissions should allow Greengrass core Lambda functions to perform actions against the cloud.",
    successDescription: 'Success',
  })
  .input(
    type({
      GroupId: type('string'),
      RoleArn: type('string').describe(
        'The ARN of the role you wish to associate with this group. The existence of the role is not validated.',
      ),
    }),
  )
  .output(AssociateRoleToGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGreengrassGroupsGroupIdRole = os
  .route({
    method: 'DELETE',
    path: '/greengrass/groups/{GroupId}/role',
    description: 'Disassociates the role from a group.',
    successDescription: 'Success',
  })
  .input(type({ GroupId: type('string') }))
  .output(DisassociateRoleFromGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassServicerole = os
  .route({
    method: 'GET',
    path: '/greengrass/servicerole',
    description: 'Retrieves the service role that is attached to your account.',
    successDescription: 'Success',
  })
  .output(GetServiceRoleForAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGreengrassServicerole = os
  .route({
    method: 'PUT',
    path: '/greengrass/servicerole',
    description:
      "Associates a role with your account. AWS IoT Greengrass will use the role to access your Lambda functions and AWS IoT resources. This is necessary for deployments to succeed. The role must have at least minimum permissions in the policy ''AWSGreengrassResourceAccessRolePolicy''.",
    successDescription: 'Success',
  })
  .input(
    type({
      RoleArn: type('string').describe(
        'The ARN of the service role you wish to associate with your account.',
      ),
    }),
  )
  .output(AssociateServiceRoleToAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGreengrassServicerole = os
  .route({
    method: 'DELETE',
    path: '/greengrass/servicerole',
    description:
      'Disassociates the service role from your account. Without a service role, deployments will not work.',
    successDescription: 'Success',
  })
  .output(DisassociateServiceRoleFromAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionConnectors = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/connectors',
    description: 'Retrieves a list of connector definitions.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListConnectorDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGreengrassDefinitionConnectors = os
  .route({
    method: 'POST',
    path: '/greengrass/definition/connectors',
    description:
      "Creates a connector definition. You may provide the initial version of the connector definition now or use ''CreateConnectorDefinitionVersion'' at a later time.",
    successDescription: 'Success',
  })
  .input(
    type({
      'InitialVersion?': type({
        'Connectors?': type(ListOfConnectorSchema).and(
          type('unknown').describe(
            'A list of references to connectors in this version, with their corresponding configuration settings.',
          ),
        ),
      }).describe(
        'Information about the connector definition version, which is a container for connectors.',
      ),
      'Name?': type('string').describe('The name of the connector definition.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value pair for the resource tag.',
      ),
    }),
  )
  .output(CreateConnectorDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionConnectorsConnectorDefinitionIdVersions = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/connectors/{ConnectorDefinitionId}/versions',
    description:
      'Lists the versions of a connector definition, which are containers for connectors. Connectors run on the Greengrass core and contain built-in integration with local infrastructure, device protocols, AWS, and other cloud services.',
    successDescription: 'Success',
  })
  .input(
    type({
      ConnectorDefinitionId: type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListConnectorDefinitionVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGreengrassDefinitionConnectorsConnectorDefinitionIdVersions = os
  .route({
    method: 'POST',
    path: '/greengrass/definition/connectors/{ConnectorDefinitionId}/versions',
    description: 'Creates a version of a connector definition which has already been defined.',
    successDescription: 'Success',
  })
  .input(
    type({
      ConnectorDefinitionId: type('string'),
      'Connectors?': type(ConnectorSchema)
        .array()
        .describe(
          'A list of references to connectors in this version, with their corresponding configuration settings.',
        ),
    }),
  )
  .output(CreateConnectorDefinitionVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionCores = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/cores',
    description: 'Retrieves a list of core definitions.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListCoreDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGreengrassDefinitionCores = os
  .route({
    method: 'POST',
    path: '/greengrass/definition/cores',
    description:
      "Creates a core definition. You may provide the initial version of the core definition now or use ''CreateCoreDefinitionVersion'' at a later time. Greengrass groups must each contain exactly one Greengrass core.",
    successDescription: 'Success',
  })
  .input(
    type({
      'InitialVersion?': type({
        'Cores?': type(ListOfCoreSchema).and(
          type('unknown').describe('A list of cores in the core definition version.'),
        ),
      }).describe('Information about a core definition version.'),
      'Name?': type('string').describe('The name of the core definition.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value pair for the resource tag.',
      ),
    }),
  )
  .output(CreateCoreDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionCoresCoreDefinitionIdVersions = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/cores/{CoreDefinitionId}/versions',
    description: 'Lists the versions of a core definition.',
    successDescription: 'Success',
  })
  .input(
    type({
      CoreDefinitionId: type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListCoreDefinitionVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGreengrassDefinitionCoresCoreDefinitionIdVersions = os
  .route({
    method: 'POST',
    path: '/greengrass/definition/cores/{CoreDefinitionId}/versions',
    description:
      'Creates a version of a core definition that has already been defined. Greengrass groups must each contain exactly one Greengrass core.',
    successDescription: 'Success',
  })
  .input(
    type({
      CoreDefinitionId: type('string'),
      'Cores?': type(CoreSchema)
        .array()
        .describe('A list of cores in the core definition version.'),
    }),
  )
  .output(CreateCoreDefinitionVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassGroupsGroupIdDeployments = os
  .route({
    method: 'GET',
    path: '/greengrass/groups/{GroupId}/deployments',
    description: 'Returns a history of deployments for the group.',
    successDescription: 'Success',
  })
  .input(
    type({ GroupId: type('string'), 'MaxResults?': type('string'), 'NextToken?': type('string') }),
  )
  .output(ListDeploymentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGreengrassGroupsGroupIdDeployments = os
  .route({
    method: 'POST',
    path: '/greengrass/groups/{GroupId}/deployments',
    description:
      "Creates a deployment. ''CreateDeployment'' requests are idempotent with respect to the ''X-Amzn-Client-Token'' token and the request parameters.",
    successDescription: 'Success',
  })
  .input(
    type({
      GroupId: type('string'),
      'DeploymentId?': type('string').describe(
        'The ID of the deployment if you wish to redeploy a previous deployment.',
      ),
      DeploymentType: type(
        "'NewDeployment' | 'Redeployment' | 'ResetDeployment' | 'ForceResetDeployment'",
      ).describe(
        "The type of deployment. When used for ''CreateDeployment'', only ''NewDeployment'' and ''Redeployment'' are valid.",
      ),
      'GroupVersionId?': type('string').describe('The ID of the group version to be deployed.'),
    }),
  )
  .output(CreateDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionDevices = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/devices',
    description: 'Retrieves a list of device definitions.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListDeviceDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGreengrassDefinitionDevices = os
  .route({
    method: 'POST',
    path: '/greengrass/definition/devices',
    description:
      "Creates a device definition. You may provide the initial version of the device definition now or use ''CreateDeviceDefinitionVersion'' at a later time.",
    successDescription: 'Success',
  })
  .input(
    type({
      'InitialVersion?': type({
        'Devices?': type(ListOfDeviceSchema).and(
          type('unknown').describe('A list of devices in the definition version.'),
        ),
      }).describe('Information about a device definition version.'),
      'Name?': type('string').describe('The name of the device definition.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value pair for the resource tag.',
      ),
    }),
  )
  .output(CreateDeviceDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionDevicesDeviceDefinitionIdVersions = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/devices/{DeviceDefinitionId}/versions',
    description: 'Lists the versions of a device definition.',
    successDescription: 'Success',
  })
  .input(
    type({
      DeviceDefinitionId: type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListDeviceDefinitionVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGreengrassDefinitionDevicesDeviceDefinitionIdVersions = os
  .route({
    method: 'POST',
    path: '/greengrass/definition/devices/{DeviceDefinitionId}/versions',
    description: 'Creates a version of a device definition that has already been defined.',
    successDescription: 'Success',
  })
  .input(
    type({
      DeviceDefinitionId: type('string'),
      'Devices?': type(DeviceSchema)
        .array()
        .describe('A list of devices in the definition version.'),
    }),
  )
  .output(CreateDeviceDefinitionVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionFunctions = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/functions',
    description: 'Retrieves a list of Lambda function definitions.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListFunctionDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGreengrassDefinitionFunctions = os
  .route({
    method: 'POST',
    path: '/greengrass/definition/functions',
    description:
      "Creates a Lambda function definition which contains a list of Lambda functions and their configurations to be used in a group. You can create an initial version of the definition by providing a list of Lambda functions and their configurations now, or use ''CreateFunctionDefinitionVersion'' later.",
    successDescription: 'Success',
  })
  .input(
    type({
      'InitialVersion?': type({
        'DefaultConfig?': type(FunctionDefaultConfigSchema).and(
          type('unknown').describe(
            'The default configuration that applies to all Lambda functions in this function definition version. Individual Lambda functions can override these settings.',
          ),
        ),
        'Functions?': type(ListOfFunctionSchema).and(
          type('unknown').describe(
            'A list of Lambda functions in this function definition version.',
          ),
        ),
      }).describe('Information about a function definition version.'),
      'Name?': type('string').describe('The name of the function definition.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value pair for the resource tag.',
      ),
    }),
  )
  .output(CreateFunctionDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionFunctionsFunctionDefinitionIdVersions = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/functions/{FunctionDefinitionId}/versions',
    description: 'Lists the versions of a Lambda function definition.',
    successDescription: 'Success',
  })
  .input(
    type({
      FunctionDefinitionId: type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListFunctionDefinitionVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGreengrassDefinitionFunctionsFunctionDefinitionIdVersions = os
  .route({
    method: 'POST',
    path: '/greengrass/definition/functions/{FunctionDefinitionId}/versions',
    description: 'Creates a version of a Lambda function definition that has already been defined.',
    successDescription: 'Success',
  })
  .input(
    type({
      FunctionDefinitionId: type('string'),
      'DefaultConfig?': type({ 'Execution?': FunctionDefaultExecutionConfigSchema }).describe(
        'The default configuration that applies to all Lambda functions in the group. Individual Lambda functions can override these settings.',
      ),
      'Functions?': type(FunctionSchema)
        .array()
        .describe('A list of Lambda functions in this function definition version.'),
    }),
  )
  .output(CreateFunctionDefinitionVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassGroups = os
  .route({
    method: 'GET',
    path: '/greengrass/groups',
    description: 'Retrieves a list of groups.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGreengrassGroups = os
  .route({
    method: 'POST',
    path: '/greengrass/groups',
    description:
      "Creates a group. You may provide the initial version of the group or use ''CreateGroupVersion'' at a later time. Tip: You can use the ''gg_group_setup'' package (https://github.com/awslabs/aws-greengrass-group-setup) as a library or command-line application to create and deploy Greengrass groups.",
    successDescription: 'Success',
  })
  .input(
    type({
      'InitialVersion?': type({
        'ConnectorDefinitionVersionArn?': type(StringSchema).and(
          type('unknown').describe('The ARN of the connector definition version for this group.'),
        ),
        'CoreDefinitionVersionArn?': type(StringSchema).and(
          type('unknown').describe('The ARN of the core definition version for this group.'),
        ),
        'DeviceDefinitionVersionArn?': type(StringSchema).and(
          type('unknown').describe('The ARN of the device definition version for this group.'),
        ),
        'FunctionDefinitionVersionArn?': type(StringSchema).and(
          type('unknown').describe('The ARN of the function definition version for this group.'),
        ),
        'LoggerDefinitionVersionArn?': type(StringSchema).and(
          type('unknown').describe('The ARN of the logger definition version for this group.'),
        ),
        'ResourceDefinitionVersionArn?': type(StringSchema).and(
          type('unknown').describe('The ARN of the resource definition version for this group.'),
        ),
        'SubscriptionDefinitionVersionArn?': type(StringSchema).and(
          type('unknown').describe(
            'The ARN of the subscription definition version for this group.',
          ),
        ),
      }).describe('Information about a group version.'),
      Name: type('string').describe('The name of the group.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value pair for the resource tag.',
      ),
    }),
  )
  .output(CreateGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassGroupsGroupIdCertificateauthorities = os
  .route({
    method: 'GET',
    path: '/greengrass/groups/{GroupId}/certificateauthorities',
    description: 'Retrieves the current CAs for a group.',
    successDescription: 'Success',
  })
  .input(type({ GroupId: type('string') }))
  .output(ListGroupCertificateAuthoritiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGreengrassGroupsGroupIdCertificateauthorities = os
  .route({
    method: 'POST',
    path: '/greengrass/groups/{GroupId}/certificateauthorities',
    description:
      'Creates a CA for the group. If a CA already exists, it will rotate the existing CA.',
    successDescription: 'Success',
  })
  .input(type({ GroupId: type('string') }))
  .output(CreateGroupCertificateAuthorityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassGroupsGroupIdVersions = os
  .route({
    method: 'GET',
    path: '/greengrass/groups/{GroupId}/versions',
    description: 'Lists the versions of a group.',
    successDescription: 'Success',
  })
  .input(
    type({ GroupId: type('string'), 'MaxResults?': type('string'), 'NextToken?': type('string') }),
  )
  .output(ListGroupVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGreengrassGroupsGroupIdVersions = os
  .route({
    method: 'POST',
    path: '/greengrass/groups/{GroupId}/versions',
    description: 'Creates a version of a group which has already been defined.',
    successDescription: 'Success',
  })
  .input(
    type({
      GroupId: type('string'),
      'ConnectorDefinitionVersionArn?': type('string').describe(
        'The ARN of the connector definition version for this group.',
      ),
      'CoreDefinitionVersionArn?': type('string').describe(
        'The ARN of the core definition version for this group.',
      ),
      'DeviceDefinitionVersionArn?': type('string').describe(
        'The ARN of the device definition version for this group.',
      ),
      'FunctionDefinitionVersionArn?': type('string').describe(
        'The ARN of the function definition version for this group.',
      ),
      'LoggerDefinitionVersionArn?': type('string').describe(
        'The ARN of the logger definition version for this group.',
      ),
      'ResourceDefinitionVersionArn?': type('string').describe(
        'The ARN of the resource definition version for this group.',
      ),
      'SubscriptionDefinitionVersionArn?': type('string').describe(
        'The ARN of the subscription definition version for this group.',
      ),
    }),
  )
  .output(CreateGroupVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionLoggers = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/loggers',
    description: 'Retrieves a list of logger definitions.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListLoggerDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGreengrassDefinitionLoggers = os
  .route({
    method: 'POST',
    path: '/greengrass/definition/loggers',
    description:
      "Creates a logger definition. You may provide the initial version of the logger definition now or use ''CreateLoggerDefinitionVersion'' at a later time.",
    successDescription: 'Success',
  })
  .input(
    type({
      'InitialVersion?': type({
        'Loggers?': type(ListOfLoggerSchema).and(type('unknown').describe('A list of loggers.')),
      }).describe('Information about a logger definition version.'),
      'Name?': type('string').describe('The name of the logger definition.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value pair for the resource tag.',
      ),
    }),
  )
  .output(CreateLoggerDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionLoggersLoggerDefinitionIdVersions = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/loggers/{LoggerDefinitionId}/versions',
    description: 'Lists the versions of a logger definition.',
    successDescription: 'Success',
  })
  .input(
    type({
      LoggerDefinitionId: type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListLoggerDefinitionVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGreengrassDefinitionLoggersLoggerDefinitionIdVersions = os
  .route({
    method: 'POST',
    path: '/greengrass/definition/loggers/{LoggerDefinitionId}/versions',
    description: 'Creates a version of a logger definition that has already been defined.',
    successDescription: 'Success',
  })
  .input(
    type({
      LoggerDefinitionId: type('string'),
      'Loggers?': type(LoggerSchema).array().describe('A list of loggers.'),
    }),
  )
  .output(CreateLoggerDefinitionVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionResources = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/resources',
    description: 'Retrieves a list of resource definitions.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListResourceDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGreengrassDefinitionResources = os
  .route({
    method: 'POST',
    path: '/greengrass/definition/resources',
    description:
      "Creates a resource definition which contains a list of resources to be used in a group. You can create an initial version of the definition by providing a list of resources now, or use ''CreateResourceDefinitionVersion'' later.",
    successDescription: 'Success',
  })
  .input(
    type({
      'InitialVersion?': type({
        'Resources?': type(ListOfResourceSchema).and(
          type('unknown').describe('A list of resources.'),
        ),
      }).describe('Information about a resource definition version.'),
      'Name?': type('string').describe('The name of the resource definition.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value pair for the resource tag.',
      ),
    }),
  )
  .output(CreateResourceDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionResourcesResourceDefinitionIdVersions = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/resources/{ResourceDefinitionId}/versions',
    description: 'Lists the versions of a resource definition.',
    successDescription: 'Success',
  })
  .input(
    type({
      ResourceDefinitionId: type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListResourceDefinitionVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGreengrassDefinitionResourcesResourceDefinitionIdVersions = os
  .route({
    method: 'POST',
    path: '/greengrass/definition/resources/{ResourceDefinitionId}/versions',
    description: 'Creates a version of a resource definition that has already been defined.',
    successDescription: 'Success',
  })
  .input(
    type({
      ResourceDefinitionId: type('string'),
      'Resources?': type(ResourceSchema).array().describe('A list of resources.'),
    }),
  )
  .output(CreateResourceDefinitionVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGreengrassUpdates = os
  .route({
    method: 'POST',
    path: '/greengrass/updates',
    description:
      'Creates a software update for a core or group of cores (specified as an IoT thing group.) Use this to update the OTA Agent as well as the Greengrass core software. It makes use of the IoT Jobs feature which provides additional commands to manage a Greengrass core software update job.',
    successDescription: 'Success',
  })
  .input(
    type({
      S3UrlSignerRole: type('string').describe(
        'The IAM Role that Greengrass will use to create pre-signed URLs pointing towards the update artifact.',
      ),
      SoftwareToUpdate: type("'core' | 'ota_agent'").describe(
        'The piece of software on the Greengrass core that will be updated.',
      ),
      'UpdateAgentLogLevel?': type(
        "'NONE' | 'TRACE' | 'DEBUG' | 'VERBOSE' | 'INFO' | 'WARN' | 'ERROR' | 'FATAL'",
      ).describe(
        'The minimum level of log statements that should be logged by the OTA Agent during an update.',
      ),
      UpdateTargets: type(StringSchema)
        .array()
        .describe(
          'The ARNs of the targets (IoT things or IoT thing groups) that this update will be applied to.',
        ),
      UpdateTargetsArchitecture: type("'armv6l' | 'armv7l' | 'x86_64' | 'aarch64'").describe(
        'The architecture of the cores which are the targets of an update.',
      ),
      UpdateTargetsOperatingSystem: type(
        "'ubuntu' | 'raspbian' | 'amazon_linux' | 'openwrt'",
      ).describe('The operating system of the cores which are the targets of an update.'),
    }),
  )
  .output(CreateSoftwareUpdateJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionSubscriptions = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/subscriptions',
    description: 'Retrieves a list of subscription definitions.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListSubscriptionDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGreengrassDefinitionSubscriptions = os
  .route({
    method: 'POST',
    path: '/greengrass/definition/subscriptions',
    description:
      "Creates a subscription definition. You may provide the initial version of the subscription definition now or use ''CreateSubscriptionDefinitionVersion'' at a later time.",
    successDescription: 'Success',
  })
  .input(
    type({
      'InitialVersion?': type({
        'Subscriptions?': type(ListOfSubscriptionSchema).and(
          type('unknown').describe('A list of subscriptions.'),
        ),
      }).describe('Information about a subscription definition version.'),
      'Name?': type('string').describe('The name of the subscription definition.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value pair for the resource tag.',
      ),
    }),
  )
  .output(CreateSubscriptionDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersions = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}/versions',
    description: 'Lists the versions of a subscription definition.',
    successDescription: 'Success',
  })
  .input(
    type({
      SubscriptionDefinitionId: type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListSubscriptionDefinitionVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersions = os
  .route({
    method: 'POST',
    path: '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}/versions',
    description: 'Creates a version of a subscription definition which has already been defined.',
    successDescription: 'Success',
  })
  .input(
    type({
      SubscriptionDefinitionId: type('string'),
      'Subscriptions?': type(SubscriptionSchema).array().describe('A list of subscriptions.'),
    }),
  )
  .output(CreateSubscriptionDefinitionVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionConnectorsConnectorDefinitionId = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/connectors/{ConnectorDefinitionId}',
    description: 'Retrieves information about a connector definition.',
    successDescription: 'Success',
  })
  .input(type({ ConnectorDefinitionId: type('string') }))
  .output(GetConnectorDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGreengrassDefinitionConnectorsConnectorDefinitionId = os
  .route({
    method: 'PUT',
    path: '/greengrass/definition/connectors/{ConnectorDefinitionId}',
    description: 'Updates a connector definition.',
    successDescription: 'Success',
  })
  .input(
    type({
      ConnectorDefinitionId: type('string'),
      'Name?': type('string').describe('The name of the definition.'),
    }),
  )
  .output(UpdateConnectorDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGreengrassDefinitionConnectorsConnectorDefinitionId = os
  .route({
    method: 'DELETE',
    path: '/greengrass/definition/connectors/{ConnectorDefinitionId}',
    description: 'Deletes a connector definition.',
    successDescription: 'Success',
  })
  .input(type({ ConnectorDefinitionId: type('string') }))
  .output(DeleteConnectorDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionCoresCoreDefinitionId = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/cores/{CoreDefinitionId}',
    description: 'Retrieves information about a core definition version.',
    successDescription: 'Success',
  })
  .input(type({ CoreDefinitionId: type('string') }))
  .output(GetCoreDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGreengrassDefinitionCoresCoreDefinitionId = os
  .route({
    method: 'PUT',
    path: '/greengrass/definition/cores/{CoreDefinitionId}',
    description: 'Updates a core definition.',
    successDescription: 'Success',
  })
  .input(
    type({
      CoreDefinitionId: type('string'),
      'Name?': type('string').describe('The name of the definition.'),
    }),
  )
  .output(UpdateCoreDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGreengrassDefinitionCoresCoreDefinitionId = os
  .route({
    method: 'DELETE',
    path: '/greengrass/definition/cores/{CoreDefinitionId}',
    description: 'Deletes a core definition.',
    successDescription: 'Success',
  })
  .input(type({ CoreDefinitionId: type('string') }))
  .output(DeleteCoreDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionDevicesDeviceDefinitionId = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/devices/{DeviceDefinitionId}',
    description: 'Retrieves information about a device definition.',
    successDescription: 'Success',
  })
  .input(type({ DeviceDefinitionId: type('string') }))
  .output(GetDeviceDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGreengrassDefinitionDevicesDeviceDefinitionId = os
  .route({
    method: 'PUT',
    path: '/greengrass/definition/devices/{DeviceDefinitionId}',
    description: 'Updates a device definition.',
    successDescription: 'Success',
  })
  .input(
    type({
      DeviceDefinitionId: type('string'),
      'Name?': type('string').describe('The name of the definition.'),
    }),
  )
  .output(UpdateDeviceDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGreengrassDefinitionDevicesDeviceDefinitionId = os
  .route({
    method: 'DELETE',
    path: '/greengrass/definition/devices/{DeviceDefinitionId}',
    description: 'Deletes a device definition.',
    successDescription: 'Success',
  })
  .input(type({ DeviceDefinitionId: type('string') }))
  .output(DeleteDeviceDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionFunctionsFunctionDefinitionId = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/functions/{FunctionDefinitionId}',
    description:
      'Retrieves information about a Lambda function definition, including its creation time and latest version.',
    successDescription: 'Success',
  })
  .input(type({ FunctionDefinitionId: type('string') }))
  .output(GetFunctionDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGreengrassDefinitionFunctionsFunctionDefinitionId = os
  .route({
    method: 'PUT',
    path: '/greengrass/definition/functions/{FunctionDefinitionId}',
    description: 'Updates a Lambda function definition.',
    successDescription: 'Success',
  })
  .input(
    type({
      FunctionDefinitionId: type('string'),
      'Name?': type('string').describe('The name of the definition.'),
    }),
  )
  .output(UpdateFunctionDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGreengrassDefinitionFunctionsFunctionDefinitionId = os
  .route({
    method: 'DELETE',
    path: '/greengrass/definition/functions/{FunctionDefinitionId}',
    description: 'Deletes a Lambda function definition.',
    successDescription: 'Success',
  })
  .input(type({ FunctionDefinitionId: type('string') }))
  .output(DeleteFunctionDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassGroupsGroupId = os
  .route({
    method: 'GET',
    path: '/greengrass/groups/{GroupId}',
    description: 'Retrieves information about a group.',
    successDescription: 'Success',
  })
  .input(type({ GroupId: type('string') }))
  .output(GetGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGreengrassGroupsGroupId = os
  .route({
    method: 'PUT',
    path: '/greengrass/groups/{GroupId}',
    description: 'Updates a group.',
    successDescription: 'Success',
  })
  .input(
    type({
      GroupId: type('string'),
      'Name?': type('string').describe('The name of the definition.'),
    }),
  )
  .output(UpdateGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGreengrassGroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/greengrass/groups/{GroupId}',
    description: 'Deletes a group.',
    successDescription: 'Success',
  })
  .input(type({ GroupId: type('string') }))
  .output(DeleteGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionLoggersLoggerDefinitionId = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/loggers/{LoggerDefinitionId}',
    description: 'Retrieves information about a logger definition.',
    successDescription: 'Success',
  })
  .input(type({ LoggerDefinitionId: type('string') }))
  .output(GetLoggerDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGreengrassDefinitionLoggersLoggerDefinitionId = os
  .route({
    method: 'PUT',
    path: '/greengrass/definition/loggers/{LoggerDefinitionId}',
    description: 'Updates a logger definition.',
    successDescription: 'Success',
  })
  .input(
    type({
      LoggerDefinitionId: type('string'),
      'Name?': type('string').describe('The name of the definition.'),
    }),
  )
  .output(UpdateLoggerDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGreengrassDefinitionLoggersLoggerDefinitionId = os
  .route({
    method: 'DELETE',
    path: '/greengrass/definition/loggers/{LoggerDefinitionId}',
    description: 'Deletes a logger definition.',
    successDescription: 'Success',
  })
  .input(type({ LoggerDefinitionId: type('string') }))
  .output(DeleteLoggerDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionResourcesResourceDefinitionId = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/resources/{ResourceDefinitionId}',
    description:
      'Retrieves information about a resource definition, including its creation time and latest version.',
    successDescription: 'Success',
  })
  .input(type({ ResourceDefinitionId: type('string') }))
  .output(GetResourceDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGreengrassDefinitionResourcesResourceDefinitionId = os
  .route({
    method: 'PUT',
    path: '/greengrass/definition/resources/{ResourceDefinitionId}',
    description: 'Updates a resource definition.',
    successDescription: 'Success',
  })
  .input(
    type({
      ResourceDefinitionId: type('string'),
      'Name?': type('string').describe('The name of the definition.'),
    }),
  )
  .output(UpdateResourceDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGreengrassDefinitionResourcesResourceDefinitionId = os
  .route({
    method: 'DELETE',
    path: '/greengrass/definition/resources/{ResourceDefinitionId}',
    description: 'Deletes a resource definition.',
    successDescription: 'Success',
  })
  .input(type({ ResourceDefinitionId: type('string') }))
  .output(DeleteResourceDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionSubscriptionsSubscriptionDefinitionId = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}',
    description: 'Retrieves information about a subscription definition.',
    successDescription: 'Success',
  })
  .input(type({ SubscriptionDefinitionId: type('string') }))
  .output(GetSubscriptionDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGreengrassDefinitionSubscriptionsSubscriptionDefinitionId = os
  .route({
    method: 'PUT',
    path: '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}',
    description: 'Updates a subscription definition.',
    successDescription: 'Success',
  })
  .input(
    type({
      SubscriptionDefinitionId: type('string'),
      'Name?': type('string').describe('The name of the definition.'),
    }),
  )
  .output(UpdateSubscriptionDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGreengrassDefinitionSubscriptionsSubscriptionDefinitionId = os
  .route({
    method: 'DELETE',
    path: '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}',
    description: 'Deletes a subscription definition.',
    successDescription: 'Success',
  })
  .input(type({ SubscriptionDefinitionId: type('string') }))
  .output(DeleteSubscriptionDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassBulkDeploymentsBulkDeploymentIdStatus = os
  .route({
    method: 'GET',
    path: '/greengrass/bulk/deployments/{BulkDeploymentId}/status',
    description: 'Returns the status of a bulk deployment.',
    successDescription: 'Success',
  })
  .input(type({ BulkDeploymentId: type('string') }))
  .output(GetBulkDeploymentStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassThingsThingNameConnectivityInfo = os
  .route({
    method: 'GET',
    path: '/greengrass/things/{ThingName}/connectivityInfo',
    description: 'Retrieves the connectivity information for a core.',
    successDescription: 'Success',
  })
  .input(type({ ThingName: type('string') }))
  .output(GetConnectivityInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGreengrassThingsThingNameConnectivityInfo = os
  .route({
    method: 'PUT',
    path: '/greengrass/things/{ThingName}/connectivityInfo',
    description:
      'Updates the connectivity information for the core. Any devices that belong to the group which has this core will receive this information in order to find the location of the core and connect to it.',
    successDescription: 'Success',
  })
  .input(
    type({
      ThingName: type('string'),
      'ConnectivityInfo?': type(ConnectivityInfoSchema)
        .array()
        .describe('A list of connectivity info.'),
    }),
  )
  .output(UpdateConnectivityInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionId =
  os
    .route({
      method: 'GET',
      path: '/greengrass/definition/connectors/{ConnectorDefinitionId}/versions/{ConnectorDefinitionVersionId}',
      description:
        'Retrieves information about a connector definition version, including the connectors that the version contains. Connectors are prebuilt modules that interact with local infrastructure, device protocols, AWS, and other cloud services.',
      successDescription: 'Success',
    })
    .input(
      type({
        ConnectorDefinitionId: type('string'),
        ConnectorDefinitionVersionId: type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(GetConnectorDefinitionVersionResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionId = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/cores/{CoreDefinitionId}/versions/{CoreDefinitionVersionId}',
    description: 'Retrieves information about a core definition version.',
    successDescription: 'Success',
  })
  .input(type({ CoreDefinitionId: type('string'), CoreDefinitionVersionId: type('string') }))
  .output(GetCoreDefinitionVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatus = os
  .route({
    method: 'GET',
    path: '/greengrass/groups/{GroupId}/deployments/{DeploymentId}/status',
    description: 'Returns the status of a deployment.',
    successDescription: 'Success',
  })
  .input(type({ DeploymentId: type('string'), GroupId: type('string') }))
  .output(GetDeploymentStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionId = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/devices/{DeviceDefinitionId}/versions/{DeviceDefinitionVersionId}',
    description: 'Retrieves information about a device definition version.',
    successDescription: 'Success',
  })
  .input(
    type({
      DeviceDefinitionId: type('string'),
      DeviceDefinitionVersionId: type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(GetDeviceDefinitionVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionId =
  os
    .route({
      method: 'GET',
      path: '/greengrass/definition/functions/{FunctionDefinitionId}/versions/{FunctionDefinitionVersionId}',
      description:
        'Retrieves information about a Lambda function definition version, including which Lambda functions are included in the version and their configurations.',
      successDescription: 'Success',
    })
    .input(
      type({
        FunctionDefinitionId: type('string'),
        FunctionDefinitionVersionId: type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(GetFunctionDefinitionVersionResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityId = os
  .route({
    method: 'GET',
    path: '/greengrass/groups/{GroupId}/certificateauthorities/{CertificateAuthorityId}',
    description: 'Retreives the CA associated with a group. Returns the public key of the CA.',
    successDescription: 'Success',
  })
  .input(type({ CertificateAuthorityId: type('string'), GroupId: type('string') }))
  .output(GetGroupCertificateAuthorityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiry = os
  .route({
    method: 'GET',
    path: '/greengrass/groups/{GroupId}/certificateauthorities/configuration/expiry',
    description: 'Retrieves the current configuration for the CA used by the group.',
    successDescription: 'Success',
  })
  .input(type({ GroupId: type('string') }))
  .output(GetGroupCertificateConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiry = os
  .route({
    method: 'PUT',
    path: '/greengrass/groups/{GroupId}/certificateauthorities/configuration/expiry',
    description: 'Updates the Certificate expiry time for a group.',
    successDescription: 'Success',
  })
  .input(
    type({
      GroupId: type('string'),
      'CertificateExpiryInMilliseconds?': type('string').describe(
        'The amount of time remaining before the certificate expires, in milliseconds.',
      ),
    }),
  )
  .output(UpdateGroupCertificateConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassGroupsGroupIdVersionsGroupVersionId = os
  .route({
    method: 'GET',
    path: '/greengrass/groups/{GroupId}/versions/{GroupVersionId}',
    description: 'Retrieves information about a group version.',
    successDescription: 'Success',
  })
  .input(type({ GroupId: type('string'), GroupVersionId: type('string') }))
  .output(GetGroupVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionId = os
  .route({
    method: 'GET',
    path: '/greengrass/definition/loggers/{LoggerDefinitionId}/versions/{LoggerDefinitionVersionId}',
    description: 'Retrieves information about a logger definition version.',
    successDescription: 'Success',
  })
  .input(
    type({
      LoggerDefinitionId: type('string'),
      LoggerDefinitionVersionId: type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(GetLoggerDefinitionVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionId =
  os
    .route({
      method: 'GET',
      path: '/greengrass/definition/resources/{ResourceDefinitionId}/versions/{ResourceDefinitionVersionId}',
      description:
        'Retrieves information about a resource definition version, including which resources are included in the version.',
      successDescription: 'Success',
    })
    .input(
      type({ ResourceDefinitionId: type('string'), ResourceDefinitionVersionId: type('string') }),
    )
    .output(GetResourceDefinitionVersionResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionId =
  os
    .route({
      method: 'GET',
      path: '/greengrass/definition/subscriptions/{SubscriptionDefinitionId}/versions/{SubscriptionDefinitionVersionId}',
      description: 'Retrieves information about a subscription definition version.',
      successDescription: 'Success',
    })
    .input(
      type({
        SubscriptionDefinitionId: type('string'),
        SubscriptionDefinitionVersionId: type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(GetSubscriptionDefinitionVersionResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassThingsThingNameRuntimeconfig = os
  .route({
    method: 'GET',
    path: '/greengrass/things/{ThingName}/runtimeconfig',
    description: 'Get the runtime configuration of a thing.',
    successDescription: 'Success',
  })
  .input(type({ ThingName: type('string') }))
  .output(GetThingRuntimeConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGreengrassThingsThingNameRuntimeconfig = os
  .route({
    method: 'PUT',
    path: '/greengrass/things/{ThingName}/runtimeconfig',
    description: 'Updates the runtime configuration of a thing.',
    successDescription: 'Success',
  })
  .input(
    type({
      ThingName: type('string'),
      'TelemetryConfiguration?': type({
        'Telemetry?': type(TelemetrySchema).and(
          type('unknown').describe('Configure telemetry to be on or off.'),
        ),
      }).describe('Configuration settings for running telemetry.'),
    }),
  )
  .output(UpdateThingRuntimeConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassBulkDeploymentsBulkDeploymentIdDetailedReports = os
  .route({
    method: 'GET',
    path: '/greengrass/bulk/deployments/{BulkDeploymentId}/detailed-reports',
    description:
      'Gets a paginated list of the deployments that have been started in a bulk deployment operation, and their current deployment status.',
    successDescription: 'Success',
  })
  .input(
    type({
      BulkDeploymentId: type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListBulkDeploymentDetailedReportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGreengrassBulkDeployments = os
  .route({
    method: 'GET',
    path: '/greengrass/bulk/deployments',
    description: 'Returns a list of bulk deployments.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListBulkDeploymentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGreengrassBulkDeployments = os
  .route({
    method: 'POST',
    path: '/greengrass/bulk/deployments',
    description:
      "Deploys multiple groups in one operation. This action starts the bulk deployment of a specified set of group versions. Each group version deployment will be triggered with an adaptive rate that has a fixed upper limit. We recommend that you include an ''X-Amzn-Client-Token'' token in every ''StartBulkDeployment'' request. These requests are idempotent with respect to the token and the request parameters.",
    successDescription: 'Success',
  })
  .input(
    type({
      ExecutionRoleArn: type('string').describe(
        "The ARN of the execution role to associate with the bulk deployment operation. This IAM role must allow the ''greengrass:CreateDeployment'' action for all group versions that are listed in the input file. This IAM role must have access to the S3 bucket containing the input file.",
      ),
      InputFileUri: type('string').describe(
        "The URI of the input file contained in the S3 bucket. The execution role must have ''getObject'' permissions on this bucket to access the input file. The input file is a JSON-serialized, line delimited file with UTF-8 encoding that provides a list of group and version IDs and the deployment type. This file must be less than 100 MB. Currently, AWS IoT Greengrass supports only ''NewDeployment'' deployment types.",
      ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value pair for the resource tag.',
      ),
    }),
  )
  .output(StartBulkDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGreengrassGroupsGroupIdDeploymentsReset = os
  .route({
    method: 'POST',
    path: '/greengrass/groups/{GroupId}/deployments/$reset',
    description: "Resets a group's deployments.",
    successDescription: 'Success',
  })
  .input(
    type({
      GroupId: type('string'),
      'Force?': type('boolean').describe('If true, performs a best-effort only core reset.'),
    }),
  )
  .output(ResetDeploymentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGreengrassBulkDeploymentsBulkDeploymentIdStop = os
  .route({
    method: 'PUT',
    path: '/greengrass/bulk/deployments/{BulkDeploymentId}/$stop',
    description:
      "Stops the execution of a bulk deployment. This action returns a status of ''Stopping'' until the deployment is stopped. You cannot start a new bulk deployment while a previous deployment is in the ''Stopping'' state. This action doesn't rollback completed deployments or cancel pending deployments.",
    successDescription: 'Success',
  })
  .input(type({ BulkDeploymentId: type('string') }))
  .output(StopBulkDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
