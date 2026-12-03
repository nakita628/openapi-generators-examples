import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        jobArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws[a-z\-]*:braket:[a-z0-9\-]*:[0-9]{12}:job\/.*$/),
        ),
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
      v.object({
        quantumTaskArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        clientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The client token associated with the request.'),
        ),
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
      v.object({
        algorithmSpecification: v.pipe(
          v.partial(
            v.object({
              containerImage: v.intersect([
                ContainerImageSchema,
                v.pipe(
                  v.any(),
                  v.description('The container image used to create an Amazon Braket job.'),
                ),
              ]),
              scriptModeConfig: v.intersect([
                ScriptModeConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Configures the paths to the Python scripts used for entry and training.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Defines the Amazon Braket job to be created. Specifies the container image the job uses and the paths to the Python scripts used for entry and training.',
          ),
        ),
        checkpointConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                localPath: v.intersect([
                  String4096Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '(Optional) The local directory where checkpoints are written. The default directory is <code>/opt/braket/checkpoints/</code>.',
                    ),
                  ),
                ]),
                s3Uri: v.intersect([
                  S3PathSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Identifies the S3 path where you want Amazon Braket to store checkpoints. For example, <code>s3://bucket-name/key-name-prefix</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Contains information about the output locations for job checkpoint data.',
            ),
          ),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('A unique token that guarantees that the call to this API is idempotent.'),
        ),
        deviceConfig: v.pipe(
          v.partial(
            v.object({
              device: v.intersect([
                String256Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The primary quantum processing unit (QPU) or simulator used to create and run an Amazon Braket job.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Configures the quantum processing units (QPUs) or simulator used to create and run an Amazon Braket job.',
          ),
        ),
        hyperParameters: v.optional(
          v.pipe(
            v.record(v.string(), HyperParametersValueStringSchema),
            v.description(
              'Algorithm-specific parameters used by an Amazon Braket job that influence the quality of the training job. The values are set with a string of JSON key:value pairs, where the key is the name of the hyperparameter and the value is the value of th hyperparameter.',
            ),
          ),
        ),
        inputDataConfig: v.optional(
          v.pipe(
            v.pipe(v.array(InputFileConfigSchema), v.minLength(0), v.maxLength(20)),
            v.description(
              'A list of parameters that specify the name and type of input data and where it is located.',
            ),
          ),
        ),
        instanceConfig: v.pipe(
          v.partial(
            v.object({
              instanceCount: v.intersect([
                InstanceConfigInstanceCountIntegerSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Configures the number of resource instances to use while running an Amazon Braket job on Amazon Braket. The default value is 1.',
                  ),
                ),
              ]),
              instanceType: v.intersect([
                InstanceTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Configures the type resource instances to use while running an Amazon Braket hybrid job.',
                  ),
                ),
              ]),
              volumeSizeInGb: v.intersect([
                InstanceConfigVolumeSizeInGbIntegerSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The size of the storage volume, in GB, that user wants to provision.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Configures the resource instances to use while running the Amazon Braket hybrid job on Amazon Braket.',
          ),
        ),
        jobName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,50}$/),
            v.minCodePoints(1),
            v.maxCodePoints(50),
          ),
          v.description('The name of the Amazon Braket job.'),
        ),
        outputDataConfig: v.pipe(
          v.partial(
            v.object({
              kmsKeyId: v.intersect([
                String2048Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The AWS Key Management Service (AWS KMS) key that Amazon Braket uses to encrypt the job training artifacts at rest using Amazon S3 server-side encryption.',
                  ),
                ),
              ]),
              s3Path: v.intersect([
                S3PathSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Identifies the S3 path where you want Amazon Braket to store the job training artifacts. For example, <code>s3://bucket-name/key-name-prefix</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Specifies the path to the S3 location where you want to store job artifacts and the encryption key used to store them.',
          ),
        ),
        roleArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/),
          ),
          v.description(
            "The Amazon Resource Name (ARN) of an IAM role that Amazon Braket can assume to perform tasks on behalf of a user. It can access user resources, run an Amazon Braket job container on behalf of user, and output resources to the users' s3 buckets.",
          ),
        ),
        stoppingCondition: v.optional(
          v.pipe(
            v.partial(
              v.object({
                maxRuntimeInSeconds: v.intersect([
                  JobStoppingConditionMaxRuntimeInSecondsIntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum length of time, in seconds, that an Amazon Braket job can run.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Specifies limits for how long an Amazon Braket job can run. '),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'A tag object that consists of a key and an optional value, used to manage metadata for Amazon Braket resources.',
            ),
          ),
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
      v.object({
        action: v.pipe(v.string(), v.description('The action associated with the task.')),
        clientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The client token associated with the request.'),
        ),
        deviceArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The ARN of the device to run the task on.'),
        ),
        deviceParameters: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(48000)),
            v.description('The parameters for the device to run the task on.'),
          ),
        ),
        jobToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description(
              'The token for an Amazon Braket job that associates it with the quantum task.',
            ),
          ),
        ),
        outputS3Bucket: v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(63)),
          v.description('The S3 bucket to store task result files in.'),
        ),
        outputS3KeyPrefix: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description(
            'The key prefix for the location in the S3 bucket to store task results in.',
          ),
        ),
        shots: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The number of shots to use for the task.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description("Tags to be added to the quantum task you're creating."),
          ),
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
    .input(v.object({ deviceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)) }))
    .output(GetDeviceResponseSchema),
  getJobJobArn: oc
    .route({
      method: 'GET',
      path: '/job/{jobArn}',
      description: 'Retrieves the specified Amazon Braket job.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws[a-z\-]*:braket:[a-z0-9\-]*:[0-9]{12}:job\/.*$/),
        ),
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
      v.object({ quantumTaskArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)) }),
    )
    .output(GetQuantumTaskResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Shows the tags associated with this resource.',
      successDescription: 'Success',
    })
    .input(v.object({ resourceArn: v.string() }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: 'Add a tag to the specified resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.string(),
        tags: v.pipe(
          v.record(v.string(), StringSchema),
          v.description('Specify the tags to add to the resource.'),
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filters: v.pipe(
          v.pipe(v.array(SearchDevicesFilterSchema), v.minLength(0), v.maxLength(10)),
          v.description('The filter values to use to search for a device.'),
        ),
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filters: v.pipe(
          v.pipe(v.array(SearchJobsFilterSchema), v.minLength(0), v.maxLength(10)),
          v.description('The filter values to use when searching for a job.'),
        ),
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filters: v.pipe(
          v.pipe(v.array(SearchQuantumTasksFilterSchema), v.minLength(0), v.maxLength(10)),
          v.description('Array of <code>SearchQuantumTasksFilter</code> objects.'),
        ),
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
      v.object({
        resourceArn: v.string(),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
