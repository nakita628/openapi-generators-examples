import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ApplicationNameSchema,
  ApplicationVersionLifecycleConfigSchema,
  BoxedIntSchema,
  ComputeTypeSchema,
  ConfigurationOptionSettingSchema,
  ConfigurationTemplateNameSchema,
  EnvironmentHealthAttributeSchema,
  EnvironmentIdSchema,
  EnvironmentNameSchema,
  InstancesHealthAttributeSchema,
  NonEmptyStringSchema,
  OptionSpecificationSchema,
  PlatformFilterSchema,
  S3BucketSchema,
  S3KeySchema,
  SearchFilterSchema,
  SourceLocationSchema,
  SourceRepositorySchema,
  SourceTypeSchema,
  StringSchema,
  TagKeySchema,
  TagSchema,
  VersionLabelSchema,
} from './components'

export const contract = {
  getActionAbortEnvironmentUpdate: oc
    .route({
      method: 'GET',
      path: '/#Action=AbortEnvironmentUpdate',
      description:
        'Cancels in-progress environment configuration update or application version deployment.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EnvironmentId: v.optional(v.string()),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        Action: v.literal('AbortEnvironmentUpdate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionAbortEnvironmentUpdate: oc
    .route({
      method: 'POST',
      path: '/#Action=AbortEnvironmentUpdate',
      description:
        'Cancels in-progress environment configuration update or application version deployment.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('AbortEnvironmentUpdate'), Version: v.literal('2010-12-01') }),
    ),
  getActionApplyEnvironmentManagedAction: oc
    .route({
      method: 'GET',
      path: '/#Action=ApplyEnvironmentManagedAction',
      description:
        'Applies a scheduled managed action immediately. A managed action can be applied only if its status is <code>Scheduled</code>. Get the status and action ID of a managed action with <a>DescribeEnvironmentManagedActions</a>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EnvironmentName: v.optional(v.string()),
        EnvironmentId: v.optional(v.string()),
        ActionId: v.string(),
        Action: v.literal('ApplyEnvironmentManagedAction'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionApplyEnvironmentManagedAction: oc
    .route({
      method: 'POST',
      path: '/#Action=ApplyEnvironmentManagedAction',
      description:
        'Applies a scheduled managed action immediately. A managed action can be applied only if its status is <code>Scheduled</code>. Get the status and action ID of a managed action with <a>DescribeEnvironmentManagedActions</a>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('ApplyEnvironmentManagedAction'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionAssociateEnvironmentOperationsRole: oc
    .route({
      method: 'GET',
      path: '/#Action=AssociateEnvironmentOperationsRole',
      description:
        'Add or change the operations role used by an environment. After this call is made, Elastic Beanstalk uses the associated operations role for permissions to downstream services during subsequent calls acting on this environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EnvironmentName: v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40)),
        OperationsRole: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        Action: v.literal('AssociateEnvironmentOperationsRole'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionAssociateEnvironmentOperationsRole: oc
    .route({
      method: 'POST',
      path: '/#Action=AssociateEnvironmentOperationsRole',
      description:
        'Add or change the operations role used by an environment. After this call is made, Elastic Beanstalk uses the associated operations role for permissions to downstream services during subsequent calls acting on this environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('AssociateEnvironmentOperationsRole'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionCheckDNSAvailability: oc
    .route({
      method: 'GET',
      path: '/#Action=CheckDNSAvailability',
      description: 'Checks if the specified CNAME is available.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        CNAMEPrefix: v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(63)),
        Action: v.literal('CheckDNSAvailability'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionCheckDNSAvailability: oc
    .route({
      method: 'POST',
      path: '/#Action=CheckDNSAvailability',
      description: 'Checks if the specified CNAME is available.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('CheckDNSAvailability'), Version: v.literal('2010-12-01') }),
    ),
  getActionComposeEnvironments: oc
    .route({
      method: 'GET',
      path: '/#Action=ComposeEnvironments',
      description:
        'Create or update a group of environments that each run a separate component of a single application. Takes a list of version labels that specify application source bundles for each of the environments to create or update. The name of each environment and other required information must be included in the source bundles in an environment manifest named <code>env.yaml</code>. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-mgmt-compose.html">Compose Environments</a> for details.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        GroupName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19))),
        VersionLabels: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VersionLabelSchema),
          ),
        ),
        Action: v.literal('ComposeEnvironments'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionComposeEnvironments: oc
    .route({
      method: 'POST',
      path: '/#Action=ComposeEnvironments',
      description:
        'Create or update a group of environments that each run a separate component of a single application. Takes a list of version labels that specify application source bundles for each of the environments to create or update. The name of each environment and other required information must be included in the source bundles in an environment manifest named <code>env.yaml</code>. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-mgmt-compose.html">Compose Environments</a> for details.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('ComposeEnvironments'), Version: v.literal('2010-12-01') }),
    ),
  getActionCreateApplication: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateApplication',
      description:
        'Creates an application that has one configuration template named <code>default</code> and no application versions.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        ResourceLifecycleConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ServiceRole: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The ARN of an IAM service role that Elastic Beanstalk has permission to assume.</p> <p>The <code>ServiceRole</code> property is required the first time that you provide a <code>VersionLifecycleConfig</code> for the application in one of the supporting calls (<code>CreateApplication</code> or <code>UpdateApplicationResourceLifecycle</code>). After you provide it once, in either one of the calls, Elastic Beanstalk persists the Service Role with the application, and you don't need to specify it again in subsequent <code>UpdateApplicationResourceLifecycle</code> calls. You can, however, specify it in subsequent calls to change the Service Role to another value.</p>",
                    ),
                  ),
                ]),
                VersionLifecycleConfig: v.intersect([
                  ApplicationVersionLifecycleConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description('Defines lifecycle settings for application versions.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'The resource lifecycle configuration for an application. Defines lifecycle settings for resources that belong to the application, and the service role that AWS Elastic Beanstalk assumes in order to apply lifecycle settings. The version lifecycle configuration defines lifecycle settings for application versions.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
          ),
        ),
        Action: v.literal('CreateApplication'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionCreateApplication: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateApplication',
      description:
        'Creates an application that has one configuration template named <code>default</code> and no application versions.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('CreateApplication'), Version: v.literal('2010-12-01') })),
  getActionCreateApplicationVersion: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateApplicationVersion',
      description:
        "<p>Creates an application version for the specified application. You can create an application version from a source bundle in Amazon S3, a commit in AWS CodeCommit, or the output of an AWS CodeBuild build as follows:</p> <p>Specify a commit in an AWS CodeCommit repository with <code>SourceBuildInformation</code>.</p> <p>Specify a build in an AWS CodeBuild with <code>SourceBuildInformation</code> and <code>BuildConfiguration</code>.</p> <p>Specify a source bundle in S3 with <code>SourceBundle</code> </p> <p>Omit both <code>SourceBuildInformation</code> and <code>SourceBundle</code> to use the default sample application.</p> <note> <p>After you create an application version with a specified Amazon S3 bucket and key location, you can't change that Amazon S3 location. If you change the Amazon S3 location, you receive an exception when you attempt to launch an environment from the application version.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        VersionLabel: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        SourceBuildInformation: v.optional(
          v.pipe(
            v.object({
              SourceType: v.intersect([
                SourceTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The type of repository.</p> <ul> <li> <p> <code>Git</code> </p> </li> <li> <p> <code>Zip</code> </p> </li> </ul>',
                  ),
                ),
              ]),
              SourceRepository: v.intersect([
                SourceRepositorySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Location where the repository is stored.</p> <ul> <li> <p> <code>CodeCommit</code> </p> </li> <li> <p> <code>S3</code> </p> </li> </ul>',
                  ),
                ),
              ]),
              SourceLocation: v.intersect([
                SourceLocationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The location of the source code, as a formatted string, depending on the value of <code>SourceRepository</code> </p> <ul> <li> <p>For <code>CodeCommit</code>, the format is the repository name and commit ID, separated by a forward slash. For example, <code>my-git-repo/265cfa0cf6af46153527f55d6503ec030551f57a</code>.</p> </li> <li> <p>For <code>S3</code>, the format is the S3 bucket name and object key, separated by a forward slash. For example, <code>my-s3-bucket/Folders/my-source-file</code>.</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
            v.description('Location of the source code for an application version.'),
          ),
        ),
        SourceBundle: v.optional(
          v.pipe(
            v.partial(
              v.object({
                S3Bucket: v.intersect([
                  S3BucketSchema,
                  v.pipe(v.any(), v.description('The Amazon S3 bucket where the data is located.')),
                ]),
                S3Key: v.intersect([
                  S3KeySchema,
                  v.pipe(v.any(), v.description('The Amazon S3 key where the data is located.')),
                ]),
              }),
            ),
            v.description('The bucket and key of an item stored in Amazon S3.'),
          ),
        ),
        BuildConfiguration: v.optional(
          v.pipe(
            v.object({
              ArtifactName: v.optional(
                v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the artifact of the CodeBuild build. If provided, Elastic Beanstalk stores the build artifact in the S3 location <i>S3-bucket</i>/resources/<i>application-name</i>/codebuild/codebuild-<i>version-label</i>-<i>artifact-name</i>.zip. If not provided, Elastic Beanstalk stores the build artifact in the S3 location <i>S3-bucket</i>/resources/<i>application-name</i>/codebuild/codebuild-<i>version-label</i>.zip. ',
                    ),
                  ),
                ]),
              ),
              CodeBuildServiceRole: v.intersect([
                NonEmptyStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that enables AWS CodeBuild to interact with dependent AWS services on behalf of the AWS account.',
                  ),
                ),
              ]),
              ComputeType: v.optional(
                v.intersect([
                  ComputeTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Information about the compute resources the build project will use.</p> <ul> <li> <p> <code>BUILD_GENERAL1_SMALL: Use up to 3 GB memory and 2 vCPUs for builds</code> </p> </li> <li> <p> <code>BUILD_GENERAL1_MEDIUM: Use up to 7 GB memory and 4 vCPUs for builds</code> </p> </li> <li> <p> <code>BUILD_GENERAL1_LARGE: Use up to 15 GB memory and 8 vCPUs for builds</code> </p> </li> </ul>',
                    ),
                  ),
                ]),
              ),
              Image: v.intersect([
                NonEmptyStringSchema,
                v.pipe(
                  v.any(),
                  v.description('The ID of the Docker image to use for this build project.'),
                ),
              ]),
              TimeoutInMinutes: v.optional(
                v.intersect([
                  BoxedIntSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'How long in minutes, from 5 to 480 (8 hours), for AWS CodeBuild to wait until timing out any related build that does not get marked as completed. The default is 60 minutes.',
                    ),
                  ),
                ]),
              ),
            }),
            v.description('Settings for an AWS CodeBuild build.'),
          ),
        ),
        AutoCreateApplication: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Process: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
          ),
        ),
        Action: v.literal('CreateApplicationVersion'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionCreateApplicationVersion: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateApplicationVersion',
      description:
        "<p>Creates an application version for the specified application. You can create an application version from a source bundle in Amazon S3, a commit in AWS CodeCommit, or the output of an AWS CodeBuild build as follows:</p> <p>Specify a commit in an AWS CodeCommit repository with <code>SourceBuildInformation</code>.</p> <p>Specify a build in an AWS CodeBuild with <code>SourceBuildInformation</code> and <code>BuildConfiguration</code>.</p> <p>Specify a source bundle in S3 with <code>SourceBundle</code> </p> <p>Omit both <code>SourceBuildInformation</code> and <code>SourceBundle</code> to use the default sample application.</p> <note> <p>After you create an application version with a specified Amazon S3 bucket and key location, you can't change that Amazon S3 location. If you change the Amazon S3 location, you receive an exception when you attempt to launch an environment from the application version.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('CreateApplicationVersion'), Version: v.literal('2010-12-01') }),
    ),
  getActionCreateConfigurationTemplate: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateConfigurationTemplate',
      description:
        "<p>Creates an AWS Elastic Beanstalk configuration template, associated with a specific Elastic Beanstalk application. You define application configuration settings in a configuration template. You can then use the configuration template to deploy different versions of the application with the same configuration settings.</p> <p>Templates aren't associated with any environment. The <code>EnvironmentName</code> response element is always <code>null</code>.</p> <p>Related Topics</p> <ul> <li> <p> <a>DescribeConfigurationOptions</a> </p> </li> <li> <p> <a>DescribeConfigurationSettings</a> </p> </li> <li> <p> <a>ListAvailableSolutionStacks</a> </p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        TemplateName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        SolutionStackName: v.optional(v.string()),
        PlatformArn: v.optional(v.string()),
        SourceConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ApplicationName: v.intersect([
                  ApplicationNameSchema,
                  v.pipe(
                    v.any(),
                    v.description('The name of the application associated with the configuration.'),
                  ),
                ]),
                TemplateName: v.intersect([
                  ConfigurationTemplateNameSchema,
                  v.pipe(v.any(), v.description('The name of the configuration template.')),
                ]),
              }),
            ),
            v.description('A specification for an environment configuration.'),
          ),
        ),
        EnvironmentId: v.optional(v.string()),
        Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        OptionSettings: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ConfigurationOptionSettingSchema),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
          ),
        ),
        Action: v.literal('CreateConfigurationTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionCreateConfigurationTemplate: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateConfigurationTemplate',
      description:
        "<p>Creates an AWS Elastic Beanstalk configuration template, associated with a specific Elastic Beanstalk application. You define application configuration settings in a configuration template. You can then use the configuration template to deploy different versions of the application with the same configuration settings.</p> <p>Templates aren't associated with any environment. The <code>EnvironmentName</code> response element is always <code>null</code>.</p> <p>Related Topics</p> <ul> <li> <p> <a>DescribeConfigurationOptions</a> </p> </li> <li> <p> <a>DescribeConfigurationSettings</a> </p> </li> <li> <p> <a>ListAvailableSolutionStacks</a> </p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('CreateConfigurationTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionCreateEnvironment: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateEnvironment',
      description:
        'Launches an AWS Elastic Beanstalk environment for the specified application using the specified configuration.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        GroupName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19))),
        Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        CNAMEPrefix: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(63))),
        Tier: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Name: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The name of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>WebServer</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>Worker</code> </p> </li> </ul>',
                    ),
                  ),
                ]),
                Type: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The type of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>Standard</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>SQS/HTTP</code> </p> </li> </ul>',
                    ),
                  ),
                ]),
                Version: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The version of this environment tier. When you don't set a value to it, Elastic Beanstalk uses the latest compatible worker tier version.</p> <note> <p>This member is deprecated. Any specific version that you set may become out of date. We recommend leaving it unspecified.</p> </note>",
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes the properties of an environment tier'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
          ),
        ),
        VersionLabel: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        TemplateName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        SolutionStackName: v.optional(v.string()),
        PlatformArn: v.optional(v.string()),
        OptionSettings: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ConfigurationOptionSettingSchema),
          ),
        ),
        OptionsToRemove: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(OptionSpecificationSchema),
          ),
        ),
        OperationsRole: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))),
        Action: v.literal('CreateEnvironment'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionCreateEnvironment: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateEnvironment',
      description:
        'Launches an AWS Elastic Beanstalk environment for the specified application using the specified configuration.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('CreateEnvironment'), Version: v.literal('2010-12-01') })),
  getActionCreatePlatformVersion: oc
    .route({
      method: 'GET',
      path: '/#Action=CreatePlatformVersion',
      description: 'Create a new version of your custom platform.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        PlatformName: v.string(),
        PlatformVersion: v.string(),
        PlatformDefinitionBundle: v.pipe(
          v.partial(
            v.object({
              S3Bucket: v.intersect([
                S3BucketSchema,
                v.pipe(v.any(), v.description('The Amazon S3 bucket where the data is located.')),
              ]),
              S3Key: v.intersect([
                S3KeySchema,
                v.pipe(v.any(), v.description('The Amazon S3 key where the data is located.')),
              ]),
            }),
          ),
          v.description('The bucket and key of an item stored in Amazon S3.'),
        ),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        OptionSettings: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ConfigurationOptionSettingSchema),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
          ),
        ),
        Action: v.literal('CreatePlatformVersion'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionCreatePlatformVersion: oc
    .route({
      method: 'POST',
      path: '/#Action=CreatePlatformVersion',
      description: 'Create a new version of your custom platform.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('CreatePlatformVersion'), Version: v.literal('2010-12-01') }),
    ),
  getActionCreateStorageLocation: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateStorageLocation',
      description:
        'Creates a bucket in Amazon S3 to store application versions, logs, and other files used by Elastic Beanstalk environments. The Elastic Beanstalk console and EB CLI call this API the first time you create an environment in a region. If the storage location already exists, <code>CreateStorageLocation</code> still returns the bucket name but does not create a new bucket.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('CreateStorageLocation'), Version: v.literal('2010-12-01') }),
    ),
  postActionCreateStorageLocation: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateStorageLocation',
      description:
        'Creates a bucket in Amazon S3 to store application versions, logs, and other files used by Elastic Beanstalk environments. The Elastic Beanstalk console and EB CLI call this API the first time you create an environment in a region. If the storage location already exists, <code>CreateStorageLocation</code> still returns the bucket name but does not create a new bucket.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('CreateStorageLocation'), Version: v.literal('2010-12-01') }),
    ),
  getActionDeleteApplication: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteApplication',
      description:
        '<p>Deletes the specified application along with all associated versions and configurations. The application versions will not be deleted from your Amazon S3 bucket.</p> <note> <p>You cannot delete an application that has a running environment.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        TerminateEnvByForce: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('DeleteApplication'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDeleteApplication: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteApplication',
      description:
        '<p>Deletes the specified application along with all associated versions and configurations. The application versions will not be deleted from your Amazon S3 bucket.</p> <note> <p>You cannot delete an application that has a running environment.</p> </note>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DeleteApplication'), Version: v.literal('2010-12-01') })),
  getActionDeleteApplicationVersion: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteApplicationVersion',
      description:
        '<p>Deletes the specified version from the specified application.</p> <note> <p>You cannot delete an application version that is associated with a running environment.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        VersionLabel: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        DeleteSourceBundle: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('DeleteApplicationVersion'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDeleteApplicationVersion: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteApplicationVersion',
      description:
        '<p>Deletes the specified version from the specified application.</p> <note> <p>You cannot delete an application version that is associated with a running environment.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DeleteApplicationVersion'), Version: v.literal('2010-12-01') }),
    ),
  getActionDeleteConfigurationTemplate: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteConfigurationTemplate',
      description:
        "<p>Deletes the specified configuration template.</p> <note> <p>When you launch an environment using a configuration template, the environment gets a copy of the template. You can delete or modify the environment's copy of the template without affecting the running environment.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        TemplateName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        Action: v.literal('DeleteConfigurationTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDeleteConfigurationTemplate: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteConfigurationTemplate',
      description:
        "<p>Deletes the specified configuration template.</p> <note> <p>When you launch an environment using a configuration template, the environment gets a copy of the template. You can delete or modify the environment's copy of the template without affecting the running environment.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DeleteConfigurationTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionDeleteEnvironmentConfiguration: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteEnvironmentConfiguration',
      description:
        '<p>Deletes the draft configuration associated with the running environment.</p> <p>Updating a running environment with any configuration changes creates a draft configuration set. You can get the draft configuration using <a>DescribeConfigurationSettings</a> while the update is in progress or if the update fails. The <code>DeploymentStatus</code> for the draft configuration indicates whether the deployment is in process or has failed. The draft configuration remains in existence until it is deleted with this action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        EnvironmentName: v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40)),
        Action: v.literal('DeleteEnvironmentConfiguration'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDeleteEnvironmentConfiguration: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteEnvironmentConfiguration',
      description:
        '<p>Deletes the draft configuration associated with the running environment.</p> <p>Updating a running environment with any configuration changes creates a draft configuration set. You can get the draft configuration using <a>DescribeConfigurationSettings</a> while the update is in progress or if the update fails. The <code>DeploymentStatus</code> for the draft configuration indicates whether the deployment is in process or has failed. The draft configuration remains in existence until it is deleted with this action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DeleteEnvironmentConfiguration'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionDeletePlatformVersion: oc
    .route({
      method: 'GET',
      path: '/#Action=DeletePlatformVersion',
      description: 'Deletes the specified version of a custom platform.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        PlatformArn: v.optional(v.string()),
        Action: v.literal('DeletePlatformVersion'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDeletePlatformVersion: oc
    .route({
      method: 'POST',
      path: '/#Action=DeletePlatformVersion',
      description: 'Deletes the specified version of a custom platform.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DeletePlatformVersion'), Version: v.literal('2010-12-01') }),
    ),
  getActionDescribeAccountAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeAccountAttributes',
      description:
        '<p>Returns attributes related to AWS Elastic Beanstalk that are associated with the calling AWS account.</p> <p>The result currently has one set of attributes—resource quotas.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DescribeAccountAttributes'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDescribeAccountAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeAccountAttributes',
      description:
        '<p>Returns attributes related to AWS Elastic Beanstalk that are associated with the calling AWS account.</p> <p>The result currently has one set of attributes—resource quotas.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DescribeAccountAttributes'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionDescribeApplicationVersions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeApplicationVersions',
      description: 'Retrieve a list of application versions.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        VersionLabels: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VersionLabelSchema),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeApplicationVersions'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDescribeApplicationVersions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeApplicationVersions',
      description: 'Retrieve a list of application versions.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DescribeApplicationVersions'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionDescribeApplications: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeApplications',
      description: 'Returns the descriptions of existing applications.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ApplicationNameSchema),
          ),
        ),
        Action: v.literal('DescribeApplications'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDescribeApplications: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeApplications',
      description: 'Returns the descriptions of existing applications.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DescribeApplications'), Version: v.literal('2010-12-01') }),
    ),
  getActionDescribeConfigurationOptions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeConfigurationOptions',
      description:
        'Describes the configuration options that are used in a particular configuration template or environment, or that a specified solution stack defines. The description includes the values the options, their default values, and an indication of the required action on a running environment if an option value is changed.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        TemplateName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        SolutionStackName: v.optional(v.string()),
        PlatformArn: v.optional(v.string()),
        Options: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(OptionSpecificationSchema),
          ),
        ),
        Action: v.literal('DescribeConfigurationOptions'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDescribeConfigurationOptions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeConfigurationOptions',
      description:
        'Describes the configuration options that are used in a particular configuration template or environment, or that a specified solution stack defines. The description includes the values the options, their default values, and an indication of the required action on a running environment if an option value is changed.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DescribeConfigurationOptions'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionDescribeConfigurationSettings: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeConfigurationSettings',
      description:
        '<p>Returns a description of the settings for the specified configuration set, that is, either a configuration template or the configuration set associated with a running environment.</p> <p>When describing the settings for the configuration set associated with a running environment, it is possible to receive two sets of setting descriptions. One is the deployed configuration set, and the other is a draft configuration of an environment that is either in the process of deployment or that failed to deploy.</p> <p>Related Topics</p> <ul> <li> <p> <a>DeleteEnvironmentConfiguration</a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        TemplateName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        Action: v.literal('DescribeConfigurationSettings'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDescribeConfigurationSettings: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeConfigurationSettings',
      description:
        '<p>Returns a description of the settings for the specified configuration set, that is, either a configuration template or the configuration set associated with a running environment.</p> <p>When describing the settings for the configuration set associated with a running environment, it is possible to receive two sets of setting descriptions. One is the deployed configuration set, and the other is a draft configuration of an environment that is either in the process of deployment or that failed to deploy.</p> <p>Related Topics</p> <ul> <li> <p> <a>DeleteEnvironmentConfiguration</a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DescribeConfigurationSettings'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionDescribeEnvironmentHealth: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEnvironmentHealth',
      description:
        'Returns information about the overall health of the specified environment. The <b>DescribeEnvironmentHealth</b> operation is only available with AWS Elastic Beanstalk Enhanced Health.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        EnvironmentId: v.optional(v.string()),
        AttributeNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(EnvironmentHealthAttributeSchema),
          ),
        ),
        Action: v.literal('DescribeEnvironmentHealth'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDescribeEnvironmentHealth: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeEnvironmentHealth',
      description:
        'Returns information about the overall health of the specified environment. The <b>DescribeEnvironmentHealth</b> operation is only available with AWS Elastic Beanstalk Enhanced Health.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DescribeEnvironmentHealth'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionDescribeEnvironmentManagedActionHistory: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEnvironmentManagedActionHistory',
      description: "Lists an environment's completed and failed managed actions.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        EnvironmentId: v.optional(v.string()),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        NextToken: v.optional(v.string()),
        MaxItems: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        Action: v.literal('DescribeEnvironmentManagedActionHistory'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDescribeEnvironmentManagedActionHistory: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeEnvironmentManagedActionHistory',
      description: "Lists an environment's completed and failed managed actions.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxItems: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeEnvironmentManagedActionHistory'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionDescribeEnvironmentManagedActions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEnvironmentManagedActions',
      description: "Lists an environment's upcoming and in-progress managed actions.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        EnvironmentName: v.optional(v.string()),
        EnvironmentId: v.optional(v.string()),
        Status: v.optional(v.picklist(['Scheduled', 'Pending', 'Running', 'Unknown'])),
        Action: v.literal('DescribeEnvironmentManagedActions'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDescribeEnvironmentManagedActions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeEnvironmentManagedActions',
      description: "Lists an environment's upcoming and in-progress managed actions.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DescribeEnvironmentManagedActions'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionDescribeEnvironmentResources: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEnvironmentResources',
      description: 'Returns AWS resources for this environment.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EnvironmentId: v.optional(v.string()),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        Action: v.literal('DescribeEnvironmentResources'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDescribeEnvironmentResources: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeEnvironmentResources',
      description: 'Returns AWS resources for this environment.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DescribeEnvironmentResources'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionDescribeEnvironments: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEnvironments',
      description: 'Returns descriptions for existing environments.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        VersionLabel: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        EnvironmentIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(EnvironmentIdSchema),
          ),
        ),
        EnvironmentNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(EnvironmentNameSchema),
          ),
        ),
        IncludeDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        IncludedDeletedBackTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeEnvironments'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDescribeEnvironments: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeEnvironments',
      description: 'Returns descriptions for existing environments.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DescribeEnvironments'), Version: v.literal('2010-12-01') }),
    ),
  getActionDescribeEvents: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEvents',
      description:
        '<p>Returns list of event descriptions matching criteria up to the last 6 weeks.</p> <note> <p>This action returns the most recent 1,000 events from the specified <code>NextToken</code>.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        VersionLabel: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        TemplateName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        EnvironmentId: v.optional(v.string()),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        PlatformArn: v.optional(v.string()),
        RequestId: v.optional(v.string()),
        Severity: v.optional(v.picklist(['TRACE', 'DEBUG', 'INFO', 'WARN', 'ERROR', 'FATAL'])),
        StartTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        EndTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeEvents'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDescribeEvents: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeEvents',
      description:
        '<p>Returns list of event descriptions matching criteria up to the last 6 weeks.</p> <note> <p>This action returns the most recent 1,000 events from the specified <code>NextToken</code>.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeEvents'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionDescribeInstancesHealth: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeInstancesHealth',
      description:
        'Retrieves detailed information about the health of instances in your AWS Elastic Beanstalk. This operation requires <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced.html">enhanced health reporting</a>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        EnvironmentId: v.optional(v.string()),
        AttributeNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(InstancesHealthAttributeSchema),
          ),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        Action: v.literal('DescribeInstancesHealth'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDescribeInstancesHealth: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeInstancesHealth',
      description:
        'Retrieves detailed information about the health of instances in your AWS Elastic Beanstalk. This operation requires <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced.html">enhanced health reporting</a>.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DescribeInstancesHealth'), Version: v.literal('2010-12-01') }),
    ),
  getActionDescribePlatformVersion: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribePlatformVersion',
      description:
        '<p>Describes a platform version. Provides full details. Compare to <a>ListPlatformVersions</a>, which provides summary information about a list of platform versions.</p> <p>For definitions of platform version and other platform-related terms, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-glossary.html">AWS Elastic Beanstalk Platforms Glossary</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        PlatformArn: v.optional(v.string()),
        Action: v.literal('DescribePlatformVersion'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDescribePlatformVersion: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribePlatformVersion',
      description:
        '<p>Describes a platform version. Provides full details. Compare to <a>ListPlatformVersions</a>, which provides summary information about a list of platform versions.</p> <p>For definitions of platform version and other platform-related terms, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-glossary.html">AWS Elastic Beanstalk Platforms Glossary</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DescribePlatformVersion'), Version: v.literal('2010-12-01') }),
    ),
  getActionDisassociateEnvironmentOperationsRole: oc
    .route({
      method: 'GET',
      path: '/#Action=DisassociateEnvironmentOperationsRole',
      description:
        'Disassociate the operations role from an environment. After this call is made, Elastic Beanstalk uses the caller\'s permissions for permissions to downstream services during subsequent calls acting on this environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EnvironmentName: v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40)),
        Action: v.literal('DisassociateEnvironmentOperationsRole'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionDisassociateEnvironmentOperationsRole: oc
    .route({
      method: 'POST',
      path: '/#Action=DisassociateEnvironmentOperationsRole',
      description:
        'Disassociate the operations role from an environment. After this call is made, Elastic Beanstalk uses the caller\'s permissions for permissions to downstream services during subsequent calls acting on this environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DisassociateEnvironmentOperationsRole'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionListAvailableSolutionStacks: oc
    .route({
      method: 'GET',
      path: '/#Action=ListAvailableSolutionStacks',
      description:
        'Returns a list of the available solution stack names, with the public version first and then in reverse chronological order.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('ListAvailableSolutionStacks'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionListAvailableSolutionStacks: oc
    .route({
      method: 'POST',
      path: '/#Action=ListAvailableSolutionStacks',
      description:
        'Returns a list of the available solution stack names, with the public version first and then in reverse chronological order.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('ListAvailableSolutionStacks'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionListPlatformBranches: oc
    .route({
      method: 'GET',
      path: '/#Action=ListPlatformBranches',
      description:
        '<p>Lists the platform branches available for your account in an AWS Region. Provides summary information about each platform branch.</p> <p>For definitions of platform branch and other platform-related terms, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-glossary.html">AWS Elastic Beanstalk Platforms Glossary</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SearchFilterSchema),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListPlatformBranches'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionListPlatformBranches: oc
    .route({
      method: 'POST',
      path: '/#Action=ListPlatformBranches',
      description:
        '<p>Lists the platform branches available for your account in an AWS Region. Provides summary information about each platform branch.</p> <p>For definitions of platform branch and other platform-related terms, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-glossary.html">AWS Elastic Beanstalk Platforms Glossary</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListPlatformBranches'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionListPlatformVersions: oc
    .route({
      method: 'GET',
      path: '/#Action=ListPlatformVersions',
      description:
        '<p>Lists the platform versions available for your account in an AWS Region. Provides summary information about each platform version. Compare to <a>DescribePlatformVersion</a>, which provides full details about a single platform version.</p> <p>For definitions of platform version and other platform-related terms, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-glossary.html">AWS Elastic Beanstalk Platforms Glossary</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PlatformFilterSchema),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListPlatformVersions'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionListPlatformVersions: oc
    .route({
      method: 'POST',
      path: '/#Action=ListPlatformVersions',
      description:
        '<p>Lists the platform versions available for your account in an AWS Region. Provides summary information about each platform version. Compare to <a>DescribePlatformVersion</a>, which provides full details about a single platform version.</p> <p>For definitions of platform version and other platform-related terms, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-glossary.html">AWS Elastic Beanstalk Platforms Glossary</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListPlatformVersions'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionListTagsForResource: oc
    .route({
      method: 'GET',
      path: '/#Action=ListTagsForResource',
      description:
        '<p>Return the tags applied to an AWS Elastic Beanstalk resource. The response contains a list of tag key-value pairs.</p> <p>Elastic Beanstalk supports tagging of all of its resources. For details about resource tagging, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/applications-tagging-resources.html">Tagging Application Resources</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.string(),
        Action: v.literal('ListTagsForResource'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#Action=ListTagsForResource',
      description:
        '<p>Return the tags applied to an AWS Elastic Beanstalk resource. The response contains a list of tag key-value pairs.</p> <p>Elastic Beanstalk supports tagging of all of its resources. For details about resource tagging, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/applications-tagging-resources.html">Tagging Application Resources</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('ListTagsForResource'), Version: v.literal('2010-12-01') }),
    ),
  getActionRebuildEnvironment: oc
    .route({
      method: 'GET',
      path: '/#Action=RebuildEnvironment',
      description:
        'Deletes and recreates all of the AWS resources (for example: the Auto Scaling group, load balancer, etc.) for a specified environment and forces a restart.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EnvironmentId: v.optional(v.string()),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        Action: v.literal('RebuildEnvironment'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionRebuildEnvironment: oc
    .route({
      method: 'POST',
      path: '/#Action=RebuildEnvironment',
      description:
        'Deletes and recreates all of the AWS resources (for example: the Auto Scaling group, load balancer, etc.) for a specified environment and forces a restart.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('RebuildEnvironment'), Version: v.literal('2010-12-01') })),
  getActionRequestEnvironmentInfo: oc
    .route({
      method: 'GET',
      path: '/#Action=RequestEnvironmentInfo',
      description:
        '<p>Initiates a request to compile the specified type of information of the deployed environment.</p> <p> Setting the <code>InfoType</code> to <code>tail</code> compiles the last lines from the application server log files of every Amazon EC2 instance in your environment. </p> <p> Setting the <code>InfoType</code> to <code>bundle</code> compresses the application server log files for every Amazon EC2 instance into a <code>.zip</code> file. Legacy and .NET containers do not support bundle logs. </p> <p> Use <a>RetrieveEnvironmentInfo</a> to obtain the set of logs. </p> <p>Related Topics</p> <ul> <li> <p> <a>RetrieveEnvironmentInfo</a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EnvironmentId: v.optional(v.string()),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        InfoType: v.picklist(['tail', 'bundle']),
        Action: v.literal('RequestEnvironmentInfo'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionRequestEnvironmentInfo: oc
    .route({
      method: 'POST',
      path: '/#Action=RequestEnvironmentInfo',
      description:
        '<p>Initiates a request to compile the specified type of information of the deployed environment.</p> <p> Setting the <code>InfoType</code> to <code>tail</code> compiles the last lines from the application server log files of every Amazon EC2 instance in your environment. </p> <p> Setting the <code>InfoType</code> to <code>bundle</code> compresses the application server log files for every Amazon EC2 instance into a <code>.zip</code> file. Legacy and .NET containers do not support bundle logs. </p> <p> Use <a>RetrieveEnvironmentInfo</a> to obtain the set of logs. </p> <p>Related Topics</p> <ul> <li> <p> <a>RetrieveEnvironmentInfo</a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('RequestEnvironmentInfo'), Version: v.literal('2010-12-01') }),
    ),
  getActionRestartAppServer: oc
    .route({
      method: 'GET',
      path: '/#Action=RestartAppServer',
      description:
        'Causes the environment to restart the application container server running on each Amazon EC2 instance.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EnvironmentId: v.optional(v.string()),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        Action: v.literal('RestartAppServer'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionRestartAppServer: oc
    .route({
      method: 'POST',
      path: '/#Action=RestartAppServer',
      description:
        'Causes the environment to restart the application container server running on each Amazon EC2 instance.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('RestartAppServer'), Version: v.literal('2010-12-01') })),
  getActionRetrieveEnvironmentInfo: oc
    .route({
      method: 'GET',
      path: '/#Action=RetrieveEnvironmentInfo',
      description:
        '<p>Retrieves the compiled information from a <a>RequestEnvironmentInfo</a> request.</p> <p>Related Topics</p> <ul> <li> <p> <a>RequestEnvironmentInfo</a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EnvironmentId: v.optional(v.string()),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        InfoType: v.picklist(['tail', 'bundle']),
        Action: v.literal('RetrieveEnvironmentInfo'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionRetrieveEnvironmentInfo: oc
    .route({
      method: 'POST',
      path: '/#Action=RetrieveEnvironmentInfo',
      description:
        '<p>Retrieves the compiled information from a <a>RequestEnvironmentInfo</a> request.</p> <p>Related Topics</p> <ul> <li> <p> <a>RequestEnvironmentInfo</a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('RetrieveEnvironmentInfo'), Version: v.literal('2010-12-01') }),
    ),
  getActionSwapEnvironmentCNAMEs: oc
    .route({
      method: 'GET',
      path: '/#Action=SwapEnvironmentCNAMEs',
      description: 'Swaps the CNAMEs of two environments.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        SourceEnvironmentId: v.optional(v.string()),
        SourceEnvironmentName: v.optional(
          v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40)),
        ),
        DestinationEnvironmentId: v.optional(v.string()),
        DestinationEnvironmentName: v.optional(
          v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40)),
        ),
        Action: v.literal('SwapEnvironmentCNAMEs'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionSwapEnvironmentCNAMEs: oc
    .route({
      method: 'POST',
      path: '/#Action=SwapEnvironmentCNAMEs',
      description: 'Swaps the CNAMEs of two environments.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('SwapEnvironmentCNAMEs'), Version: v.literal('2010-12-01') }),
    ),
  getActionTerminateEnvironment: oc
    .route({
      method: 'GET',
      path: '/#Action=TerminateEnvironment',
      description: 'Terminates the specified environment.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EnvironmentId: v.optional(v.string()),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        TerminateResources: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ForceTerminate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('TerminateEnvironment'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionTerminateEnvironment: oc
    .route({
      method: 'POST',
      path: '/#Action=TerminateEnvironment',
      description: 'Terminates the specified environment.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('TerminateEnvironment'), Version: v.literal('2010-12-01') }),
    ),
  getActionUpdateApplication: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateApplication',
      description:
        '<p>Updates the specified application to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear these properties, specify an empty string.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        Action: v.literal('UpdateApplication'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionUpdateApplication: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdateApplication',
      description:
        '<p>Updates the specified application to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear these properties, specify an empty string.</p> </note>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('UpdateApplication'), Version: v.literal('2010-12-01') })),
  getActionUpdateApplicationResourceLifecycle: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateApplicationResourceLifecycle',
      description: 'Modifies lifecycle settings for an application.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        ResourceLifecycleConfig: v.pipe(
          v.partial(
            v.object({
              ServiceRole: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "<p>The ARN of an IAM service role that Elastic Beanstalk has permission to assume.</p> <p>The <code>ServiceRole</code> property is required the first time that you provide a <code>VersionLifecycleConfig</code> for the application in one of the supporting calls (<code>CreateApplication</code> or <code>UpdateApplicationResourceLifecycle</code>). After you provide it once, in either one of the calls, Elastic Beanstalk persists the Service Role with the application, and you don't need to specify it again in subsequent <code>UpdateApplicationResourceLifecycle</code> calls. You can, however, specify it in subsequent calls to change the Service Role to another value.</p>",
                  ),
                ),
              ]),
              VersionLifecycleConfig: v.intersect([
                ApplicationVersionLifecycleConfigSchema,
                v.pipe(
                  v.any(),
                  v.description('Defines lifecycle settings for application versions.'),
                ),
              ]),
            }),
          ),
          v.description(
            'The resource lifecycle configuration for an application. Defines lifecycle settings for resources that belong to the application, and the service role that AWS Elastic Beanstalk assumes in order to apply lifecycle settings. The version lifecycle configuration defines lifecycle settings for application versions.',
          ),
        ),
        Action: v.literal('UpdateApplicationResourceLifecycle'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionUpdateApplicationResourceLifecycle: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdateApplicationResourceLifecycle',
      description: 'Modifies lifecycle settings for an application.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('UpdateApplicationResourceLifecycle'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionUpdateApplicationVersion: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateApplicationVersion',
      description:
        '<p>Updates the specified application version to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear properties, specify an empty string.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        VersionLabel: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        Action: v.literal('UpdateApplicationVersion'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionUpdateApplicationVersion: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdateApplicationVersion',
      description:
        '<p>Updates the specified application version to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear properties, specify an empty string.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('UpdateApplicationVersion'), Version: v.literal('2010-12-01') }),
    ),
  getActionUpdateConfigurationTemplate: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateConfigurationTemplate',
      description:
        '<p>Updates the specified configuration template to have the specified properties or configuration option values.</p> <note> <p>If a property (for example, <code>ApplicationName</code>) is not provided, its value remains unchanged. To clear such properties, specify an empty string.</p> </note> <p>Related Topics</p> <ul> <li> <p> <a>DescribeConfigurationOptions</a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        TemplateName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        OptionSettings: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ConfigurationOptionSettingSchema),
          ),
        ),
        OptionsToRemove: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(OptionSpecificationSchema),
          ),
        ),
        Action: v.literal('UpdateConfigurationTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionUpdateConfigurationTemplate: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdateConfigurationTemplate',
      description:
        '<p>Updates the specified configuration template to have the specified properties or configuration option values.</p> <note> <p>If a property (for example, <code>ApplicationName</code>) is not provided, its value remains unchanged. To clear such properties, specify an empty string.</p> </note> <p>Related Topics</p> <ul> <li> <p> <a>DescribeConfigurationOptions</a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('UpdateConfigurationTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  getActionUpdateEnvironment: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateEnvironment',
      description:
        '<p>Updates the environment description, deploys a new application version, updates the configuration settings to an entirely new configuration template, or updates select configuration option values in the running environment.</p> <p> Attempting to update both the release and configuration is not allowed and AWS Elastic Beanstalk returns an <code>InvalidParameterCombination</code> error. </p> <p> When updating the configuration settings to a new template or individual settings, a draft configuration is created and <a>DescribeConfigurationSettings</a> for this environment returns two setting descriptions with different <code>DeploymentStatus</code> values. </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        EnvironmentId: v.optional(v.string()),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        GroupName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19))),
        Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        Tier: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Name: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The name of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>WebServer</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>Worker</code> </p> </li> </ul>',
                    ),
                  ),
                ]),
                Type: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The type of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>Standard</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>SQS/HTTP</code> </p> </li> </ul>',
                    ),
                  ),
                ]),
                Version: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The version of this environment tier. When you don't set a value to it, Elastic Beanstalk uses the latest compatible worker tier version.</p> <note> <p>This member is deprecated. Any specific version that you set may become out of date. We recommend leaving it unspecified.</p> </note>",
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes the properties of an environment tier'),
          ),
        ),
        VersionLabel: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        TemplateName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        SolutionStackName: v.optional(v.string()),
        PlatformArn: v.optional(v.string()),
        OptionSettings: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ConfigurationOptionSettingSchema),
          ),
        ),
        OptionsToRemove: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(OptionSpecificationSchema),
          ),
        ),
        Action: v.literal('UpdateEnvironment'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionUpdateEnvironment: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdateEnvironment',
      description:
        '<p>Updates the environment description, deploys a new application version, updates the configuration settings to an entirely new configuration template, or updates select configuration option values in the running environment.</p> <p> Attempting to update both the release and configuration is not allowed and AWS Elastic Beanstalk returns an <code>InvalidParameterCombination</code> error. </p> <p> When updating the configuration settings to a new template or individual settings, a draft configuration is created and <a>DescribeConfigurationSettings</a> for this environment returns two setting descriptions with different <code>DeploymentStatus</code> values. </p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('UpdateEnvironment'), Version: v.literal('2010-12-01') })),
  getActionUpdateTagsForResource: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateTagsForResource',
      description:
        '<p>Update the list of tags applied to an AWS Elastic Beanstalk resource. Two lists can be passed: <code>TagsToAdd</code> for tags to add or update, and <code>TagsToRemove</code>.</p> <p>Elastic Beanstalk supports tagging of all of its resources. For details about resource tagging, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/applications-tagging-resources.html">Tagging Application Resources</a>.</p> <p>If you create a custom IAM user policy to control permission to this operation, specify one of the following two virtual actions (or both) instead of the API operation name:</p> <dl> <dt>elasticbeanstalk:AddTags</dt> <dd> <p>Controls permission to call <code>UpdateTagsForResource</code> and pass a list of tags to add in the <code>TagsToAdd</code> parameter.</p> </dd> <dt>elasticbeanstalk:RemoveTags</dt> <dd> <p>Controls permission to call <code>UpdateTagsForResource</code> and pass a list of tag keys to remove in the <code>TagsToRemove</code> parameter.</p> </dd> </dl> <p>For details about creating a custom user policy, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/AWSHowTo.iam.managed-policies.html#AWSHowTo.iam.policies">Creating a Custom User Policy</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.string(),
        TagsToAdd: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
          ),
        ),
        TagsToRemove: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagKeySchema),
          ),
        ),
        Action: v.literal('UpdateTagsForResource'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionUpdateTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdateTagsForResource',
      description:
        '<p>Update the list of tags applied to an AWS Elastic Beanstalk resource. Two lists can be passed: <code>TagsToAdd</code> for tags to add or update, and <code>TagsToRemove</code>.</p> <p>Elastic Beanstalk supports tagging of all of its resources. For details about resource tagging, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/applications-tagging-resources.html">Tagging Application Resources</a>.</p> <p>If you create a custom IAM user policy to control permission to this operation, specify one of the following two virtual actions (or both) instead of the API operation name:</p> <dl> <dt>elasticbeanstalk:AddTags</dt> <dd> <p>Controls permission to call <code>UpdateTagsForResource</code> and pass a list of tags to add in the <code>TagsToAdd</code> parameter.</p> </dd> <dt>elasticbeanstalk:RemoveTags</dt> <dd> <p>Controls permission to call <code>UpdateTagsForResource</code> and pass a list of tag keys to remove in the <code>TagsToRemove</code> parameter.</p> </dd> </dl> <p>For details about creating a custom user policy, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/AWSHowTo.iam.managed-policies.html#AWSHowTo.iam.policies">Creating a Custom User Policy</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('UpdateTagsForResource'), Version: v.literal('2010-12-01') }),
    ),
  getActionValidateConfigurationSettings: oc
    .route({
      method: 'GET',
      path: '/#Action=ValidateConfigurationSettings',
      description:
        '<p>Takes a set of configuration settings and either a configuration template or environment, and determines whether those values are valid.</p> <p>This action returns a list of messages indicating any errors or warnings associated with the selection of option values.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        TemplateName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        OptionSettings: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ConfigurationOptionSettingSchema),
        ),
        Action: v.literal('ValidateConfigurationSettings'),
        Version: v.literal('2010-12-01'),
      }),
    ),
  postActionValidateConfigurationSettings: oc
    .route({
      method: 'POST',
      path: '/#Action=ValidateConfigurationSettings',
      description:
        '<p>Takes a set of configuration settings and either a configuration template or environment, and determines whether those values are valid.</p> <p>This action returns a list of messages indicating any errors or warnings associated with the selection of option values.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('ValidateConfigurationSettings'),
        Version: v.literal('2010-12-01'),
      }),
    ),
}
