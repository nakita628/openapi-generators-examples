import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ConfigValueSchema,
  CreateCliTokenResponseSchema,
  CreateEnvironmentOutputSchema,
  CreateWebLoginTokenResponseSchema,
  DeleteEnvironmentOutputSchema,
  GetEnvironmentOutputSchema,
  ListEnvironmentsOutputSchema,
  ListTagsForResourceOutputSchema,
  MetricDatumSchema,
  ModuleLoggingConfigurationInputSchema,
  PublishMetricsOutputSchema,
  SecurityGroupListSchema,
  SubnetListSchema,
  TagKeySchema,
  TagResourceOutputSchema,
  TagValueSchema,
  UntagResourceOutputSchema,
  UpdateEnvironmentOutputSchema,
} from './components'

export const contract = {
  postClitokenName: oc
    .route({
      method: 'POST',
      path: '/clitoken/{Name}',
      description:
        'Creates a CLI token for the Airflow CLI. To learn more, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/call-mwaa-apis-cli.html">Creating an Apache Airflow CLI token</a>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(80),
        ),
      }),
    )
    .output(CreateCliTokenResponseSchema),
  getEnvironmentsName: oc
    .route({
      method: 'GET',
      path: '/environments/{Name}',
      description: 'Describes an Amazon Managed Workflows for Apache Airflow (MWAA) environment.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(80),
        ),
      }),
    )
    .output(GetEnvironmentOutputSchema),
  putEnvironmentsName: oc
    .route({
      method: 'PUT',
      path: '/environments/{Name}',
      description: 'Creates an Amazon Managed Workflows for Apache Airflow (MWAA) environment.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(80),
        ),
        AirflowConfigurationOptions: v.optional(
          v.pipe(
            v.record(v.string(), ConfigValueSchema),
            v.description(
              'A list of key-value pairs containing the Apache Airflow configuration options you want to attach to your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html">Apache Airflow configuration options</a>.',
            ),
          ),
        ),
        AirflowVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9a-z.]+$/), v.minCodePoints(1), v.maxCodePoints(32)),
            v.description(
              'The Apache Airflow version for your environment. If no value is specified, it defaults to the latest version. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/airflow-versions.html">Apache Airflow versions on Amazon Managed Workflows for Apache Airflow (MWAA)</a>.',
            ),
          ),
        ),
        DagS3Path: v.pipe(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description(
            'The relative path to the DAGs folder on your Amazon S3 bucket. For example, <code>dags</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html">Adding or updating DAGs</a>.',
          ),
        ),
        EnvironmentClass: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html">Amazon MWAA environment class</a>.',
            ),
          ),
        ),
        ExecutionRoleArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-[a-z]+)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1224),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the execution role for your environment. An execution role is an Amazon Web Services Identity and Access Management (IAM) role that grants MWAA permission to access Amazon Web Services services and resources used by your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html">Amazon MWAA Execution role</a>.',
          ),
        ),
        KmsKey: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(((arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\d:\d+:)?key\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}|(arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\d:\d+:)?alias\/.+)$/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1224),
            ),
            v.description(
              'The Amazon Web Services Key Management Service (KMS) key to encrypt the data in your environment. You can use an Amazon Web Services owned CMK, or a Customer managed CMK (advanced). For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/create-environment.html">Create an Amazon MWAA environment</a>.',
            ),
          ),
        ),
        LoggingConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DagProcessingLogs: v.intersect([
                  ModuleLoggingConfigurationInputSchema,
                  v.pipe(
                    v.any(),
                    v.description('Publishes Airflow DAG processing logs to CloudWatch Logs.'),
                  ),
                ]),
                SchedulerLogs: v.intersect([
                  ModuleLoggingConfigurationInputSchema,
                  v.pipe(
                    v.any(),
                    v.description('Publishes Airflow scheduler logs to CloudWatch Logs.'),
                  ),
                ]),
                TaskLogs: v.intersect([
                  ModuleLoggingConfigurationInputSchema,
                  v.pipe(v.any(), v.description('Publishes Airflow task logs to CloudWatch Logs.')),
                ]),
                WebserverLogs: v.intersect([
                  ModuleLoggingConfigurationInputSchema,
                  v.pipe(
                    v.any(),
                    v.description('Publishes Airflow web server logs to CloudWatch Logs.'),
                  ),
                ]),
                WorkerLogs: v.intersect([
                  ModuleLoggingConfigurationInputSchema,
                  v.pipe(
                    v.any(),
                    v.description('Publishes Airflow worker logs to CloudWatch Logs.'),
                  ),
                ]),
              }),
            ),
            v.description('Defines the Apache Airflow log types to send to CloudWatch Logs.'),
          ),
        ),
        MaxWorkers: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'The maximum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. For example, <code>20</code>. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the one worker that is included with your environment, or the number you specify in <code>MinWorkers</code>.',
            ),
          ),
        ),
        MinWorkers: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'The minimum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the worker count you specify in the <code>MinWorkers</code> field. For example, <code>2</code>.',
            ),
          ),
        ),
        NetworkConfiguration: v.pipe(
          v.partial(
            v.object({
              SecurityGroupIds: v.intersect([
                SecurityGroupListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A list of security group IDs. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/vpc-security.html">Security in your VPC on Amazon MWAA</a>.',
                  ),
                ),
              ]),
              SubnetIds: v.intersect([
                SubnetListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A list of subnet IDs. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Describes the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
          ),
        ),
        PluginsS3ObjectVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The version of the plugins.zip file on your Amazon S3 bucket. You must specify a version each time a plugins.zip file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
            ),
          ),
        ),
        PluginsS3Path: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The relative path to the <code>plugins.zip</code> file on your Amazon S3 bucket. For example, <code>plugins.zip</code>. If specified, then the <code>plugins.zip</code> version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.',
            ),
          ),
        ),
        RequirementsS3ObjectVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The version of the <code>requirements.txt</code> file on your Amazon S3 bucket. You must specify a version each time a requirements.txt file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
            ),
          ),
        ),
        RequirementsS3Path: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The relative path to the <code>requirements.txt</code> file on your Amazon S3 bucket. For example, <code>requirements.txt</code>. If specified, then a version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>.',
            ),
          ),
        ),
        Schedulers: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.maxValue(5)),
            v.description(
              '<p>The number of Apache Airflow schedulers to run in your environment. Valid values:</p> <ul> <li> <p>v2 - Accepts between 2 to 5. Defaults to 2.</p> </li> <li> <p>v1 - Accepts 1.</p> </li> </ul>',
            ),
          ),
        ),
        SourceBucketArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-[a-z]+)?:s3:::[a-z0-9.\-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1224),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html">Create an Amazon S3 bucket for Amazon MWAA</a>.',
          ),
        ),
        StartupScriptS3ObjectVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              '<p>The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file every time you update the script. </p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
            ),
          ),
        ),
        StartupScriptS3Path: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              '<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'The key-value tag pairs you want to associate to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
            ),
          ),
        ),
        WebserverAccessMode: v.optional(
          v.pipe(
            v.picklist(['PRIVATE_ONLY', 'PUBLIC_ONLY']),
            v.description(
              'The Apache Airflow <i>Web server</i> access mode. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html">Apache Airflow access modes</a>.',
            ),
          ),
        ),
        WeeklyMaintenanceWindowStart: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/(MON|TUE|WED|THU|FRI|SAT|SUN):([01]\d|2[0-3]):(00|30)/),
              v.minCodePoints(1),
              v.maxCodePoints(9),
            ),
            v.description(
              'The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time to start weekly maintenance updates of your environment in the following format: <code>DAY:HH:MM</code>. For example: <code>TUE:03:30</code>. You can specify a start time in 30 minute increments only.',
            ),
          ),
        ),
      }),
    )
    .output(CreateEnvironmentOutputSchema),
  deleteEnvironmentsName: oc
    .route({
      method: 'DELETE',
      path: '/environments/{Name}',
      description: 'Deletes an Amazon Managed Workflows for Apache Airflow (MWAA) environment.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(80),
        ),
      }),
    )
    .output(DeleteEnvironmentOutputSchema),
  patchEnvironmentsName: oc
    .route({
      method: 'PATCH',
      path: '/environments/{Name}',
      description: 'Updates an Amazon Managed Workflows for Apache Airflow (MWAA) environment.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(80),
        ),
        AirflowConfigurationOptions: v.optional(
          v.pipe(
            v.record(v.string(), ConfigValueSchema),
            v.description(
              'A list of key-value pairs containing the Apache Airflow configuration options you want to attach to your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html">Apache Airflow configuration options</a>.',
            ),
          ),
        ),
        AirflowVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9a-z.]+$/), v.minCodePoints(1), v.maxCodePoints(32)),
            v.description(
              'The Apache Airflow version for your environment. If no value is specified, defaults to the latest version. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>.',
            ),
          ),
        ),
        DagS3Path: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The relative path to the DAGs folder on your Amazon S3 bucket. For example, <code>dags</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html">Adding or updating DAGs</a>.',
            ),
          ),
        ),
        EnvironmentClass: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html">Amazon MWAA environment class</a>.',
            ),
          ),
        ),
        ExecutionRoleArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^arn:aws(-[a-z]+)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(1224),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the execution role in IAM that allows MWAA to access Amazon Web Services resources in your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html">Amazon MWAA Execution role</a>.',
            ),
          ),
        ),
        LoggingConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DagProcessingLogs: v.intersect([
                  ModuleLoggingConfigurationInputSchema,
                  v.pipe(
                    v.any(),
                    v.description('Publishes Airflow DAG processing logs to CloudWatch Logs.'),
                  ),
                ]),
                SchedulerLogs: v.intersect([
                  ModuleLoggingConfigurationInputSchema,
                  v.pipe(
                    v.any(),
                    v.description('Publishes Airflow scheduler logs to CloudWatch Logs.'),
                  ),
                ]),
                TaskLogs: v.intersect([
                  ModuleLoggingConfigurationInputSchema,
                  v.pipe(v.any(), v.description('Publishes Airflow task logs to CloudWatch Logs.')),
                ]),
                WebserverLogs: v.intersect([
                  ModuleLoggingConfigurationInputSchema,
                  v.pipe(
                    v.any(),
                    v.description('Publishes Airflow web server logs to CloudWatch Logs.'),
                  ),
                ]),
                WorkerLogs: v.intersect([
                  ModuleLoggingConfigurationInputSchema,
                  v.pipe(
                    v.any(),
                    v.description('Publishes Airflow worker logs to CloudWatch Logs.'),
                  ),
                ]),
              }),
            ),
            v.description('Defines the Apache Airflow log types to send to CloudWatch Logs.'),
          ),
        ),
        MaxWorkers: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'The maximum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. For example, <code>20</code>. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the one worker that is included with your environment, or the number you specify in <code>MinWorkers</code>.',
            ),
          ),
        ),
        MinWorkers: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'The minimum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the worker count you specify in the <code>MinWorkers</code> field. For example, <code>2</code>.',
            ),
          ),
        ),
        NetworkConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SecurityGroupIds: v.intersect([
                  SecurityGroupListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of security group IDs. A security group must be attached to the same VPC as the subnets. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/vpc-security.html">Security in your VPC on Amazon MWAA</a>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Defines the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html">About networking on Amazon MWAA</a>.',
            ),
          ),
        ),
        PluginsS3ObjectVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The version of the plugins.zip file on your Amazon S3 bucket. You must specify a version each time a <code>plugins.zip</code> file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
            ),
          ),
        ),
        PluginsS3Path: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The relative path to the <code>plugins.zip</code> file on your Amazon S3 bucket. For example, <code>plugins.zip</code>. If specified, then the plugins.zip version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html">Installing custom plugins</a>.',
            ),
          ),
        ),
        RequirementsS3ObjectVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The version of the requirements.txt file on your Amazon S3 bucket. You must specify a version each time a <code>requirements.txt</code> file is updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">How S3 Versioning works</a>.',
            ),
          ),
        ),
        RequirementsS3Path: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The relative path to the <code>requirements.txt</code> file on your Amazon S3 bucket. For example, <code>requirements.txt</code>. If specified, then a file version is required. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html">Installing Python dependencies</a>.',
            ),
          ),
        ),
        Schedulers: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.maxValue(5)),
            v.description(
              'The number of Apache Airflow schedulers to run in your Amazon MWAA environment.',
            ),
          ),
        ),
        SourceBucketArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^arn:aws(-[a-z]+)?:s3:::[a-z0-9.\-]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(1224),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html">Create an Amazon S3 bucket for Amazon MWAA</a>.',
            ),
          ),
        ),
        StartupScriptS3ObjectVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              '<p> The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html">version ID</a> that Amazon S3 assigns to the file every time you update the script. </p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
            ),
          ),
        ),
        StartupScriptS3Path: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              '<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html">Using a startup script</a>. </p>',
            ),
          ),
        ),
        WebserverAccessMode: v.optional(
          v.pipe(
            v.picklist(['PRIVATE_ONLY', 'PUBLIC_ONLY']),
            v.description(
              'The Apache Airflow <i>Web server</i> access mode. For more information, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html">Apache Airflow access modes</a>.',
            ),
          ),
        ),
        WeeklyMaintenanceWindowStart: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/(MON|TUE|WED|THU|FRI|SAT|SUN):([01]\d|2[0-3]):(00|30)/),
              v.minCodePoints(1),
              v.maxCodePoints(9),
            ),
            v.description(
              'The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time to start weekly maintenance updates of your environment in the following format: <code>DAY:HH:MM</code>. For example: <code>TUE:03:30</code>. You can specify a start time in 30 minute increments only.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateEnvironmentOutputSchema),
  postWebtokenName: oc
    .route({
      method: 'POST',
      path: '/webtoken/{Name}',
      description:
        'Creates a web login token for the Airflow Web UI. To learn more, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/call-mwaa-apis-web.html">Creating an Apache Airflow web login token</a>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(80),
        ),
      }),
    )
    .output(CreateWebLoginTokenResponseSchema),
  getEnvironments: oc
    .route({
      method: 'GET',
      path: '/environments',
      description: 'Lists the Amazon Managed Workflows for Apache Airflow (MWAA) environments.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(25),
          ),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048))),
      }),
    )
    .output(ListEnvironmentsOutputSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{ResourceArn}',
      description:
        'Lists the key-value tag pairs associated to the Amazon Managed Workflows for Apache Airflow (MWAA) environment. For example, <code>"Environment": "Staging"</code>. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/),
          v.minCodePoints(1),
          v.maxCodePoints(1224),
        ),
      }),
    )
    .output(ListTagsForResourceOutputSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{ResourceArn}',
      description:
        'Associates key-value tag pairs to your Amazon Managed Workflows for Apache Airflow (MWAA) environment. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/),
          v.minCodePoints(1),
          v.maxCodePoints(1224),
        ),
        Tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'The key-value tag pairs you want to associate to your environment. For example, <code>"Environment": "Staging"</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a>.',
          ),
        ),
      }),
    )
    .output(TagResourceOutputSchema),
  postMetricsEnvironmentsEnvironmentName: oc
    .route({
      method: 'POST',
      path: '/metrics/environments/{EnvironmentName}',
      description:
        ' <b>Internal only</b>. Publishes environment health metrics to Amazon CloudWatch.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EnvironmentName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(80),
        ),
        MetricData: v.pipe(
          v.array(MetricDatumSchema),
          v.description(
            ' <b>Internal only</b>. Publishes metrics to Amazon CloudWatch. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
          ),
        ),
      }),
    )
    .output(PublishMetricsOutputSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{ResourceArn}#tagKeys',
      description:
        'Removes key-value tag pairs associated to your Amazon Managed Workflows for Apache Airflow (MWAA) environment. For example, <code>"Environment": "Staging"</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws(-[a-z]+)?:airflow:[a-z0-9\-]+:\d{12}:environment\/\w+/),
          v.minCodePoints(1),
          v.maxCodePoints(1224),
        ),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(0),
          v.maxLength(50),
        ),
      }),
    )
    .output(UntagResourceOutputSchema),
}
