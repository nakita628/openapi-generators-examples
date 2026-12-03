import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ApplicationPolicyStatementSchema,
  CreateApplicationResponseSchema,
  CreateApplicationVersionResponseSchema,
  CreateCloudFormationChangeSetResponseSchema,
  CreateCloudFormationTemplateResponseSchema,
  GetApplicationPolicyResponseSchema,
  GetApplicationResponseSchema,
  GetCloudFormationTemplateResponseSchema,
  IntegerSchema,
  ListApplicationDependenciesResponseSchema,
  ListApplicationVersionsResponseSchema,
  ListApplicationsResponseSchema,
  ListOfRollbackTriggerSchema,
  ParameterValueSchema,
  PutApplicationPolicyResponseSchema,
  StringSchema,
  TagSchema,
  UpdateApplicationResponseSchema,
} from '../components'

export const getApplications = os
  .route({
    method: 'GET',
    path: '/applications',
    description: 'Lists applications owned by the requester.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string'),
      'MaxItems?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplications = os
  .route({
    method: 'POST',
    path: '/applications',
    description:
      'Creates an application, optionally including an AWS SAM file to create the first application version in the same call.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      author: type('string').describe(
        '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
      ),
      description: type('string').describe(
        '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
      ),
      'homePageUrl?': type('string').describe(
        'A URL with more information about the application, for example the location of your GitHub repository for the application.',
      ),
      'labels?': type(StringSchema)
        .array()
        .describe(
          '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
        ),
      'licenseBody?': type('string').describe(
        '<p>A local text file that contains the license of the app that matches the spdxLicenseID value of your application.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>Maximum size 5 MB</p><p>You can specify only one of licenseBody and licenseUrl; otherwise, an error results.</p>',
      ),
      'licenseUrl?': type('string').describe(
        '<p>A link to the S3 object that contains the license of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p><p>You can specify only one of licenseBody and licenseUrl; otherwise, an error results.</p>',
      ),
      name: type('string').describe(
        '<p>The name of the application that you want to publish.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
      ),
      'readmeBody?': type('string').describe(
        '<p>A local text readme file in Markdown language that contains a more detailed description of the application and how it works.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>Maximum size 5 MB</p><p>You can specify only one of readmeBody and readmeUrl; otherwise, an error results.</p>',
      ),
      'readmeUrl?': type('string').describe(
        '<p>A link to the S3 object in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p><p>You can specify only one of readmeBody and readmeUrl; otherwise, an error results.</p>',
      ),
      'semanticVersion?': type('string').describe(
        '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
      ),
      'sourceCodeArchiveUrl?': type('string').describe(
        '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
      ),
      'sourceCodeUrl?': type('string').describe(
        'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
      ),
      'spdxLicenseId?': type('string').describe(
        'A valid identifier from <a href="https://spdx.org/licenses/">https://spdx.org/licenses/</a>.',
      ),
      'templateBody?': type('string').describe(
        '<p>The local raw packaged AWS SAM template file of your application.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>You can specify only one of templateBody and templateUrl; otherwise an error results.</p>',
      ),
      'templateUrl?': type('string').describe(
        '<p>A link to the S3 object containing the packaged AWS SAM template of your application.</p><p>You can specify only one of templateBody and templateUrl; otherwise an error results.</p>',
      ),
    }),
  )
  .output(CreateApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApplicationsApplicationIdVersionsSemanticVersion = os
  .route({
    method: 'PUT',
    path: '/applications/{applicationId}/versions/{semanticVersion}',
    description: 'Creates an application version.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      applicationId: type('string'),
      semanticVersion: type('string'),
      'sourceCodeArchiveUrl?': type('string').describe(
        '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
      ),
      'sourceCodeUrl?': type('string').describe(
        'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
      ),
      'templateBody?': type('string').describe(
        'The raw packaged AWS SAM template of your application.',
      ),
      'templateUrl?': type('string').describe(
        'A link to the packaged AWS SAM template of your application.',
      ),
    }),
  )
  .output(CreateApplicationVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsApplicationIdChangesets = os
  .route({
    method: 'POST',
    path: '/applications/{applicationId}/changesets',
    description: 'Creates an AWS CloudFormation change set for the given application.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      applicationId: type('string'),
      'capabilities?': type(StringSchema)
        .array()
        .describe(
          '<p>A list of values that you must specify before you can deploy certain applications.\n Some applications might include resources that can affect permissions in your AWS\n account, for example, by creating new AWS Identity and Access Management (IAM) users.\n For those applications, you must explicitly acknowledge their capabilities by\n specifying this parameter.</p><p>The only valid values are CAPABILITY_IAM, CAPABILITY_NAMED_IAM,\n CAPABILITY_RESOURCE_POLICY, and CAPABILITY_AUTO_EXPAND.</p><p>The following resources require you to specify CAPABILITY_IAM or\n CAPABILITY_NAMED_IAM:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html">AWS::IAM::Group</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM::Policy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html">AWS::IAM::Role</a>.\n If the application contains IAM resources, you can specify either CAPABILITY_IAM\n or CAPABILITY_NAMED_IAM. If the application contains IAM resources\n with custom names, you must specify CAPABILITY_NAMED_IAM.</p><p>The following resources require you to specify CAPABILITY_RESOURCE_POLICY:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-lambda-permission.html">AWS::Lambda::Permission</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM:Policy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-applicationautoscaling-scalingpolicy.html">AWS::ApplicationAutoScaling::ScalingPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-policy.html">AWS::S3::BucketPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sqs-policy.html">AWS::SQS::QueuePolicy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sns-policy.html">AWS::SNS:TopicPolicy</a>.</p><p>Applications that contain one or more nested applications require you to specify\n CAPABILITY_AUTO_EXPAND.</p><p>If your application template contains any of the above resources, we recommend that you review\n all permissions associated with the application before deploying. If you don\'t specify\n this parameter for an application that requires capabilities, the call will fail.</p>',
        ),
      'changeSetName?': type('string').describe(
        'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      ),
      'clientToken?': type('string').describe(
        'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      ),
      'description?': type('string').describe(
        'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      ),
      'notificationArns?': type(StringSchema)
        .array()
        .describe(
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
        ),
      'parameterOverrides?': type(ParameterValueSchema)
        .array()
        .describe('A list of parameter values for the parameters of the application.'),
      'resourceTypes?': type(StringSchema)
        .array()
        .describe(
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
        ),
      'rollbackConfiguration?': type({
        'MonitoringTimeInMinutes?': type(IntegerSchema).and(
          type('unknown').describe(
            'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
          ),
        ),
        'RollbackTriggers?': type(ListOfRollbackTriggerSchema).and(
          type('unknown').describe(
            'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
          ),
        ),
      }).describe(
        'This property corresponds to the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
      ),
      'semanticVersion?': type('string').describe(
        '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
      ),
      stackName: type('string').describe(
        'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      ),
      'tags?': type(TagSchema)
        .array()
        .describe(
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
        ),
      'templateId?': type('string').describe(
        '<p>The UUID returned by CreateCloudFormationTemplate.</p><p>Pattern: [0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}</p>',
      ),
    }),
  )
  .output(CreateCloudFormationChangeSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsApplicationIdTemplates = os
  .route({
    method: 'POST',
    path: '/applications/{applicationId}/templates',
    description: 'Creates an AWS CloudFormation template.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      applicationId: type('string'),
      'semanticVersion?': type('string').describe(
        '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
      ),
    }),
  )
  .output(CreateCloudFormationTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationId = os
  .route({
    method: 'GET',
    path: '/applications/{applicationId}',
    description: 'Gets the specified application.',
    successDescription: 'Success',
  })
  .input(type({ applicationId: type('string'), 'semanticVersion?': type('string') }))
  .output(GetApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApplicationsApplicationId = os
  .route({
    method: 'DELETE',
    path: '/applications/{applicationId}',
    description: 'Deletes the specified application.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ applicationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApplicationsApplicationId = os
  .route({
    method: 'PATCH',
    path: '/applications/{applicationId}',
    description: 'Updates the specified application.',
    successDescription: 'Success',
  })
  .input(
    type({
      applicationId: type('string'),
      'author?': type('string').describe(
        '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
      ),
      'description?': type('string').describe(
        '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
      ),
      'homePageUrl?': type('string').describe(
        'A URL with more information about the application, for example the location of your GitHub repository for the application.',
      ),
      'labels?': type(StringSchema)
        .array()
        .describe(
          '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
        ),
      'readmeBody?': type('string').describe(
        '<p>A text readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
      ),
      'readmeUrl?': type('string').describe(
        '<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
      ),
    }),
  )
  .output(UpdateApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdPolicy = os
  .route({
    method: 'GET',
    path: '/applications/{applicationId}/policy',
    description: 'Retrieves the policy for the application.',
    successDescription: 'Success',
  })
  .input(type({ applicationId: type('string') }))
  .output(GetApplicationPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApplicationsApplicationIdPolicy = os
  .route({
    method: 'PUT',
    path: '/applications/{applicationId}/policy',
    description:
      'Sets the permission policy for an application. For the list of actions supported for this operation, see\n <a href="https://docs.aws.amazon.com/serverlessrepo/latest/devguide/access-control-resource-based.html#application-permissions">Application \n Permissions</a>\n .',
    successDescription: 'Success',
  })
  .input(
    type({
      applicationId: type('string'),
      statements: type(ApplicationPolicyStatementSchema)
        .array()
        .describe('An array of policy statements applied to the application.'),
    }),
  )
  .output(PutApplicationPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdTemplatesTemplateId = os
  .route({
    method: 'GET',
    path: '/applications/{applicationId}/templates/{templateId}',
    description: 'Gets the specified AWS CloudFormation template.',
    successDescription: 'Success',
  })
  .input(type({ applicationId: type('string'), templateId: type('string') }))
  .output(GetCloudFormationTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdDependencies = os
  .route({
    method: 'GET',
    path: '/applications/{applicationId}/dependencies',
    description: 'Retrieves the list of applications nested in the containing application.',
    successDescription: 'Success',
  })
  .input(
    type({
      applicationId: type('string'),
      'maxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string'),
      'semanticVersion?': type('string'),
      'MaxItems?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListApplicationDependenciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdVersions = os
  .route({
    method: 'GET',
    path: '/applications/{applicationId}/versions',
    description: 'Lists versions for the specified application.',
    successDescription: 'Success',
  })
  .input(
    type({
      applicationId: type('string'),
      'maxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string'),
      'MaxItems?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListApplicationVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsApplicationIdUnshare = os
  .route({
    method: 'POST',
    path: '/applications/{applicationId}/unshare',
    description:
      "<p>Unshares an application from an AWS Organization.</p><p>This operation can be called only from the organization's master account.</p>",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      applicationId: type('string'),
      organizationId: type('string').describe(
        'The AWS Organization ID to unshare the application from.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
