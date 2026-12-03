import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ArnSchema,
  BatchDeleteWorldsResponseSchema,
  BatchDescribeSimulationJobResponseSchema,
  BatchTimeoutInSecondsSchema,
  BooleanSchema,
  BoxedBooleanSchema,
  CancelDeploymentJobResponseSchema,
  CancelSimulationJobBatchResponseSchema,
  CancelSimulationJobResponseSchema,
  CancelWorldExportJobResponseSchema,
  CancelWorldGenerationJobResponseSchema,
  ComputeTypeSchema,
  CreateDeploymentJobResponseSchema,
  CreateFleetResponseSchema,
  CreateRobotApplicationResponseSchema,
  CreateRobotApplicationVersionResponseSchema,
  CreateRobotResponseSchema,
  CreateSimulationApplicationResponseSchema,
  CreateSimulationApplicationVersionResponseSchema,
  CreateSimulationJobResponseSchema,
  CreateWorldExportJobResponseSchema,
  CreateWorldGenerationJobResponseSchema,
  CreateWorldTemplateResponseSchema,
  DataSourceConfigSchema,
  DeleteFleetResponseSchema,
  DeleteRobotApplicationResponseSchema,
  DeleteRobotResponseSchema,
  DeleteSimulationApplicationResponseSchema,
  DeleteWorldTemplateResponseSchema,
  DeploymentApplicationConfigSchema,
  DeploymentTimeoutSchema,
  DeregisterRobotResponseSchema,
  DescribeDeploymentJobResponseSchema,
  DescribeFleetResponseSchema,
  DescribeRobotApplicationResponseSchema,
  DescribeRobotResponseSchema,
  DescribeSimulationApplicationResponseSchema,
  DescribeSimulationJobBatchResponseSchema,
  DescribeSimulationJobResponseSchema,
  DescribeWorldExportJobResponseSchema,
  DescribeWorldGenerationJobResponseSchema,
  DescribeWorldResponseSchema,
  DescribeWorldTemplateResponseSchema,
  FilterSchema,
  FloorplanCountSchema,
  GPUUnitSchema,
  GetWorldTemplateBodyResponseSchema,
  InteriorCountPerFloorplanSchema,
  ListDeploymentJobsResponseSchema,
  ListFleetsResponseSchema,
  ListRobotApplicationsResponseSchema,
  ListRobotsResponseSchema,
  ListSimulationApplicationsResponseSchema,
  ListSimulationJobBatchesResponseSchema,
  ListSimulationJobsResponseSchema,
  ListTagsForResourceResponseSchema,
  ListWorldExportJobsResponseSchema,
  ListWorldGenerationJobsResponseSchema,
  ListWorldTemplatesResponseSchema,
  ListWorldsResponseSchema,
  MaxConcurrencySchema,
  PercentageSchema,
  RegisterRobotResponseSchema,
  RenderingEngineTypeSchema,
  RenderingEngineVersionTypeSchema,
  RepositoryUrlSchema,
  RestartSimulationJobResponseSchema,
  RobotApplicationConfigSchema,
  RobotSoftwareSuiteTypeSchema,
  RobotSoftwareSuiteVersionTypeSchema,
  S3BucketSchema,
  S3EtagSchema,
  S3KeySchema,
  S3ObjectSchema,
  SecurityGroupsSchema,
  SimulationApplicationConfigSchema,
  SimulationJobRequestSchema,
  SimulationSoftwareSuiteTypeSchema,
  SimulationSoftwareSuiteVersionTypeSchema,
  SimulationUnitSchema,
  SourceConfigSchema,
  StartSimulationJobBatchResponseSchema,
  SubnetsSchema,
  SyncDeploymentJobResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
  UpdateRobotApplicationResponseSchema,
  UpdateSimulationApplicationResponseSchema,
  UpdateWorldTemplateResponseSchema,
} from './components'

export const contract = {
  postBatchDeleteWorlds: oc
    .route({
      method: 'POST',
      path: '/batchDeleteWorlds',
      description: 'Deletes one or more worlds in a batch operation.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        worlds: z
          .array(ArnSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              'A list of Amazon Resource Names (arns) that correspond to worlds to delete.',
          }),
      }),
    )
    .output(BatchDeleteWorldsResponseSchema),
  postBatchDescribeSimulationJob: oc
    .route({
      method: 'POST',
      path: '/batchDescribeSimulationJob',
      description: 'Describes one or more simulation jobs.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        jobs: z
          .array(ArnSchema)
          .min(1)
          .max(100)
          .meta({
            description: 'A list of Amazon Resource Names (ARNs) of simulation jobs to describe.',
          }),
      }),
    )
    .output(BatchDescribeSimulationJobResponseSchema),
  postCancelDeploymentJob: oc
    .route({
      method: 'POST',
      path: '/cancelDeploymentJob',
      description:
        '<p>Cancels the specified deployment job.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        job: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The deployment job ARN to cancel.' }),
      }),
    )
    .output(CancelDeploymentJobResponseSchema),
  postCancelSimulationJob: oc
    .route({
      method: 'POST',
      path: '/cancelSimulationJob',
      description: 'Cancels the specified simulation job.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        job: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The simulation job ARN to cancel.' }),
      }),
    )
    .output(CancelSimulationJobResponseSchema),
  postCancelSimulationJobBatch: oc
    .route({
      method: 'POST',
      path: '/cancelSimulationJobBatch',
      description:
        'Cancels a simulation job batch. When you cancel a simulation job batch, you are also cancelling all of the active simulation jobs created as part of the batch. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        batch: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The id of the batch to cancel.' }),
      }),
    )
    .output(CancelSimulationJobBatchResponseSchema),
  postCancelWorldExportJob: oc
    .route({
      method: 'POST',
      path: '/cancelWorldExportJob',
      description: 'Cancels the specified export job.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        job: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({
            description: 'The Amazon Resource Name (arn) of the world export job to cancel.',
          }),
      }),
    )
    .output(CancelWorldExportJobResponseSchema),
  postCancelWorldGenerationJob: oc
    .route({
      method: 'POST',
      path: '/cancelWorldGenerationJob',
      description: 'Cancels the specified world generator job.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        job: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({
            description: 'The Amazon Resource Name (arn) of the world generator job to cancel.',
          }),
      }),
    )
    .output(CancelWorldGenerationJobResponseSchema),
  postCreateDeploymentJob: oc
    .route({
      method: 'POST',
      path: '/createDeploymentJob',
      description:
        '<p>Deploys a specific version of a robot application to robots in a fleet.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important> <p>The robot application must have a numbered <code>applicationVersion</code> for consistency reasons. To create a new version, use <code>CreateRobotApplicationVersion</code> or see <a href="https://docs.aws.amazon.com/robomaker/latest/dg/create-robot-application-version.html">Creating a Robot Application Version</a>. </p> <note> <p>After 90 days, deployment jobs expire and will be deleted. They will no longer be accessible. </p> </note>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        deploymentConfig: z
          .object({
            concurrentDeploymentPercentage: z
              .intersection(
                PercentageSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The percentage of robots receiving the deployment at the same time.',
                  }),
              )
              .exactOptional(),
            failureThresholdPercentage: z
              .intersection(
                PercentageSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The percentage of deployments that need to fail before stopping deployment.',
                  }),
              )
              .exactOptional(),
            robotDeploymentTimeoutInSeconds: z
              .intersection(
                DeploymentTimeoutSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The amount of time, in seconds, to wait for deployment to a single robot to complete. Choose a time between 1 minute and 7 days. The default is 5 hours.',
                  }),
              )
              .exactOptional(),
            downloadConditionFile: z
              .intersection(
                S3ObjectSchema,
                z.any().meta({ description: 'The download condition file.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a deployment configuration.' })
          .exactOptional(),
        clientRequestToken: z
          .string()
          .regex(/[a-zA-Z0-9_\-=]*/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          }),
        fleet: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the fleet to deploy.' }),
        deploymentApplicationConfigs: z
          .array(DeploymentApplicationConfigSchema)
          .length(1)
          .meta({ description: 'The deployment application configuration.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A map that contains tag keys and tag values that are attached to the deployment job.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateDeploymentJobResponseSchema),
  postCreateFleet: oc
    .route({
      method: 'POST',
      path: '/createFleet',
      description:
        '<p>Creates a fleet, a logical group of robots running the same robot application.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        name: z
          .string()
          .regex(/[a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the fleet.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A map that contains tag keys and tag values that are attached to the fleet.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateFleetResponseSchema),
  postCreateRobot: oc
    .route({
      method: 'POST',
      path: '/createRobot',
      description:
        '<p>Creates a robot.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        name: z
          .string()
          .regex(/[a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The name for the robot.' }),
        architecture: z
          .enum(['X86_64', 'ARM64', 'ARMHF'])
          .meta({ description: 'The target architecture of the robot.' }),
        greengrassGroupId: z
          .string()
          .regex(/.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Greengrass group id.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A map that contains tag keys and tag values that are attached to the robot.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateRobotResponseSchema),
  postCreateRobotApplication: oc
    .route({
      method: 'POST',
      path: '/createRobotApplication',
      description: 'Creates a robot application. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        name: z
          .string()
          .regex(/[a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the robot application.' }),
        sources: z
          .array(SourceConfigSchema)
          .meta({ description: 'The sources of the robot application.' })
          .exactOptional(),
        robotSoftwareSuite: z
          .object({
            name: z
              .intersection(
                RobotSoftwareSuiteTypeSchema,
                z
                  .any()
                  .meta({
                    description: 'The name of the robot software suite (ROS distribution).',
                  }),
              )
              .exactOptional(),
            version: z
              .intersection(
                RobotSoftwareSuiteVersionTypeSchema,
                z
                  .any()
                  .meta({
                    description: 'The version of the robot software suite (ROS distribution).',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a robot software suite (ROS distribution).' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A map that contains tag keys and tag values that are attached to the robot application.',
          })
          .exactOptional(),
        environment: z
          .object({
            uri: z
              .intersection(
                RepositoryUrlSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Docker image URI for either your robot or simulation applications.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The object that contains the Docker image URI for either your robot or simulation applications.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateRobotApplicationResponseSchema),
  postCreateRobotApplicationVersion: oc
    .route({
      method: 'POST',
      path: '/createRobotApplicationVersion',
      description: 'Creates a version of a robot application.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        application: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The application information for the robot application.' }),
        currentRevisionId: z
          .string()
          .regex(/[a-zA-Z0-9_.\-]*/)
          .min(1)
          .max(40)
          .meta({
            description:
              'The current revision id for the robot application. If you provide a value and it matches the latest revision ID, a new version will be created.',
          })
          .exactOptional(),
        s3Etags: z
          .array(S3EtagSchema)
          .meta({
            description:
              'The Amazon S3 identifier for the zip file bundle that you use for your robot application.',
          })
          .exactOptional(),
        imageDigest: z
          .string()
          .regex(/[Ss][Hh][Aa]256:[0-9a-fA-F]{64}/)
          .min(0)
          .max(72)
          .meta({
            description:
              'A SHA256 identifier for the Docker image that you use for your robot application.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateRobotApplicationVersionResponseSchema),
  postCreateSimulationApplication: oc
    .route({
      method: 'POST',
      path: '/createSimulationApplication',
      description: 'Creates a simulation application.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        name: z
          .string()
          .regex(/[a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the simulation application.' }),
        sources: z
          .array(SourceConfigSchema)
          .meta({ description: 'The sources of the simulation application.' })
          .exactOptional(),
        simulationSoftwareSuite: z
          .object({
            name: z
              .intersection(
                SimulationSoftwareSuiteTypeSchema,
                z.any().meta({ description: 'The name of the simulation software suite.' }),
              )
              .exactOptional(),
            version: z
              .intersection(
                SimulationSoftwareSuiteVersionTypeSchema,
                z.any().meta({ description: 'The version of the simulation software suite.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a simulation software suite.' }),
        robotSoftwareSuite: z
          .object({
            name: z
              .intersection(
                RobotSoftwareSuiteTypeSchema,
                z
                  .any()
                  .meta({
                    description: 'The name of the robot software suite (ROS distribution).',
                  }),
              )
              .exactOptional(),
            version: z
              .intersection(
                RobotSoftwareSuiteVersionTypeSchema,
                z
                  .any()
                  .meta({
                    description: 'The version of the robot software suite (ROS distribution).',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a robot software suite (ROS distribution).' }),
        renderingEngine: z
          .object({
            name: z
              .intersection(
                RenderingEngineTypeSchema,
                z.any().meta({ description: 'The name of the rendering engine.' }),
              )
              .exactOptional(),
            version: z
              .intersection(
                RenderingEngineVersionTypeSchema,
                z.any().meta({ description: 'The version of the rendering engine.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a rendering engine.' })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A map that contains tag keys and tag values that are attached to the simulation application.',
          })
          .exactOptional(),
        environment: z
          .object({
            uri: z
              .intersection(
                RepositoryUrlSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Docker image URI for either your robot or simulation applications.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The object that contains the Docker image URI for either your robot or simulation applications.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateSimulationApplicationResponseSchema),
  postCreateSimulationApplicationVersion: oc
    .route({
      method: 'POST',
      path: '/createSimulationApplicationVersion',
      description: 'Creates a simulation application with a specific revision id.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        application: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The application information for the simulation application.' }),
        currentRevisionId: z
          .string()
          .regex(/[a-zA-Z0-9_.\-]*/)
          .min(1)
          .max(40)
          .meta({
            description:
              'The current revision id for the simulation application. If you provide a value and it matches the latest revision ID, a new version will be created.',
          })
          .exactOptional(),
        s3Etags: z
          .array(S3EtagSchema)
          .meta({
            description:
              'The Amazon S3 eTag identifier for the zip file bundle that you use to create the simulation application.',
          })
          .exactOptional(),
        imageDigest: z
          .string()
          .regex(/[Ss][Hh][Aa]256:[0-9a-fA-F]{64}/)
          .min(0)
          .max(72)
          .meta({
            description:
              'The SHA256 digest used to identify the Docker image URI used to created the simulation application.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateSimulationApplicationVersionResponseSchema),
  postCreateSimulationJob: oc
    .route({
      method: 'POST',
      path: '/createSimulationJob',
      description:
        '<p>Creates a simulation job.</p> <note> <p>After 90 days, simulation jobs expire and will be deleted. They will no longer be accessible. </p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        clientRequestToken: z
          .string()
          .regex(/[a-zA-Z0-9_\-=]*/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
        outputLocation: z
          .object({
            s3Bucket: z
              .intersection(
                S3BucketSchema,
                z.any().meta({ description: 'The S3 bucket for output.' }),
              )
              .exactOptional(),
            s3Prefix: z
              .intersection(
                S3KeySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The S3 folder in the <code>s3Bucket</code> where output files will be placed.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The output location.' })
          .exactOptional(),
        loggingConfig: z
          .object({
            recordAllRosTopics: z
              .intersection(
                BoxedBooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A boolean indicating whether to record all ROS topics.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The logging configuration.' })
          .exactOptional(),
        maxJobDurationInSeconds: z
          .int()
          .meta({
            description:
              'The maximum simulation job duration in seconds (up to 14 days or 1,209,600 seconds. When <code>maxJobDurationInSeconds</code> is reached, the simulation job will status will transition to <code>Completed</code>.',
          }),
        iamRole: z
          .string()
          .regex(/arn:aws:iam::\w+:role\/.*/)
          .min(1)
          .max(255)
          .meta({
            description:
              'The IAM role name that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf. This is how credentials are passed in to your simulation job. ',
          }),
        failureBehavior: z
          .enum(['Fail', 'Continue'])
          .meta({
            description:
              '<p>The failure behavior the simulation job.</p> <dl> <dt>Continue</dt> <dd> <p>Leaves the instance running for its maximum timeout duration after a <code>4XX</code> error code.</p> </dd> <dt>Fail</dt> <dd> <p>Stop the simulation job and terminate the instance.</p> </dd> </dl>',
          })
          .exactOptional(),
        robotApplications: z
          .array(RobotApplicationConfigSchema)
          .length(1)
          .meta({ description: 'The robot application to use in the simulation job.' })
          .exactOptional(),
        simulationApplications: z
          .array(SimulationApplicationConfigSchema)
          .length(1)
          .meta({ description: 'The simulation application to use in the simulation job.' })
          .exactOptional(),
        dataSources: z
          .array(DataSourceConfigSchema)
          .min(1)
          .max(6)
          .meta({
            description:
              '<p>Specify data sources to mount read-only files from S3 into your simulation. These files are available under <code>/opt/robomaker/datasources/data_source_name</code>. </p> <note> <p>There is a limit of 100 files and a combined size of 25GB for all <code>DataSourceConfig</code> objects. </p> </note>',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A map that contains tag keys and tag values that are attached to the simulation job.',
          })
          .exactOptional(),
        vpcConfig: z
          .object({
            subnets: z
              .intersection(
                SubnetsSchema,
                z.any().meta({ description: 'A list of one or more subnet IDs in your VPC.' }),
              )
              .exactOptional(),
            securityGroups: z
              .intersection(
                SecurityGroupsSchema,
                z
                  .any()
                  .meta({ description: 'A list of one or more security groups IDs in your VPC.' }),
              )
              .exactOptional(),
            assignPublicIp: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description: 'A boolean indicating whether to assign a public IP address.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'If your simulation job accesses resources in a VPC, you provide this parameter identifying the list of security group IDs and subnet IDs. These must belong to the same VPC. You must provide at least one security group and two subnet IDs.',
          })
          .exactOptional(),
        compute: z
          .object({
            simulationUnitLimit: z
              .intersection(
                SimulationUnitSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The simulation unit limit. Your simulation is allocated CPU and memory proportional to the supplied simulation unit limit. A simulation unit is 1 vcpu and 2GB of memory. You are only billed for the SU utilization you consume up to the maximum value provided. The default is 15. ',
                  }),
              )
              .exactOptional(),
            computeType: z
              .intersection(
                ComputeTypeSchema,
                z.any().meta({ description: 'Compute type information for the simulation job.' }),
              )
              .exactOptional(),
            gpuUnitLimit: z
              .intersection(
                GPUUnitSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Compute GPU unit limit for the simulation job. It is the same as the number of GPUs allocated to the SimulationJob.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Compute information for the simulation job.' })
          .exactOptional(),
      }),
    )
    .output(CreateSimulationJobResponseSchema),
  postCreateWorldExportJob: oc
    .route({
      method: 'POST',
      path: '/createWorldExportJob',
      description: 'Creates a world export job.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        clientRequestToken: z
          .string()
          .regex(/[a-zA-Z0-9_\-=]*/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
        worlds: z
          .array(ArnSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              'A list of Amazon Resource Names (arns) that correspond to worlds to export.',
          }),
        outputLocation: z
          .object({
            s3Bucket: z
              .intersection(
                S3BucketSchema,
                z.any().meta({ description: 'The S3 bucket for output.' }),
              )
              .exactOptional(),
            s3Prefix: z
              .intersection(
                S3KeySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The S3 folder in the <code>s3Bucket</code> where output files will be placed.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The output location.' }),
        iamRole: z
          .string()
          .regex(/arn:aws:iam::\w+:role\/.*/)
          .min(1)
          .max(255)
          .meta({
            description:
              'The IAM role that the world export process uses to access the Amazon S3 bucket and put the export.',
          }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A map that contains tag keys and tag values that are attached to the world export job.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateWorldExportJobResponseSchema),
  postCreateWorldGenerationJob: oc
    .route({
      method: 'POST',
      path: '/createWorldGenerationJob',
      description: 'Creates worlds using the specified template.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        clientRequestToken: z
          .string()
          .regex(/[a-zA-Z0-9_\-=]*/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
        template: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({
            description:
              'The Amazon Resource Name (arn) of the world template describing the worlds you want to create.',
          }),
        worldCount: z
          .object({
            floorplanCount: z
              .intersection(
                FloorplanCountSchema,
                z.any().meta({ description: 'The number of unique floorplans.' }),
              )
              .exactOptional(),
            interiorCountPerFloorplan: z
              .intersection(
                InteriorCountPerFloorplanSchema,
                z.any().meta({ description: 'The number of unique interiors per floorplan.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>The number of worlds that will be created. You can configure the number of unique floorplans and the number of unique interiors for each floor plan. For example, if you want 1 world with 20 unique interiors, you set <code>floorplanCount = 1</code> and <code>interiorCountPerFloorplan = 20</code>. This will result in 20 worlds (<code>floorplanCount</code> * <code>interiorCountPerFloorplan)</code>. </p> <p>If you set <code>floorplanCount = 4</code> and <code>interiorCountPerFloorplan = 5</code>, there will be 20 worlds with 5 unique floor plans. </p>',
          }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A map that contains tag keys and tag values that are attached to the world generator job.',
          })
          .exactOptional(),
        worldTags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A map that contains tag keys and tag values that are attached to the generated worlds.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateWorldGenerationJobResponseSchema),
  postCreateWorldTemplate: oc
    .route({
      method: 'POST',
      path: '/createWorldTemplate',
      description: 'Creates a world template.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        clientRequestToken: z
          .string()
          .regex(/[a-zA-Z0-9_\-=]*/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
        name: z
          .string()
          .regex(/.*/)
          .min(0)
          .max(255)
          .meta({ description: 'The name of the world template.' })
          .exactOptional(),
        templateBody: z
          .string()
          .regex(/[\S\s]+/)
          .min(1)
          .max(262144)
          .meta({ description: 'The world template body.' })
          .exactOptional(),
        templateLocation: z
          .object({
            s3Bucket: z
              .intersection(
                S3BucketSchema,
                z.any().meta({ description: 'The Amazon S3 bucket name.' }),
              )
              .exactOptional(),
            s3Key: z
              .intersection(
                S3KeySchema,
                z
                  .any()
                  .meta({ description: 'The list of S3 keys identifying the data source files.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a template location.' })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A map that contains tag keys and tag values that are attached to the world template.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateWorldTemplateResponseSchema),
  postDeleteFleet: oc
    .route({
      method: 'POST',
      path: '/deleteFleet',
      description:
        '<p>Deletes a fleet.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        fleet: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      }),
    )
    .output(DeleteFleetResponseSchema),
  postDeleteRobot: oc
    .route({
      method: 'POST',
      path: '/deleteRobot',
      description:
        '<p>Deletes a robot.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        robot: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
      }),
    )
    .output(DeleteRobotResponseSchema),
  postDeleteRobotApplication: oc
    .route({
      method: 'POST',
      path: '/deleteRobotApplication',
      description: 'Deletes a robot application.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        application: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the the robot application.' }),
        applicationVersion: z
          .string()
          .regex(/(\$LATEST)|[0-9]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The version of the robot application to delete.' })
          .exactOptional(),
      }),
    )
    .output(DeleteRobotApplicationResponseSchema),
  postDeleteSimulationApplication: oc
    .route({
      method: 'POST',
      path: '/deleteSimulationApplication',
      description: 'Deletes a simulation application.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        application: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({
            description: 'The application information for the simulation application to delete.',
          }),
        applicationVersion: z
          .string()
          .regex(/(\$LATEST)|[0-9]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The version of the simulation application to delete.' })
          .exactOptional(),
      }),
    )
    .output(DeleteSimulationApplicationResponseSchema),
  postDeleteWorldTemplate: oc
    .route({
      method: 'POST',
      path: '/deleteWorldTemplate',
      description: 'Deletes a world template.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        template: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({
            description: 'The Amazon Resource Name (arn) of the world template you want to delete.',
          }),
      }),
    )
    .output(DeleteWorldTemplateResponseSchema),
  postDeregisterRobot: oc
    .route({
      method: 'POST',
      path: '/deregisterRobot',
      description:
        '<p>Deregisters a robot.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        fleet: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
        robot: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
      }),
    )
    .output(DeregisterRobotResponseSchema),
  postDescribeDeploymentJob: oc
    .route({
      method: 'POST',
      path: '/describeDeploymentJob',
      description:
        '<p>Describes a deployment job.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        job: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the deployment job.' }),
      }),
    )
    .output(DescribeDeploymentJobResponseSchema),
  postDescribeFleet: oc
    .route({
      method: 'POST',
      path: '/describeFleet',
      description:
        '<p>Describes a fleet.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        fleet: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      }),
    )
    .output(DescribeFleetResponseSchema),
  postDescribeRobot: oc
    .route({
      method: 'POST',
      path: '/describeRobot',
      description:
        '<p>Describes a robot.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        robot: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the robot to be described.' }),
      }),
    )
    .output(DescribeRobotResponseSchema),
  postDescribeRobotApplication: oc
    .route({
      method: 'POST',
      path: '/describeRobotApplication',
      description: 'Describes a robot application.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        application: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the robot application.' }),
        applicationVersion: z
          .string()
          .regex(/(\$LATEST)|[0-9]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The version of the robot application to describe.' })
          .exactOptional(),
      }),
    )
    .output(DescribeRobotApplicationResponseSchema),
  postDescribeSimulationApplication: oc
    .route({
      method: 'POST',
      path: '/describeSimulationApplication',
      description: 'Describes a simulation application.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        application: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The application information for the simulation application.' }),
        applicationVersion: z
          .string()
          .regex(/(\$LATEST)|[0-9]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The version of the simulation application to describe.' })
          .exactOptional(),
      }),
    )
    .output(DescribeSimulationApplicationResponseSchema),
  postDescribeSimulationJob: oc
    .route({
      method: 'POST',
      path: '/describeSimulationJob',
      description: 'Describes a simulation job.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        job: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({
            description: 'The Amazon Resource Name (ARN) of the simulation job to be described.',
          }),
      }),
    )
    .output(DescribeSimulationJobResponseSchema),
  postDescribeSimulationJobBatch: oc
    .route({
      method: 'POST',
      path: '/describeSimulationJobBatch',
      description: 'Describes a simulation job batch.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        batch: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The id of the batch to describe.' }),
      }),
    )
    .output(DescribeSimulationJobBatchResponseSchema),
  postDescribeWorld: oc
    .route({
      method: 'POST',
      path: '/describeWorld',
      description: 'Describes a world.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        world: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({
            description: 'The Amazon Resource Name (arn) of the world you want to describe.',
          }),
      }),
    )
    .output(DescribeWorldResponseSchema),
  postDescribeWorldExportJob: oc
    .route({
      method: 'POST',
      path: '/describeWorldExportJob',
      description: 'Describes a world export job.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        job: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({
            description: 'The Amazon Resource Name (arn) of the world export job to describe.',
          }),
      }),
    )
    .output(DescribeWorldExportJobResponseSchema),
  postDescribeWorldGenerationJob: oc
    .route({
      method: 'POST',
      path: '/describeWorldGenerationJob',
      description: 'Describes a world generation job.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        job: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({
            description: 'The Amazon Resource Name (arn) of the world generation job to describe.',
          }),
      }),
    )
    .output(DescribeWorldGenerationJobResponseSchema),
  postDescribeWorldTemplate: oc
    .route({
      method: 'POST',
      path: '/describeWorldTemplate',
      description: 'Describes a world template.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        template: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({
            description:
              'The Amazon Resource Name (arn) of the world template you want to describe.',
          }),
      }),
    )
    .output(DescribeWorldTemplateResponseSchema),
  postGetWorldTemplateBody: oc
    .route({
      method: 'POST',
      path: '/getWorldTemplateBody',
      description: 'Gets the world template body.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        template: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (arn) of the world template.' })
          .exactOptional(),
        generationJob: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (arn) of the world generator job.' })
          .exactOptional(),
      }),
    )
    .output(GetWorldTemplateBodyResponseSchema),
  postListDeploymentJobs: oc
    .route({
      method: 'POST',
      path: '/listDeploymentJobs',
      description:
        '<p>Returns a list of deployment jobs for a fleet. You can optionally provide filters to retrieve specific deployment jobs.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .array(FilterSchema)
          .length(1)
          .meta({
            description:
              '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>fleetName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>InProgress</code> or the status <code>Pending</code>.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(ListDeploymentJobsResponseSchema),
  postListFleets: oc
    .route({
      method: 'POST',
      path: '/listFleets',
      description:
        '<p>Returns a list of fleets. You can optionally provide filters to retrieve specific fleets.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .array(FilterSchema)
          .length(1)
          .meta({
            description:
              '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(ListFleetsResponseSchema),
  postListRobotApplications: oc
    .route({
      method: 'POST',
      path: '/listRobotApplications',
      description:
        'Returns a list of robot application. You can optionally provide filters to retrieve specific robot applications.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        versionQualifier: z
          .string()
          .regex(/ALL/)
          .min(1)
          .max(255)
          .meta({ description: 'The version qualifier of the robot application.' })
          .exactOptional(),
        filters: z
          .array(FilterSchema)
          .length(1)
          .meta({
            description:
              '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(ListRobotApplicationsResponseSchema),
  postListRobots: oc
    .route({
      method: 'POST',
      path: '/listRobots',
      description:
        '<p>Returns a list of robots. You can optionally provide filters to retrieve specific robots.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .array(FilterSchema)
          .length(1)
          .meta({
            description:
              '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>fleetName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>Registered</code> or the status <code>Available</code>.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(ListRobotsResponseSchema),
  postListSimulationApplications: oc
    .route({
      method: 'POST',
      path: '/listSimulationApplications',
      description:
        'Returns a list of simulation applications. You can optionally provide filters to retrieve specific simulation applications. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        versionQualifier: z
          .string()
          .regex(/ALL/)
          .min(1)
          .max(255)
          .meta({ description: 'The version qualifier of the simulation application.' })
          .exactOptional(),
        filters: z
          .array(FilterSchema)
          .length(1)
          .meta({
            description:
              '<p>Optional list of filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(ListSimulationApplicationsResponseSchema),
  postListSimulationJobBatches: oc
    .route({
      method: 'POST',
      path: '/listSimulationJobBatches',
      description:
        'Returns a list simulation job batches. You can optionally provide filters to retrieve specific simulation batch jobs. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .array(FilterSchema)
          .length(1)
          .meta({ description: 'Optional filters to limit results.' })
          .exactOptional(),
      }),
    )
    .output(ListSimulationJobBatchesResponseSchema),
  postListSimulationJobs: oc
    .route({
      method: 'POST',
      path: '/listSimulationJobs',
      description:
        'Returns a list of simulation jobs. You can optionally provide filters to retrieve specific simulation jobs. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .array(FilterSchema)
          .length(1)
          .meta({
            description:
              '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>simulationApplicationName</code> and <code>robotApplicationName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>Preparing</code> or the status <code>Running</code>.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(ListSimulationJobsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Lists all tags on a AWS RoboMaker resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description:
        '<p>Adds or edits tags for a AWS RoboMaker resource.</p> <p>Each tag consists of a tag key and a tag value. Tag keys and tag values are both required, but tag values can be empty strings. </p> <p>For information about the rules that apply to tag keys and tag values, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/allocation-tag-restrictions.html">User-Defined Tag Restrictions</a> in the <i>AWS Billing and Cost Management User Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A map that contains tag keys and tag values that are attached to the resource.',
          }),
      }),
    )
    .output(TagResourceResponseSchema),
  postListWorldExportJobs: oc
    .route({
      method: 'POST',
      path: '/listWorldExportJobs',
      description: 'Lists world export jobs.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .array(FilterSchema)
          .length(1)
          .meta({
            description:
              'Optional filters to limit results. You can use <code>generationJobId</code> and <code>templateId</code>.',
          })
          .exactOptional(),
      }),
    )
    .output(ListWorldExportJobsResponseSchema),
  postListWorldGenerationJobs: oc
    .route({
      method: 'POST',
      path: '/listWorldGenerationJobs',
      description: 'Lists world generator jobs.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .array(FilterSchema)
          .length(1)
          .meta({
            description:
              'Optional filters to limit results. You can use <code>status</code> and <code>templateId</code>.',
          })
          .exactOptional(),
      }),
    )
    .output(ListWorldGenerationJobsResponseSchema),
  postListWorldTemplates: oc
    .route({
      method: 'POST',
      path: '/listWorldTemplates',
      description: 'Lists world templates.',
      successDescription: 'Success',
    })
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListWorldTemplatesResponseSchema),
  postListWorlds: oc
    .route({
      method: 'POST',
      path: '/listWorlds',
      description: 'Lists worlds.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .array(FilterSchema)
          .length(1)
          .meta({
            description: 'Optional filters to limit results. You can use <code>status</code>.',
          })
          .exactOptional(),
      }),
    )
    .output(ListWorldsResponseSchema),
  postRegisterRobot: oc
    .route({
      method: 'POST',
      path: '/registerRobot',
      description:
        '<p>Registers a robot with a fleet.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        fleet: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
        robot: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
      }),
    )
    .output(RegisterRobotResponseSchema),
  postRestartSimulationJob: oc
    .route({
      method: 'POST',
      path: '/restartSimulationJob',
      description: 'Restarts a running simulation job.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        job: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the simulation job.' }),
      }),
    )
    .output(RestartSimulationJobResponseSchema),
  postStartSimulationJobBatch: oc
    .route({
      method: 'POST',
      path: '/startSimulationJobBatch',
      description:
        'Starts a new simulation job batch. The batch is defined using one or more <code>SimulationJobRequest</code> objects. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        clientRequestToken: z
          .string()
          .regex(/[a-zA-Z0-9_\-=]*/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
        batchPolicy: z
          .object({
            timeoutInSeconds: z
              .intersection(
                BatchTimeoutInSecondsSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The amount of time, in seconds, to wait for the batch to complete. </p> <p>If a batch times out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), they will be moved to the failed list and the batch status will be <code>Failed</code>. If the pending requests were failing for any other reason, the failed pending requests will be moved to the failed list and the batch status will be <code>TimedOut</code>. </p>',
                  }),
              )
              .exactOptional(),
            maxConcurrency: z
              .intersection(
                MaxConcurrencySchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The number of active simulation jobs create as part of the batch that can be in an active state at the same time. </p> <p>Active states include: <code>Pending</code>,<code>Preparing</code>, <code>Running</code>, <code>Restarting</code>, <code>RunningFailed</code> and <code>Terminating</code>. All other states are terminal states. </p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about the batch policy.' })
          .exactOptional(),
        createSimulationJobRequests: z
          .array(SimulationJobRequestSchema)
          .min(1)
          .max(1000)
          .meta({ description: 'A list of simulation job requests to create in the batch.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A map that contains tag keys and tag values that are attached to the deployment job batch.',
          })
          .exactOptional(),
      }),
    )
    .output(StartSimulationJobBatchResponseSchema),
  postSyncDeploymentJob: oc
    .route({
      method: 'POST',
      path: '/syncDeploymentJob',
      description:
        '<p>Syncrhonizes robots in a fleet to the latest deployment. This is helpful if robots were added after a deployment.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        clientRequestToken: z
          .string()
          .regex(/[a-zA-Z0-9_\-=]*/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          }),
        fleet: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The target fleet for the synchronization.' }),
      }),
    )
    .output(SyncDeploymentJobResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description:
        '<p>Removes the specified tags from the specified AWS RoboMaker resource.</p> <p>To remove a tag, specify the tag key. To change the tag value of an existing tag key, use <a href="https://docs.aws.amazon.com/robomaker/latest/dg/API_TagResource.html"> <code>TagResource</code> </a>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  postUpdateRobotApplication: oc
    .route({
      method: 'POST',
      path: '/updateRobotApplication',
      description: 'Updates a robot application.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        application: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The application information for the robot application.' }),
        sources: z
          .array(SourceConfigSchema)
          .meta({ description: 'The sources of the robot application.' })
          .exactOptional(),
        robotSoftwareSuite: z
          .object({
            name: z
              .intersection(
                RobotSoftwareSuiteTypeSchema,
                z
                  .any()
                  .meta({
                    description: 'The name of the robot software suite (ROS distribution).',
                  }),
              )
              .exactOptional(),
            version: z
              .intersection(
                RobotSoftwareSuiteVersionTypeSchema,
                z
                  .any()
                  .meta({
                    description: 'The version of the robot software suite (ROS distribution).',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a robot software suite (ROS distribution).' }),
        currentRevisionId: z
          .string()
          .regex(/[a-zA-Z0-9_.\-]*/)
          .min(1)
          .max(40)
          .meta({ description: 'The revision id for the robot application.' })
          .exactOptional(),
        environment: z
          .object({
            uri: z
              .intersection(
                RepositoryUrlSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Docker image URI for either your robot or simulation applications.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The object that contains the Docker image URI for either your robot or simulation applications.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateRobotApplicationResponseSchema),
  postUpdateSimulationApplication: oc
    .route({
      method: 'POST',
      path: '/updateSimulationApplication',
      description: 'Updates a simulation application.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        application: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The application information for the simulation application.' }),
        sources: z
          .array(SourceConfigSchema)
          .meta({ description: 'The sources of the simulation application.' })
          .exactOptional(),
        simulationSoftwareSuite: z
          .object({
            name: z
              .intersection(
                SimulationSoftwareSuiteTypeSchema,
                z.any().meta({ description: 'The name of the simulation software suite.' }),
              )
              .exactOptional(),
            version: z
              .intersection(
                SimulationSoftwareSuiteVersionTypeSchema,
                z.any().meta({ description: 'The version of the simulation software suite.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a simulation software suite.' }),
        robotSoftwareSuite: z
          .object({
            name: z
              .intersection(
                RobotSoftwareSuiteTypeSchema,
                z
                  .any()
                  .meta({
                    description: 'The name of the robot software suite (ROS distribution).',
                  }),
              )
              .exactOptional(),
            version: z
              .intersection(
                RobotSoftwareSuiteVersionTypeSchema,
                z
                  .any()
                  .meta({
                    description: 'The version of the robot software suite (ROS distribution).',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a robot software suite (ROS distribution).' }),
        renderingEngine: z
          .object({
            name: z
              .intersection(
                RenderingEngineTypeSchema,
                z.any().meta({ description: 'The name of the rendering engine.' }),
              )
              .exactOptional(),
            version: z
              .intersection(
                RenderingEngineVersionTypeSchema,
                z.any().meta({ description: 'The version of the rendering engine.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a rendering engine.' })
          .exactOptional(),
        currentRevisionId: z
          .string()
          .regex(/[a-zA-Z0-9_.\-]*/)
          .min(1)
          .max(40)
          .meta({ description: 'The revision id for the robot application.' })
          .exactOptional(),
        environment: z
          .object({
            uri: z
              .intersection(
                RepositoryUrlSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Docker image URI for either your robot or simulation applications.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The object that contains the Docker image URI for either your robot or simulation applications.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateSimulationApplicationResponseSchema),
  postUpdateWorldTemplate: oc
    .route({
      method: 'POST',
      path: '/updateWorldTemplate',
      description: 'Updates a world template.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        template: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (arn) of the world template to update.' }),
        name: z
          .string()
          .regex(/.*/)
          .min(0)
          .max(255)
          .meta({ description: 'The name of the template.' })
          .exactOptional(),
        templateBody: z
          .string()
          .regex(/[\S\s]+/)
          .min(1)
          .max(262144)
          .meta({ description: 'The world template body.' })
          .exactOptional(),
        templateLocation: z
          .object({
            s3Bucket: z
              .intersection(
                S3BucketSchema,
                z.any().meta({ description: 'The Amazon S3 bucket name.' }),
              )
              .exactOptional(),
            s3Key: z
              .intersection(
                S3KeySchema,
                z
                  .any()
                  .meta({ description: 'The list of S3 keys identifying the data source files.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a template location.' })
          .exactOptional(),
      }),
    )
    .output(UpdateWorldTemplateResponseSchema),
}
