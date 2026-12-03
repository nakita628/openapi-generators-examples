import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  CancelJobResponseSchema,
  CancelQuantumTaskResponseSchema,
  ContainerImageSchema,
  CreateJobResponseSchema,
  CreateQuantumTaskResponseSchema,
  GetDeviceResponseSchema,
  GetJobResponseSchema,
  GetQuantumTaskResponseSchema,
  HyperParametersValueStringSchema,
  InputFileConfigSchema,
  InstanceConfigInstanceCountIntegerSchema,
  InstanceConfigVolumeSizeInGbIntegerSchema,
  InstanceTypeSchema,
  JobStoppingConditionMaxRuntimeInSecondsIntegerSchema,
  ListTagsForResourceResponseSchema,
  S3PathSchema,
  ScriptModeConfigSchema,
  SearchDevicesFilterSchema,
  SearchDevicesResponseSchema,
  SearchJobsFilterSchema,
  SearchJobsResponseSchema,
  SearchQuantumTasksFilterSchema,
  SearchQuantumTasksResponseSchema,
  String2048Schema,
  String256Schema,
  String4096Schema,
  StringSchema,
  TagResourceResponseSchema,
  UntagResourceResponseSchema,
} from './components'

export const contract = {
  putJobJobArnCancel: oc
    .route({
      method: 'PUT',
      path: '/job/{jobArn}/cancel',
      description: 'Cancels an Amazon Braket job.',
      successDescription: 'Success',
    })
    .input(
      type({
        jobArn: type('string').and(/^arn:aws[a-z\-]*:braket:[a-z0-9\-]*:[0-9]{12}:job\/.*$/),
      }),
    )
    .output(CancelJobResponseSchema),
  putQuantumTaskQuantumTaskArnCancel: oc
    .route({
      method: 'PUT',
      path: '/quantum-task/{quantumTaskArn}/cancel',
      description: 'Cancels the specified task.',
      successDescription: 'Success',
    })
    .input(
      type({
        quantumTaskArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        clientToken: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The client token associated with the request.'),
      }),
    )
    .output(CancelQuantumTaskResponseSchema),
  postJob: oc
    .route({
      method: 'POST',
      path: '/job',
      description: 'Creates an Amazon Braket job.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        algorithmSpecification: type({
          'containerImage?': type(ContainerImageSchema).and(
            type('unknown').describe('The container image used to create an Amazon Braket job.'),
          ),
          'scriptModeConfig?': type(ScriptModeConfigSchema).and(
            type('unknown').describe(
              'Configures the paths to the Python scripts used for entry and training.',
            ),
          ),
        }).describe(
          'Defines the Amazon Braket job to be created. Specifies the container image the job uses and the paths to the Python scripts used for entry and training.',
        ),
        'checkpointConfig?': type({
          'localPath?': type(String4096Schema).and(
            type('unknown').describe(
              '(Optional) The local directory where checkpoints are written. The default directory is <code>/opt/braket/checkpoints/</code>.',
            ),
          ),
          's3Uri?': type(S3PathSchema).and(
            type('unknown').describe(
              'Identifies the S3 path where you want Amazon Braket to store checkpoints. For example, <code>s3://bucket-name/key-name-prefix</code>.',
            ),
          ),
        }).describe('Contains information about the output locations for job checkpoint data.'),
        clientToken: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A unique token that guarantees that the call to this API is idempotent.'),
        deviceConfig: type({
          'device?': type(String256Schema).and(
            type('unknown').describe(
              'The primary quantum processing unit (QPU) or simulator used to create and run an Amazon Braket job.',
            ),
          ),
        }).describe(
          'Configures the quantum processing units (QPUs) or simulator used to create and run an Amazon Braket job.',
        ),
        'hyperParameters?': type({ '[string]': HyperParametersValueStringSchema }).describe(
          'Algorithm-specific parameters used by an Amazon Braket job that influence the quality of the training job. The values are set with a string of JSON key:value pairs, where the key is the name of the hyperparameter and the value is the value of th hyperparameter.',
        ),
        'inputDataConfig?': type(type(InputFileConfigSchema).array())
          .and(type('0 <= unknown[] <= 20'))
          .describe(
            'A list of parameters that specify the name and type of input data and where it is located.',
          ),
        instanceConfig: type({
          'instanceCount?': type(InstanceConfigInstanceCountIntegerSchema).and(
            type('unknown').describe(
              'Configures the number of resource instances to use while running an Amazon Braket job on Amazon Braket. The default value is 1.',
            ),
          ),
          'instanceType?': type(InstanceTypeSchema).and(
            type('unknown').describe(
              'Configures the type resource instances to use while running an Amazon Braket hybrid job.',
            ),
          ),
          'volumeSizeInGb?': type(InstanceConfigVolumeSizeInGbIntegerSchema).and(
            type('unknown').describe(
              'The size of the storage volume, in GB, that user wants to provision.',
            ),
          ),
        }).describe(
          'Configures the resource instances to use while running the Amazon Braket hybrid job on Amazon Braket.',
        ),
        jobName: type('string')
          .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,50}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The name of the Amazon Braket job.'),
        outputDataConfig: type({
          'kmsKeyId?': type(String2048Schema).and(
            type('unknown').describe(
              'The AWS Key Management Service (AWS KMS) key that Amazon Braket uses to encrypt the job training artifacts at rest using Amazon S3 server-side encryption.',
            ),
          ),
          's3Path?': type(S3PathSchema).and(
            type('unknown').describe(
              'Identifies the S3 path where you want Amazon Braket to store the job training artifacts. For example, <code>s3://bucket-name/key-name-prefix</code>.',
            ),
          ),
        }).describe(
          'Specifies the path to the S3 location where you want to store job artifacts and the encryption key used to store them.',
        ),
        roleArn: type('string')
          .and(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
          .describe(
            "The Amazon Resource Name (ARN) of an IAM role that Amazon Braket can assume to perform tasks on behalf of a user. It can access user resources, run an Amazon Braket job container on behalf of user, and output resources to the users' s3 buckets.",
          ),
        'stoppingCondition?': type({
          'maxRuntimeInSeconds?': type(JobStoppingConditionMaxRuntimeInSecondsIntegerSchema).and(
            type('unknown').describe(
              'The maximum length of time, in seconds, that an Amazon Braket job can run.',
            ),
          ),
        }).describe('Specifies limits for how long an Amazon Braket job can run. '),
        'tags?': type({ '[string]': StringSchema }).describe(
          'A tag object that consists of a key and an optional value, used to manage metadata for Amazon Braket resources.',
        ),
      }),
    )
    .output(CreateJobResponseSchema),
  postQuantumTask: oc
    .route({
      method: 'POST',
      path: '/quantum-task',
      description: 'Creates a quantum task.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        action: type('string').describe('The action associated with the task.'),
        clientToken: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The client token associated with the request.'),
        deviceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ARN of the device to run the task on.'),
        'deviceParameters?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 48000 || ctx.mustBe('at most 48000 characters'),
          )
          .describe('The parameters for the device to run the task on.'),
        'jobToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The token for an Amazon Braket job that associates it with the quantum task.'),
        outputS3Bucket: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The S3 bucket to store task result files in.'),
        outputS3KeyPrefix: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The key prefix for the location in the S3 bucket to store task results in.'),
        shots: type('number.integer >= 0').describe('The number of shots to use for the task.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          "Tags to be added to the quantum task you're creating.",
        ),
      }),
    )
    .output(CreateQuantumTaskResponseSchema),
  getDeviceDeviceArn: oc
    .route({
      method: 'GET',
      path: '/device/{deviceArn}',
      description:
        '<p>Retrieves the devices available in Amazon Braket.</p> <note> <p>For backwards compatibility with older versions of BraketSchemas, OpenQASM information is omitted from GetDevice API calls. To get this information the user-agent needs to present a recent version of the BraketSchemas (1.8.0 or later). The Braket SDK automatically reports this for you. If you do not see OpenQASM results in the GetDevice response when using a Braket SDK, you may need to set AWS_EXECUTION_ENV environment variable to configure user-agent. See the code examples provided below for how to do this for the AWS CLI, Boto3, and the Go, Java, and JavaScript/TypeScript SDKs.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        deviceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(GetDeviceResponseSchema),
  getJobJobArn: oc
    .route({
      method: 'GET',
      path: '/job/{jobArn}',
      description: 'Retrieves the specified Amazon Braket job.',
      successDescription: 'Success',
    })
    .input(
      type({
        jobArn: type('string').and(/^arn:aws[a-z\-]*:braket:[a-z0-9\-]*:[0-9]{12}:job\/.*$/),
      }),
    )
    .output(GetJobResponseSchema),
  getQuantumTaskQuantumTaskArn: oc
    .route({
      method: 'GET',
      path: '/quantum-task/{quantumTaskArn}',
      description: 'Retrieves the specified quantum task.',
      successDescription: 'Success',
    })
    .input(
      type({
        quantumTaskArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(GetQuantumTaskResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Shows the tags associated with this resource.',
      successDescription: 'Success',
    })
    .input(type({ resourceArn: type('string') }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: 'Add a tag to the specified resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string'),
        tags: type({ '[string]': StringSchema }).describe(
          'Specify the tags to add to the resource.',
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postDevices: oc
    .route({
      method: 'POST',
      path: '/devices',
      description: 'Searches for devices using the specified filters.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        filters: type(type(SearchDevicesFilterSchema).array())
          .and(type('0 <= unknown[] <= 10'))
          .describe('The filter values to use to search for a device.'),
      }),
    )
    .output(SearchDevicesResponseSchema),
  postJobs: oc
    .route({
      method: 'POST',
      path: '/jobs',
      description: 'Searches for Amazon Braket jobs that match the specified filter values.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        filters: type(type(SearchJobsFilterSchema).array())
          .and(type('0 <= unknown[] <= 10'))
          .describe('The filter values to use when searching for a job.'),
      }),
    )
    .output(SearchJobsResponseSchema),
  postQuantumTasks: oc
    .route({
      method: 'POST',
      path: '/quantum-tasks',
      description: 'Searches for tasks that match the specified filter values.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        filters: type(type(SearchQuantumTasksFilterSchema).array())
          .and(type('0 <= unknown[] <= 10'))
          .describe('Array of <code>SearchQuantumTasksFilter</code> objects.'),
      }),
    )
    .output(SearchQuantumTasksResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: 'Remove tags from a resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string'),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
