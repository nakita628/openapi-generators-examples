import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        jobArn: z.string().regex(/^arn:aws[a-z\-]*:braket:[a-z0-9\-]*:[0-9]{12}:job\/.*$/),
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
      z.object({
        quantumTaskArn: z.string().min(1).max(256),
        clientToken: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The client token associated with the request.' }),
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
      z.object({
        algorithmSpecification: z
          .object({
            containerImage: z
              .intersection(
                ContainerImageSchema,
                z
                  .any()
                  .meta({
                    description: 'The container image used to create an Amazon Braket job.',
                  }),
              )
              .exactOptional(),
            scriptModeConfig: z
              .intersection(
                ScriptModeConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configures the paths to the Python scripts used for entry and training.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Defines the Amazon Braket job to be created. Specifies the container image the job uses and the paths to the Python scripts used for entry and training.',
          }),
        checkpointConfig: z
          .object({
            localPath: z
              .intersection(
                String4096Schema,
                z
                  .any()
                  .meta({
                    description:
                      '(Optional) The local directory where checkpoints are written. The default directory is <code>/opt/braket/checkpoints/</code>.',
                  }),
              )
              .exactOptional(),
            s3Uri: z
              .intersection(
                S3PathSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Identifies the S3 path where you want Amazon Braket to store checkpoints. For example, <code>s3://bucket-name/key-name-prefix</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the output locations for job checkpoint data.',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description: 'A unique token that guarantees that the call to this API is idempotent.',
          }),
        deviceConfig: z
          .object({
            device: z
              .intersection(
                String256Schema,
                z
                  .any()
                  .meta({
                    description:
                      'The primary quantum processing unit (QPU) or simulator used to create and run an Amazon Braket job.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Configures the quantum processing units (QPUs) or simulator used to create and run an Amazon Braket job.',
          }),
        hyperParameters: z
          .record(z.string(), HyperParametersValueStringSchema)
          .meta({
            description:
              'Algorithm-specific parameters used by an Amazon Braket job that influence the quality of the training job. The values are set with a string of JSON key:value pairs, where the key is the name of the hyperparameter and the value is the value of th hyperparameter.',
          })
          .exactOptional(),
        inputDataConfig: z
          .array(InputFileConfigSchema)
          .min(0)
          .max(20)
          .meta({
            description:
              'A list of parameters that specify the name and type of input data and where it is located.',
          })
          .exactOptional(),
        instanceConfig: z
          .object({
            instanceCount: z
              .intersection(
                InstanceConfigInstanceCountIntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configures the number of resource instances to use while running an Amazon Braket job on Amazon Braket. The default value is 1.',
                  }),
              )
              .exactOptional(),
            instanceType: z
              .intersection(
                InstanceTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configures the type resource instances to use while running an Amazon Braket hybrid job.',
                  }),
              )
              .exactOptional(),
            volumeSizeInGb: z
              .intersection(
                InstanceConfigVolumeSizeInGbIntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The size of the storage volume, in GB, that user wants to provision.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Configures the resource instances to use while running the Amazon Braket hybrid job on Amazon Braket.',
          }),
        jobName: z
          .string()
          .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,50}$/)
          .min(1)
          .max(50)
          .meta({ description: 'The name of the Amazon Braket job.' }),
        outputDataConfig: z
          .object({
            kmsKeyId: z
              .intersection(
                String2048Schema,
                z
                  .any()
                  .meta({
                    description:
                      'The AWS Key Management Service (AWS KMS) key that Amazon Braket uses to encrypt the job training artifacts at rest using Amazon S3 server-side encryption.',
                  }),
              )
              .exactOptional(),
            s3Path: z
              .intersection(
                S3PathSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Identifies the S3 path where you want Amazon Braket to store the job training artifacts. For example, <code>s3://bucket-name/key-name-prefix</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the path to the S3 location where you want to store job artifacts and the encryption key used to store them.',
          }),
        roleArn: z
          .string()
          .regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
          .meta({
            description:
              "The Amazon Resource Name (ARN) of an IAM role that Amazon Braket can assume to perform tasks on behalf of a user. It can access user resources, run an Amazon Braket job container on behalf of user, and output resources to the users' s3 buckets.",
          }),
        stoppingCondition: z
          .object({
            maxRuntimeInSeconds: z
              .intersection(
                JobStoppingConditionMaxRuntimeInSecondsIntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The maximum length of time, in seconds, that an Amazon Braket job can run.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies limits for how long an Amazon Braket job can run. ' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'A tag object that consists of a key and an optional value, used to manage metadata for Amazon Braket resources.',
          })
          .exactOptional(),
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
      z.object({
        action: z.string().meta({ description: 'The action associated with the task.' }),
        clientToken: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The client token associated with the request.' }),
        deviceArn: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The ARN of the device to run the task on.' }),
        deviceParameters: z
          .string()
          .min(1)
          .max(48000)
          .meta({ description: 'The parameters for the device to run the task on.' })
          .exactOptional(),
        jobToken: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description:
              'The token for an Amazon Braket job that associates it with the quantum task.',
          })
          .exactOptional(),
        outputS3Bucket: z
          .string()
          .min(3)
          .max(63)
          .meta({ description: 'The S3 bucket to store task result files in.' }),
        outputS3KeyPrefix: z
          .string()
          .min(1)
          .max(1024)
          .meta({
            description:
              'The key prefix for the location in the S3 bucket to store task results in.',
          }),
        shots: z.int().min(0).meta({ description: 'The number of shots to use for the task.' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: "Tags to be added to the quantum task you're creating." })
          .exactOptional(),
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
    .input(z.object({ deviceArn: z.string().min(1).max(256) }))
    .output(GetDeviceResponseSchema),
  getJobJobArn: oc
    .route({
      method: 'GET',
      path: '/job/{jobArn}',
      description: 'Retrieves the specified Amazon Braket job.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        jobArn: z.string().regex(/^arn:aws[a-z\-]*:braket:[a-z0-9\-]*:[0-9]{12}:job\/.*$/),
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
    .input(z.object({ quantumTaskArn: z.string().min(1).max(256) }))
    .output(GetQuantumTaskResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Shows the tags associated with this resource.',
      successDescription: 'Success',
    })
    .input(z.object({ resourceArn: z.string() }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: 'Add a tag to the specified resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Specify the tags to add to the resource.' }),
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
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .array(SearchDevicesFilterSchema)
          .min(0)
          .max(10)
          .meta({ description: 'The filter values to use to search for a device.' }),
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
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .array(SearchJobsFilterSchema)
          .min(0)
          .max(10)
          .meta({ description: 'The filter values to use when searching for a job.' }),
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
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .array(SearchQuantumTasksFilterSchema)
          .min(0)
          .max(10)
          .meta({ description: 'Array of <code>SearchQuantumTasksFilter</code> objects.' }),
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
      z.object({
        resourceArn: z.string(),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
