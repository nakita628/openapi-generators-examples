import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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

const t = initTRPC.create()

export const applicationsRouter = t.router({
  getApplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxItems: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListApplicationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          author: Schema.String.annotate({
            description:
              '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
          }),
          description: Schema.String.annotate({
            description:
              '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
          }),
          homePageUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A URL with more information about the application, for example the location of your GitHub repository for the application.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description:
                '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
            }),
          ),
          licenseBody: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>A local text file that contains the license of the app that matches the spdxLicenseID value of your application.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>Maximum size 5 MB</p><p>You can specify only one of licenseBody and licenseUrl; otherwise, an error results.</p>',
            }),
          ),
          licenseUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>A link to the S3 object that contains the license of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p><p>You can specify only one of licenseBody and licenseUrl; otherwise, an error results.</p>',
            }),
          ),
          name: Schema.String.annotate({
            description:
              '<p>The name of the application that you want to publish.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
          }),
          readmeBody: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>A local text readme file in Markdown language that contains a more detailed description of the application and how it works.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>Maximum size 5 MB</p><p>You can specify only one of readmeBody and readmeUrl; otherwise, an error results.</p>',
            }),
          ),
          readmeUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>A link to the S3 object in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p><p>You can specify only one of readmeBody and readmeUrl; otherwise, an error results.</p>',
            }),
          ),
          semanticVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
            }),
          ),
          sourceCodeArchiveUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
            }),
          ),
          sourceCodeUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
            }),
          ),
          spdxLicenseId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A valid identifier from <a href="https://spdx.org/licenses/">https://spdx.org/licenses/</a>.',
            }),
          ),
          templateBody: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>The local raw packaged AWS SAM template file of your application.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>You can specify only one of templateBody and templateUrl; otherwise an error results.</p>',
            }),
          ),
          templateUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>A link to the S3 object containing the packaged AWS SAM template of your application.</p><p>You can specify only one of templateBody and templateUrl; otherwise an error results.</p>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApplicationsApplicationIdVersionsSemanticVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.String,
          semanticVersion: Schema.String,
          sourceCodeArchiveUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
            }),
          ),
          sourceCodeUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
            }),
          ),
          templateBody: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The raw packaged AWS SAM template of your application.',
            }),
          ),
          templateUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A link to the packaged AWS SAM template of your application.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateApplicationVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdChangesets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.String,
          capabilities: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description:
                '<p>A list of values that you must specify before you can deploy certain applications.\n Some applications might include resources that can affect permissions in your AWS\n account, for example, by creating new AWS Identity and Access Management (IAM) users.\n For those applications, you must explicitly acknowledge their capabilities by\n specifying this parameter.</p><p>The only valid values are CAPABILITY_IAM, CAPABILITY_NAMED_IAM,\n CAPABILITY_RESOURCE_POLICY, and CAPABILITY_AUTO_EXPAND.</p><p>The following resources require you to specify CAPABILITY_IAM or\n CAPABILITY_NAMED_IAM:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html">AWS::IAM::Group</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM::Policy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html">AWS::IAM::Role</a>.\n If the application contains IAM resources, you can specify either CAPABILITY_IAM\n or CAPABILITY_NAMED_IAM. If the application contains IAM resources\n with custom names, you must specify CAPABILITY_NAMED_IAM.</p><p>The following resources require you to specify CAPABILITY_RESOURCE_POLICY:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-lambda-permission.html">AWS::Lambda::Permission</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM:Policy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-applicationautoscaling-scalingpolicy.html">AWS::ApplicationAutoScaling::ScalingPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-policy.html">AWS::S3::BucketPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sqs-policy.html">AWS::SQS::QueuePolicy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sns-policy.html">AWS::SNS:TopicPolicy</a>.</p><p>Applications that contain one or more nested applications require you to specify\n CAPABILITY_AUTO_EXPAND.</p><p>If your application template contains any of the above resources, we recommend that you review\n all permissions associated with the application before deploying. If you don\'t specify\n this parameter for an application that requires capabilities, the call will fail.</p>',
            }),
          ),
          changeSetName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
            }),
          ),
          clientToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
            }),
          ),
          notificationArns: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description:
                'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
            }),
          ),
          parameterOverrides: Schema.optionalKey(
            Schema.Array(ParameterValueSchema).annotate({
              description: 'A list of parameter values for the parameters of the application.',
            }),
          ),
          resourceTypes: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description:
                'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
            }),
          ),
          rollbackConfiguration: Schema.optionalKey(
            Schema.Struct({
              MonitoringTimeInMinutes: Schema.optionalKey(
                (() => {
                  const M0 = IntegerSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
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
              RollbackTriggers: Schema.optionalKey(
                (() => {
                  const M0 = ListOfRollbackTriggerSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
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
                'This property corresponds to the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
            }),
          ),
          semanticVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
            }),
          ),
          stackName: Schema.String.annotate({
            description:
              'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
          }),
          tags: Schema.optionalKey(
            Schema.Array(TagSchema).annotate({
              description:
                'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
            }),
          ),
          templateId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>The UUID returned by CreateCloudFormationTemplate.</p><p>Pattern: [0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}</p>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateCloudFormationChangeSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.String,
          semanticVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateCloudFormationTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.String,
          semanticVersion: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetApplicationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApplicationsApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.String,
          author: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
            }),
          ),
          homePageUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A URL with more information about the application, for example the location of your GitHub repository for the application.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description:
                '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
            }),
          ),
          readmeBody: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>A text readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
            }),
          ),
          readmeUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetApplicationPolicyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApplicationsApplicationIdPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.String,
          statements: Schema.Array(ApplicationPolicyStatementSchema).annotate({
            description: 'An array of policy statements applied to the application.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutApplicationPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdTemplatesTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String, templateId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCloudFormationTemplateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdDependencies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.String,
          maxItems: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          semanticVersion: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListApplicationDependenciesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.String,
          maxItems: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListApplicationVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdUnshare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.String,
          organizationId: Schema.String.annotate({
            description: 'The AWS Organization ID to unshare the application from.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
