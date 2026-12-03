import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxItems: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      MaxItems: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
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
    z.object({
      author: z
        .string()
        .meta({
          description:
            '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
        }),
      description: z
        .string()
        .meta({
          description:
            '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
        }),
      homePageUrl: z
        .string()
        .meta({
          description:
            'A URL with more information about the application, for example the location of your GitHub repository for the application.',
        })
        .exactOptional(),
      labels: z
        .array(StringSchema)
        .meta({
          description:
            '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
        })
        .exactOptional(),
      licenseBody: z
        .string()
        .meta({
          description:
            '<p>A local text file that contains the license of the app that matches the spdxLicenseID value of your application.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>Maximum size 5 MB</p><p>You can specify only one of licenseBody and licenseUrl; otherwise, an error results.</p>',
        })
        .exactOptional(),
      licenseUrl: z
        .string()
        .meta({
          description:
            '<p>A link to the S3 object that contains the license of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p><p>You can specify only one of licenseBody and licenseUrl; otherwise, an error results.</p>',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            '<p>The name of the application that you want to publish.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
        }),
      readmeBody: z
        .string()
        .meta({
          description:
            '<p>A local text readme file in Markdown language that contains a more detailed description of the application and how it works.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>Maximum size 5 MB</p><p>You can specify only one of readmeBody and readmeUrl; otherwise, an error results.</p>',
        })
        .exactOptional(),
      readmeUrl: z
        .string()
        .meta({
          description:
            '<p>A link to the S3 object in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p><p>You can specify only one of readmeBody and readmeUrl; otherwise, an error results.</p>',
        })
        .exactOptional(),
      semanticVersion: z
        .string()
        .meta({
          description:
            '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
        })
        .exactOptional(),
      sourceCodeArchiveUrl: z
        .string()
        .meta({
          description:
            '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
        })
        .exactOptional(),
      sourceCodeUrl: z
        .string()
        .meta({
          description:
            'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
        })
        .exactOptional(),
      spdxLicenseId: z
        .string()
        .meta({
          description:
            'A valid identifier from <a href="https://spdx.org/licenses/">https://spdx.org/licenses/</a>.',
        })
        .exactOptional(),
      templateBody: z
        .string()
        .meta({
          description:
            '<p>The local raw packaged AWS SAM template file of your application.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>You can specify only one of templateBody and templateUrl; otherwise an error results.</p>',
        })
        .exactOptional(),
      templateUrl: z
        .string()
        .meta({
          description:
            '<p>A link to the S3 object containing the packaged AWS SAM template of your application.</p><p>You can specify only one of templateBody and templateUrl; otherwise an error results.</p>',
        })
        .exactOptional(),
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
    z.object({
      applicationId: z.string(),
      semanticVersion: z.string(),
      sourceCodeArchiveUrl: z
        .string()
        .meta({
          description:
            '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
        })
        .exactOptional(),
      sourceCodeUrl: z
        .string()
        .meta({
          description:
            'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
        })
        .exactOptional(),
      templateBody: z
        .string()
        .meta({ description: 'The raw packaged AWS SAM template of your application.' })
        .exactOptional(),
      templateUrl: z
        .string()
        .meta({ description: 'A link to the packaged AWS SAM template of your application.' })
        .exactOptional(),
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
    z.object({
      applicationId: z.string(),
      capabilities: z
        .array(StringSchema)
        .meta({
          description:
            '<p>A list of values that you must specify before you can deploy certain applications.\n Some applications might include resources that can affect permissions in your AWS\n account, for example, by creating new AWS Identity and Access Management (IAM) users.\n For those applications, you must explicitly acknowledge their capabilities by\n specifying this parameter.</p><p>The only valid values are CAPABILITY_IAM, CAPABILITY_NAMED_IAM,\n CAPABILITY_RESOURCE_POLICY, and CAPABILITY_AUTO_EXPAND.</p><p>The following resources require you to specify CAPABILITY_IAM or\n CAPABILITY_NAMED_IAM:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html">AWS::IAM::Group</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM::Policy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html">AWS::IAM::Role</a>.\n If the application contains IAM resources, you can specify either CAPABILITY_IAM\n or CAPABILITY_NAMED_IAM. If the application contains IAM resources\n with custom names, you must specify CAPABILITY_NAMED_IAM.</p><p>The following resources require you to specify CAPABILITY_RESOURCE_POLICY:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-lambda-permission.html">AWS::Lambda::Permission</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM:Policy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-applicationautoscaling-scalingpolicy.html">AWS::ApplicationAutoScaling::ScalingPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-policy.html">AWS::S3::BucketPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sqs-policy.html">AWS::SQS::QueuePolicy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sns-policy.html">AWS::SNS:TopicPolicy</a>.</p><p>Applications that contain one or more nested applications require you to specify\n CAPABILITY_AUTO_EXPAND.</p><p>If your application template contains any of the above resources, we recommend that you review\n all permissions associated with the application before deploying. If you don\'t specify\n this parameter for an application that requires capabilities, the call will fail.</p>',
        })
        .exactOptional(),
      changeSetName: z
        .string()
        .meta({
          description:
            'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
        })
        .exactOptional(),
      clientToken: z
        .string()
        .meta({
          description:
            'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description:
            'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
        })
        .exactOptional(),
      notificationArns: z
        .array(StringSchema)
        .meta({
          description:
            'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
        })
        .exactOptional(),
      parameterOverrides: z
        .array(ParameterValueSchema)
        .meta({ description: 'A list of parameter values for the parameters of the application.' })
        .exactOptional(),
      resourceTypes: z
        .array(StringSchema)
        .meta({
          description:
            'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
        })
        .exactOptional(),
      rollbackConfiguration: z
        .object({
          MonitoringTimeInMinutes: z
            .intersection(
              IntegerSchema,
              z
                .any()
                .meta({
                  description:
                    'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
                }),
            )
            .exactOptional(),
          RollbackTriggers: z
            .intersection(
              ListOfRollbackTriggerSchema,
              z
                .any()
                .meta({
                  description:
                    'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'This property corresponds to the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
        })
        .exactOptional(),
      semanticVersion: z
        .string()
        .meta({
          description:
            '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
        })
        .exactOptional(),
      stackName: z
        .string()
        .meta({
          description:
            'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
        }),
      tags: z
        .array(TagSchema)
        .meta({
          description:
            'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
        })
        .exactOptional(),
      templateId: z
        .string()
        .meta({
          description:
            '<p>The UUID returned by CreateCloudFormationTemplate.</p><p>Pattern: [0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}</p>',
        })
        .exactOptional(),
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
    z.object({
      applicationId: z.string(),
      semanticVersion: z
        .string()
        .meta({
          description:
            '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
        })
        .exactOptional(),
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
  .input(z.object({ applicationId: z.string(), semanticVersion: z.string().exactOptional() }))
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
  .input(z.object({ applicationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApplicationsApplicationId = os
  .route({
    method: 'PATCH',
    path: '/applications/{applicationId}',
    description: 'Updates the specified application.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      applicationId: z.string(),
      author: z
        .string()
        .meta({
          description:
            '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description:
            '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
        })
        .exactOptional(),
      homePageUrl: z
        .string()
        .meta({
          description:
            'A URL with more information about the application, for example the location of your GitHub repository for the application.',
        })
        .exactOptional(),
      labels: z
        .array(StringSchema)
        .meta({
          description:
            '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
        })
        .exactOptional(),
      readmeBody: z
        .string()
        .meta({
          description:
            '<p>A text readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
        })
        .exactOptional(),
      readmeUrl: z
        .string()
        .meta({
          description:
            '<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
        })
        .exactOptional(),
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
  .input(z.object({ applicationId: z.string() }))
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
    z.object({
      applicationId: z.string(),
      statements: z
        .array(ApplicationPolicyStatementSchema)
        .meta({ description: 'An array of policy statements applied to the application.' }),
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
  .input(z.object({ applicationId: z.string(), templateId: z.string() }))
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
    z.object({
      applicationId: z.string(),
      maxItems: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      semanticVersion: z.string().exactOptional(),
      MaxItems: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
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
    z.object({
      applicationId: z.string(),
      maxItems: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      MaxItems: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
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
    z.object({
      applicationId: z.string(),
      organizationId: z
        .string()
        .meta({ description: 'The AWS Organization ID to unshare the application from.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
