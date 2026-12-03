import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  BoxedBooleanSchema,
  ComputeTypeSchema,
  CreateSimulationJobResponseSchema,
  DataSourceConfigSchema,
  GPUUnitSchema,
  RobotApplicationConfigSchema,
  S3BucketSchema,
  S3KeySchema,
  SecurityGroupsSchema,
  SimulationApplicationConfigSchema,
  SimulationUnitSchema,
  SubnetsSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const createSimulationJobRouter = t.router({
  postCreateSimulationJob: t.procedure
    .input(
      v.object({
        clientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_\-=]*/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
            ),
          ),
        ),
        outputLocation: v.optional(
          v.pipe(
            v.partial(
              v.object({
                s3Bucket: v.intersect([
                  S3BucketSchema,
                  v.pipe(v.any(), v.description('The S3 bucket for output.')),
                ]),
                s3Prefix: v.intersect([
                  S3KeySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The S3 folder in the <code>s3Bucket</code> where output files will be placed.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The output location.'),
          ),
        ),
        loggingConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                recordAllRosTopics: v.intersect([
                  BoxedBooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>A boolean indicating whether to record all ROS topics.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>AWS RoboMaker is ending support for ROS software suite. For additional information, see https://docs.aws.amazon.com/robomaker/latest/dg/software-support-policy.html.',
                    ),
                    v.metadata({ deprecated: true }),
                  ),
                ]),
              }),
            ),
            v.description('The logging configuration.'),
          ),
        ),
        maxJobDurationInSeconds: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The maximum simulation job duration in seconds (up to 14 days or 1,209,600 seconds. When <code>maxJobDurationInSeconds</code> is reached, the simulation job will status will transition to <code>Completed</code>.',
          ),
        ),
        iamRole: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:aws:iam::\w+:role\/.*/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description(
            'The IAM role name that allows the simulation instance to call the AWS APIs that are specified in its associated policies on your behalf. This is how credentials are passed in to your simulation job. ',
          ),
        ),
        failureBehavior: v.optional(
          v.pipe(
            v.picklist(['Fail', 'Continue']),
            v.description(
              '<p>The failure behavior the simulation job.</p> <dl> <dt>Continue</dt> <dd> <p>Leaves the instance running for its maximum timeout duration after a <code>4XX</code> error code.</p> </dd> <dt>Fail</dt> <dd> <p>Stop the simulation job and terminate the instance.</p> </dd> </dl>',
            ),
          ),
        ),
        robotApplications: v.optional(
          v.pipe(
            v.pipe(v.array(RobotApplicationConfigSchema), v.length(1)),
            v.description('The robot application to use in the simulation job.'),
          ),
        ),
        simulationApplications: v.optional(
          v.pipe(
            v.pipe(v.array(SimulationApplicationConfigSchema), v.length(1)),
            v.description('The simulation application to use in the simulation job.'),
          ),
        ),
        dataSources: v.optional(
          v.pipe(
            v.pipe(v.array(DataSourceConfigSchema), v.minLength(1), v.maxLength(6)),
            v.description(
              '<p>Specify data sources to mount read-only files from S3 into your simulation. These files are available under <code>/opt/robomaker/datasources/data_source_name</code>. </p> <note> <p>There is a limit of 100 files and a combined size of 25GB for all <code>DataSourceConfig</code> objects. </p> </note>',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A map that contains tag keys and tag values that are attached to the simulation job.',
            ),
          ),
        ),
        vpcConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                subnets: v.intersect([
                  SubnetsSchema,
                  v.pipe(v.any(), v.description('A list of one or more subnet IDs in your VPC.')),
                ]),
                securityGroups: v.intersect([
                  SecurityGroupsSchema,
                  v.pipe(
                    v.any(),
                    v.description('A list of one or more security groups IDs in your VPC.'),
                  ),
                ]),
                assignPublicIp: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description('A boolean indicating whether to assign a public IP address.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'If your simulation job accesses resources in a VPC, you provide this parameter identifying the list of security group IDs and subnet IDs. These must belong to the same VPC. You must provide at least one security group and two subnet IDs.',
            ),
          ),
        ),
        compute: v.optional(
          v.pipe(
            v.partial(
              v.object({
                simulationUnitLimit: v.intersect([
                  SimulationUnitSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The simulation unit limit. Your simulation is allocated CPU and memory proportional to the supplied simulation unit limit. A simulation unit is 1 vcpu and 2GB of memory. You are only billed for the SU utilization you consume up to the maximum value provided. The default is 15. ',
                    ),
                  ),
                ]),
                computeType: v.intersect([
                  ComputeTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description('Compute type information for the simulation job.'),
                  ),
                ]),
                gpuUnitLimit: v.intersect([
                  GPUUnitSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Compute GPU unit limit for the simulation job. It is the same as the number of GPUs allocated to the SimulationJob.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Compute information for the simulation job.'),
          ),
        ),
      }),
    )
    .output(CreateSimulationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
