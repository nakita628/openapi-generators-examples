import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AssociateResourceResponseSchema,
  BaseScreenshotsSchema,
  BlobSchema,
  CanaryNameSchema,
  CodeHandlerSchema,
  CreateCanaryResponseSchema,
  CreateGroupResponseSchema,
  DeleteCanaryResponseSchema,
  DeleteGroupResponseSchema,
  DescribeCanariesLastRunResponseSchema,
  DescribeCanariesResponseSchema,
  DescribeRuntimeVersionsResponseSchema,
  DisassociateResourceResponseSchema,
  EnvironmentVariablesMapSchema,
  GetCanaryResponseSchema,
  GetCanaryRunsResponseSchema,
  GetGroupResponseSchema,
  ListAssociatedGroupsResponseSchema,
  ListGroupResourcesResponseSchema,
  ListGroupsResponseSchema,
  ListTagsForResourceResponseSchema,
  MaxFifteenMinutesInSecondsSchema,
  MaxOneYearInSecondsSchema,
  MaxSize3008Schema,
  NullableBooleanSchema,
  S3EncryptionConfigSchema,
  SecurityGroupIdsSchema,
  StartCanaryResponseSchema,
  StopCanaryResponseSchema,
  StringSchema,
  SubnetIdsSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
  UpdateCanaryResponseSchema,
} from './components'

export const contract = {
  patchGroupGroupIdentifierAssociate: oc
    .route({
      method: 'PATCH',
      path: '/group/{groupIdentifier}/associate',
      description:
        '<p>Associates a canary with a group. Using groups can help you with managing and automating your canaries, and you can also view aggregated run results and statistics for all canaries in a group. </p> <p>You must run this operation in the Region where the canary exists.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        groupIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ResourceArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
          v.description(
            'The ARN of the canary that you want to associate with the specified group.',
          ),
        ),
      }),
    )
    .output(AssociateResourceResponseSchema),
  postCanary: oc
    .route({
      method: 'POST',
      path: '/canary',
      description:
        '<p>Creates a canary. Canaries are scripts that monitor your endpoints and APIs from the outside-in. Canaries help you check the availability and latency of your web services and troubleshoot anomalies by investigating load time data, screenshots of the UI, logs, and metrics. You can set up a canary to run continuously or just once. </p> <p>Do not use <code>CreateCanary</code> to modify an existing canary. Use <a href="https://docs.aws.amazon.com/AmazonSynthetics/latest/APIReference/API_UpdateCanary.html">UpdateCanary</a> instead.</p> <p>To create canaries, you must have the <code>CloudWatchSyntheticsFullAccess</code> policy. If you are creating a new IAM role for the canary, you also need the <code>iam:CreateRole</code>, <code>iam:CreatePolicy</code> and <code>iam:AttachRolePolicy</code> permissions. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Roles">Necessary Roles and Permissions</a>.</p> <p>Do not include secrets or proprietary information in your canary names. The canary name makes up part of the Amazon Resource Name (ARN) for the canary, and the ARN is included in outbound calls over the internet. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/servicelens_canaries_security.html">Security Considerations for Synthetics Canaries</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9a-z_\-]+$/), v.minCodePoints(1), v.maxCodePoints(21)),
          v.description(
            '<p>The name for this canary. Be sure to give it a descriptive name that distinguishes it from other canaries in your account.</p> <p>Do not include secrets or proprietary information in your canary names. The canary name makes up part of the canary ARN, and the ARN is included in outbound calls over the internet. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/servicelens_canaries_security.html">Security Considerations for Synthetics Canaries</a>.</p>',
          ),
        ),
        Code: v.pipe(
          v.partial(
            v.object({
              S3Bucket: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'If your canary script is located in S3, specify the bucket name here. Do not include <code>s3://</code> as the start of the bucket name.',
                  ),
                ),
              ]),
              S3Key: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The S3 key of your script. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingObjects.html">Working with Amazon S3 Objects</a>.',
                  ),
                ),
              ]),
              S3Version: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The S3 version ID of your script.')),
              ]),
              ZipFile: v.intersect([
                BlobSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>If you input your canary script directly into the canary instead of referring to an S3 location, the value of this parameter is the base64-encoded contents of the .zip file that contains the script. It must be smaller than 225 Kb.</p> <p>For large canary scripts, we recommend that you use an S3 location instead of inputting it directly with this parameter.</p>',
                  ),
                ),
              ]),
              Handler: v.intersect([
                CodeHandlerSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The entry point to use for the source code when running the canary. For canaries that use the <code>syn-python-selenium-1.0</code> runtime or a <code>syn-nodejs.puppeteer</code> runtime earlier than <code>syn-nodejs.puppeteer-3.4</code>, the handler must be specified as <code> <i>fileName</i>.handler</code>. For <code>syn-python-selenium-1.1</code>, <code>syn-nodejs.puppeteer-3.4</code>, and later runtimes, the handler can be specified as <code> <i>fileName</i>.<i>functionName</i> </code>, or you can specify a folder where canary scripts reside as <code> <i>folder</i>/<i>fileName</i>.<i>functionName</i> </code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Use this structure to input your script code for the canary. This structure contains the Lambda handler with the location where the canary should start running the script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. If the script was passed into the canary directly, the script code is contained in the value of <code>Zipfile</code>. ',
          ),
        ),
        ArtifactS3Location: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description(
            "The location in Amazon S3 where Synthetics stores artifacts from the test runs of this canary. Artifacts include the log file, screenshots, and HAR files. The name of the S3 bucket can't include a period (.).",
          ),
        ),
        ExecutionRoleArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:(aws[a-zA-Z-]*)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
          v.description(
            '<p>The ARN of the IAM role to be used to run the canary. This role must already exist, and must include <code>lambda.amazonaws.com</code> as a principal in the trust policy. The role must also have the following permissions:</p> <ul> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:ListAllMyBuckets</code> </p> </li> <li> <p> <code>cloudwatch:PutMetricData</code> </p> </li> <li> <p> <code>logs:CreateLogGroup</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> <li> <p> <code>logs:PutLogEvents</code> </p> </li> </ul>',
          ),
        ),
        Schedule: v.pipe(
          v.partial(
            v.object({
              Expression: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A <code>rate</code> expression or a <code>cron</code> expression that defines how often the canary is to run.</p> <p>For a rate expression, The syntax is <code>rate(<i>number unit</i>)</code>. <i>unit</i> can be <code>minute</code>, <code>minutes</code>, or <code>hour</code>. </p> <p>For example, <code>rate(1 minute)</code> runs the canary once a minute, <code>rate(10 minutes)</code> runs it once every 10 minutes, and <code>rate(1 hour)</code> runs it once every hour. You can specify a frequency between <code>rate(1 minute)</code> and <code>rate(1 hour)</code>.</p> <p>Specifying <code>rate(0 minute)</code> or <code>rate(0 hour)</code> is a special value that causes the canary to run only once when it is started.</p> <p>Use <code>cron(<i>expression</i>)</code> to specify a cron expression. You can\'t schedule a canary to wait for more than a year before running. For information about the syntax for cron expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_cron.html"> Scheduling canary runs using cron</a>.</p>',
                  ),
                ),
              ]),
              DurationInSeconds: v.intersect([
                MaxOneYearInSecondsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'How long, in seconds, for the canary to continue making regular runs according to the schedule in the <code>Expression</code> value. If you specify 0, the canary continues making runs until you stop it. If you omit this field, the default of 0 is used.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'This structure specifies how often a canary is to make runs and the date and time when it should stop making runs.',
          ),
        ),
        RunConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                TimeoutInSeconds: v.intersect([
                  MaxFifteenMinutesInSecondsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>How long the canary is allowed to run before it must stop. You can't set this time to be longer than the frequency of the runs of this canary.</p> <p>If you omit this field, the frequency of the canary is used as this value, up to a maximum of 14 minutes.</p>",
                    ),
                  ),
                ]),
                MemoryInMB: v.intersect([
                  MaxSize3008Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum amount of memory available to the canary while it is running, in MB. This value must be a multiple of 64.',
                    ),
                  ),
                ]),
                ActiveTracing: v.intersect([
                  NullableBooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Specifies whether this canary is to use active X-Ray tracing when it runs. Active tracing enables this canary run to be displayed in the ServiceLens and X-Ray service maps even if the canary does not hit an endpoint that has X-Ray tracing enabled. Using X-Ray tracing incurs charges. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_tracing.html"> Canaries and X-Ray tracing</a>.</p> <p>You can enable active tracing only for canaries that use version <code>syn-nodejs-2.0</code> or later for their canary runtime.</p>',
                    ),
                  ),
                ]),
                EnvironmentVariables: v.intersect([
                  EnvironmentVariablesMapSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Specifies the keys and values to use for any environment variables used in the canary script. Use the following format:</p> <p>{ "key1" : "value1", "key2" : "value2", ...}</p> <p>Keys must start with a letter and be at least two characters. The total size of your environment variables cannot exceed 4 KB. You can\'t specify any Lambda reserved environment variables as the keys for your environment variables. For more information about reserved keys, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-runtime"> Runtime environment variables</a>.</p> <important> <p>The environment variables keys and values are not encrypted. Do not store sensitive information in this field.</p> </important>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('A structure that contains input information for a canary run.'),
          ),
        ),
        SuccessRetentionPeriodInDays: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024)),
            v.description(
              'The number of days to retain data about successful runs of this canary. If you omit this field, the default of 31 days is used. The valid range is 1 to 455 days.',
            ),
          ),
        ),
        FailureRetentionPeriodInDays: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024)),
            v.description(
              'The number of days to retain data about failed runs of this canary. If you omit this field, the default of 31 days is used. The valid range is 1 to 455 days.',
            ),
          ),
        ),
        RuntimeVersion: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description(
            'Specifies the runtime version to use for the canary. For a list of valid runtime versions and more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
          ),
        ),
        VpcConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SubnetIds: v.intersect([
                  SubnetIdsSchema,
                  v.pipe(
                    v.any(),
                    v.description('The IDs of the subnets where this canary is to run.'),
                  ),
                ]),
                SecurityGroupIds: v.intersect([
                  SecurityGroupIdsSchema,
                  v.pipe(v.any(), v.description('The IDs of the security groups for this canary.')),
                ]),
              }),
            ),
            v.description(
              'If this canary is to test an endpoint in a VPC, this structure contains information about the subnets and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              '<p>A list of key-value pairs to associate with the canary. You can associate as many as 50 tags with a canary.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p>',
            ),
          ),
        ),
        ArtifactConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                S3Encryption: v.intersect([
                  S3EncryptionConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A structure that contains the configuration of the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3. Artifact encryption functionality is available only for canaries that use Synthetics runtime version syn-nodejs-puppeteer-3.3 or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_artifact_encryption.html">Encrypting canary artifacts</a> ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
            ),
          ),
        ),
      }),
    )
    .output(CreateCanaryResponseSchema),
  postGroup: oc
    .route({
      method: 'POST',
      path: '/group',
      description:
        '<p>Creates a group which you can use to associate canaries with each other, including cross-Region canaries. Using groups can help you with managing and automating your canaries, and you can also view aggregated run results and statistics for all canaries in a group. </p> <p>Groups are global resources. When you create a group, it is replicated across Amazon Web Services Regions, and you can view it and add canaries to it from any Region. Although the group ARN format reflects the Region name where it was created, a group is not constrained to any Region. This means that you can put canaries from multiple Regions into the same group, and then use that group to view and manage all of those canaries in a single view.</p> <p>Groups are supported in all Regions except the Regions that are disabled by default. For more information about these Regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande-manage.html#rande-manage-enable">Enabling a Region</a>.</p> <p>Each group can contain as many as 10 canaries. You can have as many as 20 groups in your account. Any single canary can be a member of up to 10 groups.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '<p>The name for the group. It can include any Unicode characters.</p> <p>The names for all groups in your account, across all Regions, must be unique.</p>',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              '<p>A list of key-value pairs to associate with the group. You can associate as many as 50 tags with a group.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p>',
            ),
          ),
        ),
      }),
    )
    .output(CreateGroupResponseSchema),
  getCanaryName: oc
    .route({
      method: 'GET',
      path: '/canary/{name}',
      description:
        'Retrieves complete information about one canary. You must specify the name of the canary that you want. To get a list of canaries and their names, use <a href="https://docs.aws.amazon.com/AmazonSynthetics/latest/APIReference/API_DescribeCanaries.html">DescribeCanaries</a>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[0-9a-z_\-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(21),
        ),
      }),
    )
    .output(GetCanaryResponseSchema),
  deleteCanaryName: oc
    .route({
      method: 'DELETE',
      path: '/canary/{name}',
      description:
        "<p>Permanently deletes the specified canary.</p> <p>If you specify <code>DeleteLambda</code> to <code>true</code>, CloudWatch Synthetics also deletes the Lambda functions and layers that are used by the canary.</p> <p>Other resources used and created by the canary are not automatically deleted. After you delete a canary that you do not intend to use again, you should also delete the following:</p> <ul> <li> <p>The CloudWatch alarms created for this canary. These alarms have a name of <code>Synthetics-SharpDrop-Alarm-<i>MyCanaryName</i> </code>.</p> </li> <li> <p>Amazon S3 objects and buckets, such as the canary's artifact location.</p> </li> <li> <p>IAM roles created for the canary. If they were created in the console, these roles have the name <code> role/service-role/CloudWatchSyntheticsRole-<i>MyCanaryName</i> </code>.</p> </li> <li> <p>CloudWatch Logs log groups created for the canary. These logs groups have the name <code>/aws/lambda/cwsyn-<i>MyCanaryName</i> </code>. </p> </li> </ul> <p>Before you delete a canary, you might want to use <code>GetCanary</code> to display the information about this canary. Make note of the information returned by this operation so that you can delete these resources after you delete the canary.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[0-9a-z_\-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(21),
        ),
        deleteLambda: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(DeleteCanaryResponseSchema),
  patchCanaryName: oc
    .route({
      method: 'PATCH',
      path: '/canary/{name}',
      description:
        '<p>Updates the configuration of a canary that has already been created.</p> <p>You can\'t use this operation to update the tags of an existing canary. To change the tags of an existing canary, use <a href="https://docs.aws.amazon.com/AmazonSynthetics/latest/APIReference/API_TagResource.html">TagResource</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[0-9a-z_\-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(21),
        ),
        Code: v.optional(
          v.pipe(
            v.partial(
              v.object({
                S3Bucket: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If your canary script is located in S3, specify the bucket name here. Do not include <code>s3://</code> as the start of the bucket name.',
                    ),
                  ),
                ]),
                S3Key: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The S3 key of your script. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingObjects.html">Working with Amazon S3 Objects</a>.',
                    ),
                  ),
                ]),
                S3Version: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The S3 version ID of your script.')),
                ]),
                ZipFile: v.intersect([
                  BlobSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>If you input your canary script directly into the canary instead of referring to an S3 location, the value of this parameter is the base64-encoded contents of the .zip file that contains the script. It must be smaller than 225 Kb.</p> <p>For large canary scripts, we recommend that you use an S3 location instead of inputting it directly with this parameter.</p>',
                    ),
                  ),
                ]),
                Handler: v.intersect([
                  CodeHandlerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The entry point to use for the source code when running the canary. For canaries that use the <code>syn-python-selenium-1.0</code> runtime or a <code>syn-nodejs.puppeteer</code> runtime earlier than <code>syn-nodejs.puppeteer-3.4</code>, the handler must be specified as <code> <i>fileName</i>.handler</code>. For <code>syn-python-selenium-1.1</code>, <code>syn-nodejs.puppeteer-3.4</code>, and later runtimes, the handler can be specified as <code> <i>fileName</i>.<i>functionName</i> </code>, or you can specify a folder where canary scripts reside as <code> <i>folder</i>/<i>fileName</i>.<i>functionName</i> </code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Use this structure to input your script code for the canary. This structure contains the Lambda handler with the location where the canary should start running the script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. If the script was passed into the canary directly, the script code is contained in the value of <code>Zipfile</code>. ',
            ),
          ),
        ),
        ExecutionRoleArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/arn:(aws[a-zA-Z-]*)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description(
              '<p>The ARN of the IAM role to be used to run the canary. This role must already exist, and must include <code>lambda.amazonaws.com</code> as a principal in the trust policy. The role must also have the following permissions:</p> <ul> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:ListAllMyBuckets</code> </p> </li> <li> <p> <code>cloudwatch:PutMetricData</code> </p> </li> <li> <p> <code>logs:CreateLogGroup</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> </ul>',
            ),
          ),
        ),
        RuntimeVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'Specifies the runtime version to use for the canary. For a list of valid runtime versions and for more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
            ),
          ),
        ),
        Schedule: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Expression: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>A <code>rate</code> expression or a <code>cron</code> expression that defines how often the canary is to run.</p> <p>For a rate expression, The syntax is <code>rate(<i>number unit</i>)</code>. <i>unit</i> can be <code>minute</code>, <code>minutes</code>, or <code>hour</code>. </p> <p>For example, <code>rate(1 minute)</code> runs the canary once a minute, <code>rate(10 minutes)</code> runs it once every 10 minutes, and <code>rate(1 hour)</code> runs it once every hour. You can specify a frequency between <code>rate(1 minute)</code> and <code>rate(1 hour)</code>.</p> <p>Specifying <code>rate(0 minute)</code> or <code>rate(0 hour)</code> is a special value that causes the canary to run only once when it is started.</p> <p>Use <code>cron(<i>expression</i>)</code> to specify a cron expression. You can\'t schedule a canary to wait for more than a year before running. For information about the syntax for cron expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_cron.html"> Scheduling canary runs using cron</a>.</p>',
                    ),
                  ),
                ]),
                DurationInSeconds: v.intersect([
                  MaxOneYearInSecondsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'How long, in seconds, for the canary to continue making regular runs according to the schedule in the <code>Expression</code> value. If you specify 0, the canary continues making runs until you stop it. If you omit this field, the default of 0 is used.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'This structure specifies how often a canary is to make runs and the date and time when it should stop making runs.',
            ),
          ),
        ),
        RunConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                TimeoutInSeconds: v.intersect([
                  MaxFifteenMinutesInSecondsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>How long the canary is allowed to run before it must stop. You can't set this time to be longer than the frequency of the runs of this canary.</p> <p>If you omit this field, the frequency of the canary is used as this value, up to a maximum of 14 minutes.</p>",
                    ),
                  ),
                ]),
                MemoryInMB: v.intersect([
                  MaxSize3008Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum amount of memory available to the canary while it is running, in MB. This value must be a multiple of 64.',
                    ),
                  ),
                ]),
                ActiveTracing: v.intersect([
                  NullableBooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Specifies whether this canary is to use active X-Ray tracing when it runs. Active tracing enables this canary run to be displayed in the ServiceLens and X-Ray service maps even if the canary does not hit an endpoint that has X-Ray tracing enabled. Using X-Ray tracing incurs charges. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_tracing.html"> Canaries and X-Ray tracing</a>.</p> <p>You can enable active tracing only for canaries that use version <code>syn-nodejs-2.0</code> or later for their canary runtime.</p>',
                    ),
                  ),
                ]),
                EnvironmentVariables: v.intersect([
                  EnvironmentVariablesMapSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Specifies the keys and values to use for any environment variables used in the canary script. Use the following format:</p> <p>{ "key1" : "value1", "key2" : "value2", ...}</p> <p>Keys must start with a letter and be at least two characters. The total size of your environment variables cannot exceed 4 KB. You can\'t specify any Lambda reserved environment variables as the keys for your environment variables. For more information about reserved keys, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-runtime"> Runtime environment variables</a>.</p> <important> <p>The environment variables keys and values are not encrypted. Do not store sensitive information in this field.</p> </important>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('A structure that contains input information for a canary run.'),
          ),
        ),
        SuccessRetentionPeriodInDays: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024)),
            v.description(
              'The number of days to retain data about successful runs of this canary.',
            ),
          ),
        ),
        FailureRetentionPeriodInDays: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024)),
            v.description('The number of days to retain data about failed runs of this canary.'),
          ),
        ),
        VpcConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SubnetIds: v.intersect([
                  SubnetIdsSchema,
                  v.pipe(
                    v.any(),
                    v.description('The IDs of the subnets where this canary is to run.'),
                  ),
                ]),
                SecurityGroupIds: v.intersect([
                  SecurityGroupIdsSchema,
                  v.pipe(v.any(), v.description('The IDs of the security groups for this canary.')),
                ]),
              }),
            ),
            v.description(
              'If this canary is to test an endpoint in a VPC, this structure contains information about the subnets and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
            ),
          ),
        ),
        VisualReference: v.optional(
          v.pipe(
            v.partial(
              v.object({
                BaseScreenshots: v.intersect([
                  BaseScreenshotsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "An array of screenshots that will be used as the baseline for visual monitoring in future runs of this canary. If there is a screenshot that you don't want to be used for visual monitoring, remove it from this array.",
                    ),
                  ),
                ]),
                BaseCanaryRunId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies which canary run to use the screenshots from as the baseline for future visual monitoring with this canary. Valid values are <code>nextrun</code> to use the screenshots from the next run after this update is made, <code>lastrun</code> to use the screenshots from the most recent run before this update was made, or the value of <code>Id</code> in the <a href="https://docs.aws.amazon.com/AmazonSynthetics/latest/APIReference/API_CanaryRun.html"> CanaryRun</a> from any past run of this canary.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>An object that specifies what screenshots to use as a baseline for visual monitoring by this canary. It can optionally also specify parts of the screenshots to ignore during the visual monitoring comparison.</p> <p>Visual monitoring is supported only on canaries running the <b>syn-puppeteer-node-3.2</b> runtime or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Library_SyntheticsLogger_VisualTesting.html"> Visual monitoring</a> and <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Blueprints_VisualTesting.html"> Visual monitoring blueprint</a> </p>',
            ),
          ),
        ),
        ArtifactS3Location: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              "The location in Amazon S3 where Synthetics stores artifacts from the test runs of this canary. Artifacts include the log file, screenshots, and HAR files. The name of the S3 bucket can't include a period (.).",
            ),
          ),
        ),
        ArtifactConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                S3Encryption: v.intersect([
                  S3EncryptionConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A structure that contains the configuration of the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3. Artifact encryption functionality is available only for canaries that use Synthetics runtime version syn-nodejs-puppeteer-3.3 or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_artifact_encryption.html">Encrypting canary artifacts</a> ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateCanaryResponseSchema),
  getGroupGroupIdentifier: oc
    .route({
      method: 'GET',
      path: '/group/{groupIdentifier}',
      description:
        'Returns information about one group. Groups are a global resource, so you can use this operation from any Region.',
      successDescription: 'Success',
    })
    .input(
      v.object({ groupIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)) }),
    )
    .output(GetGroupResponseSchema),
  deleteGroupGroupIdentifier: oc
    .route({
      method: 'DELETE',
      path: '/group/{groupIdentifier}',
      description:
        "<p>Deletes a group. The group doesn't need to be empty to be deleted. If there are canaries in the group, they are not deleted when you delete the group. </p> <p>Groups are a global resource that appear in all Regions, but the request to delete a group must be made from its home Region. You can find the home Region of a group within its ARN.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({ groupIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)) }),
    )
    .output(DeleteGroupResponseSchema),
  postCanaries: oc
    .route({
      method: 'POST',
      path: '/canaries',
      description:
        '<p>This operation returns a list of the canaries in your account, along with full details about each canary.</p> <p>This operation supports resource-level authorization using an IAM policy and the <code>Names</code> parameter. If you specify the <code>Names</code> parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response.</p> <p>You are required to use the <code>Names</code> parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Restricted.html"> Limiting a user to viewing specific canaries</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Names: v.optional(
          v.pipe(
            v.pipe(v.array(CanaryNameSchema), v.minLength(1), v.maxLength(5)),
            v.description(
              '<p>Use this parameter to return only canaries that match the names that you specify here. You can specify as many as five canary names.</p> <p>If you specify this parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response.</p> <p>You are required to use this parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Restricted.html"> Limiting a user to viewing specific canaries</a>.</p>',
            ),
          ),
        ),
      }),
    )
    .output(DescribeCanariesResponseSchema),
  postCanariesLastRun: oc
    .route({
      method: 'POST',
      path: '/canaries/last-run',
      description:
        '<p>Use this operation to see information from the most recent run of each canary that you have created.</p> <p>This operation supports resource-level authorization using an IAM policy and the <code>Names</code> parameter. If you specify the <code>Names</code> parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response.</p> <p>You are required to use the <code>Names</code> parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Restricted.html"> Limiting a user to viewing specific canaries</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Names: v.optional(
          v.pipe(
            v.pipe(v.array(CanaryNameSchema), v.minLength(1), v.maxLength(5)),
            v.description(
              '<p>Use this parameter to return only canaries that match the names that you specify here. You can specify as many as five canary names.</p> <p>If you specify this parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response.</p> <p>You are required to use the <code>Names</code> parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Restricted.html"> Limiting a user to viewing specific canaries</a>.</p>',
            ),
          ),
        ),
      }),
    )
    .output(DescribeCanariesLastRunResponseSchema),
  postRuntimeVersions: oc
    .route({
      method: 'POST',
      path: '/runtime-versions',
      description:
        'Returns a list of Synthetics canary runtime versions. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
      successDescription: 'Success',
    })
    .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
    .output(DescribeRuntimeVersionsResponseSchema),
  patchGroupGroupIdentifierDisassociate: oc
    .route({
      method: 'PATCH',
      path: '/group/{groupIdentifier}/disassociate',
      description:
        'Removes a canary from a group. You must run this operation in the Region where the canary exists.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        groupIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        ResourceArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
          v.description('The ARN of the canary that you want to remove from the specified group.'),
        ),
      }),
    )
    .output(DisassociateResourceResponseSchema),
  postCanaryNameRuns: oc
    .route({
      method: 'POST',
      path: '/canary/{name}/runs',
      description: 'Retrieves a list of runs for a specified canary.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[0-9a-z_\-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(21),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(GetCanaryRunsResponseSchema),
  postResourceResourceArnGroups: oc
    .route({
      method: 'POST',
      path: '/resource/{resourceArn}/groups',
      description:
        'Returns a list of the groups that the specified canary is associated with. The canary that you specify must be in the current Region.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListAssociatedGroupsResponseSchema),
  postGroupGroupIdentifierResources: oc
    .route({
      method: 'POST',
      path: '/group/{groupIdentifier}/resources',
      description:
        'This operation returns a list of the ARNs of the canaries that are associated with the specified group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        groupIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListGroupResourcesResponseSchema),
  postGroups: oc
    .route({
      method: 'POST',
      path: '/groups',
      description:
        'Returns a list of all groups in the account, displaying their names, unique IDs, and ARNs. The groups from all Regions are returned.',
      successDescription: 'Success',
    })
    .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
    .output(ListGroupsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Displays the tags associated with a canary or group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:(canary|group):[0-9a-z_\-]+/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description:
        "<p>Assigns one or more tags (key-value pairs) to the specified canary or group. </p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only resources with certain tag values.</p> <p>Tags don't have any semantic meaning to Amazon Web Services and are interpreted strictly as strings of characters.</p> <p>You can use the <code>TagResource</code> action with a resource that already has tags. If you specify a new tag key for the resource, this tag is appended to the list of tags associated with the resource. If you specify a tag key that is already associated with the resource, the new tag value that you specify replaces the previous value for that tag.</p> <p>You can associate as many as 50 tags with a canary or group.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:(canary|group):[0-9a-z_\-]+/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        Tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('The list of key-value pairs to associate with the resource.'),
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postCanaryNameStart: oc
    .route({
      method: 'POST',
      path: '/canary/{name}/start',
      description:
        'Use this operation to run a canary that has already been created. The frequency of the canary runs is determined by the value of the canary\'s <code>Schedule</code>. To see a canary\'s schedule, use <a href="https://docs.aws.amazon.com/AmazonSynthetics/latest/APIReference/API_GetCanary.html">GetCanary</a>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[0-9a-z_\-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(21),
        ),
      }),
    )
    .output(StartCanaryResponseSchema),
  postCanaryNameStop: oc
    .route({
      method: 'POST',
      path: '/canary/{name}/stop',
      description:
        '<p>Stops the canary to prevent all future runs. If the canary is currently running,the run that is in progress completes on its own, publishes metrics, and uploads artifacts, but it is not recorded in Synthetics as a completed run.</p> <p>You can use <code>StartCanary</code> to start it running again with the canary’s current schedule at any point in the future. </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[0-9a-z_\-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(21),
        ),
      }),
    )
    .output(StopCanaryResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: 'Removes one or more tags from the specified resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:(canary|group):[0-9a-z_\-]+/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(1),
          v.maxLength(50),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
