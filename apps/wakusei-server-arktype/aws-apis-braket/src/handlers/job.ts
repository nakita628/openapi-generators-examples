import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CancelJobResponseSchema,
  ContainerImageSchema,
  CreateJobResponseSchema,
  GetJobResponseSchema,
  HyperParametersValueStringSchema,
  InputFileConfigSchema,
  InstanceConfigInstanceCountIntegerSchema,
  InstanceConfigVolumeSizeInGbIntegerSchema,
  InstanceTypeSchema,
  JobStoppingConditionMaxRuntimeInSecondsIntegerSchema,
  S3PathSchema,
  ScriptModeConfigSchema,
  String2048Schema,
  String256Schema,
  String4096Schema,
  StringSchema,
} from '../components'

export const putJobJobArnCancel = os
  .route({
    method: 'PUT',
    path: '/job/{jobArn}/cancel',
    description: 'Cancels an Amazon Braket job.',
    successDescription: 'Success',
  })
  .input(
    type({ jobArn: type('string').and(/^arn:aws[a-z\-]*:braket:[a-z0-9\-]*:[0-9]{12}:job\/.*$/) }),
  )
  .output(CancelJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJob = os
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
  .output(CreateJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobJobArn = os
  .route({
    method: 'GET',
    path: '/job/{jobArn}',
    description: 'Retrieves the specified Amazon Braket job.',
    successDescription: 'Success',
  })
  .input(
    type({ jobArn: type('string').and(/^arn:aws[a-z\-]*:braket:[a-z0-9\-]*:[0-9]{12}:job\/.*$/) }),
  )
  .output(GetJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
