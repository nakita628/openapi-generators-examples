import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddNotificationChannelsResponseSchema,
  BatchGetFrameMetricDataResponseSchema,
  BooleanSchema,
  ChannelSchema,
  ConfigureAgentResponseSchema,
  DeleteProfilingGroupResponseSchema,
  DescribeProfilingGroupResponseSchema,
  FrameMetricSchema,
  GetNotificationConfigurationResponseSchema,
  GetPolicyResponseSchema,
  GetProfileResponseSchema,
  ListProfileTimesResponseSchema,
  ListProfilingGroupsResponseSchema,
  PostAgentProfileResponseSchema,
  PrincipalSchema,
  PutPermissionResponseSchema,
  RemoveNotificationChannelResponseSchema,
  RemovePermissionResponseSchema,
  StringSchema,
  UpdateProfilingGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const profilingGroupsRouter = t.router({
  getProfilingGroupsProfilingGroupNameNotificationConfiguration: t.procedure
    .input(
      z.object({
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(GetNotificationConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProfilingGroupsProfilingGroupNameNotificationConfiguration: t.procedure
    .input(
      z.object({
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
        channels: z
          .array(ChannelSchema)
          .min(1)
          .max(2)
          .meta({ description: 'One or 2 channels to report to when anomalies are detected.' }),
      }),
    )
    .output(AddNotificationChannelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProfilingGroupsProfilingGroupNameFramesMetrics: t.procedure
    .input(
      z.object({
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
        period: z.string().min(1).max(64).exactOptional(),
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
        startTime: z.iso.datetime({ offset: true }).exactOptional(),
        targetResolution: z.enum(['PT5M', 'PT1H', 'P1D']).exactOptional(),
        frameMetrics: z
          .array(FrameMetricSchema)
          .meta({
            description:
              ' The details of the metrics that are used to request a time series of values. The metric includes the name of the frame, the aggregation type to calculate the metric value for the frame, and the thread states to use to get the count for the metric value of the frame.',
          })
          .exactOptional(),
      }),
    )
    .output(BatchGetFrameMetricDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProfilingGroupsProfilingGroupNameConfigureAgent: t.procedure
    .input(
      z.object({
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
        fleetInstanceId: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              " A universally unique identifier (UUID) for a profiling instance. For example, if the profiling instance is an Amazon EC2 instance, it is the instance ID. If it is an AWS Fargate container, it is the container's task ID. ",
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              '<p> Metadata captured about the compute platform the agent is running on. It includes information about sampling and reporting. The valid fields are:</p> <ul> <li> <p> <code>COMPUTE_PLATFORM</code> - The compute platform on which the agent is running </p> </li> <li> <p> <code>AGENT_ID</code> - The ID for an agent instance. </p> </li> <li> <p> <code>AWS_REQUEST_ID</code> - The AWS request ID of a Lambda invocation. </p> </li> <li> <p> <code>EXECUTION_ENVIRONMENT</code> - The execution environment a Lambda function is running on. </p> </li> <li> <p> <code>LAMBDA_FUNCTION_ARN</code> - The Amazon Resource Name (ARN) that is used to invoke a Lambda function. </p> </li> <li> <p> <code>LAMBDA_MEMORY_LIMIT_IN_MB</code> - The memory allocated to a Lambda function. </p> </li> <li> <p> <code>LAMBDA_REMAINING_TIME_IN_MILLISECONDS</code> - The time in milliseconds before execution of a Lambda function times out. </p> </li> <li> <p> <code>LAMBDA_TIME_GAP_BETWEEN_INVOKES_IN_MILLISECONDS</code> - The time in milliseconds between two invocations of a Lambda function. </p> </li> <li> <p> <code>LAMBDA_PREVIOUS_EXECUTION_TIME_IN_MILLISECONDS</code> - The time in milliseconds for the previous Lambda invocation. </p> </li> </ul>',
          })
          .exactOptional(),
      }),
    )
    .output(ConfigureAgentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProfilingGroupsProfilingGroupName: t.procedure
    .input(
      z.object({
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(DescribeProfilingGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProfilingGroupsProfilingGroupName: t.procedure
    .input(
      z.object({
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
        agentOrchestrationConfig: z
          .object({
            profilingEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' A <code>Boolean</code> that specifies whether the profiling agent collects profiling data or not. Set to <code>true</code> to enable profiling. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' Specifies whether profiling is enabled or disabled for a profiling group. It is used by <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> to enable or disable profiling for a profiling group. ',
          }),
      }),
    )
    .output(UpdateProfilingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProfilingGroupsProfilingGroupName: t.procedure
    .input(
      z.object({
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(DeleteProfilingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProfilingGroupsProfilingGroupNamePolicy: t.procedure
    .input(
      z.object({
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(GetPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProfilingGroupsProfilingGroupNameProfile: t.procedure
    .input(
      z.object({
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
        maxDepth: z.int().min(1).max(10000).exactOptional(),
        period: z.string().min(1).max(64).exactOptional(),
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
        startTime: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(GetProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTime: t.procedure
    .input(
      z.object({
        endTime: z.iso.datetime({ offset: true }),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        nextToken: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(64)
          .exactOptional(),
        orderBy: z.enum(['TimestampDescending', 'TimestampAscending']).exactOptional(),
        period: z.enum(['PT5M', 'PT1H', 'P1D']),
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
        startTime: z.iso.datetime({ offset: true }),
      }),
    )
    .output(ListProfileTimesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProfilingGroups: t.procedure
    .input(
      z.object({
        includeDescription: z.boolean().exactOptional(),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        nextToken: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    )
    .output(ListProfilingGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProfilingGroupsProfilingGroupNameAgentProfileContentType: t.procedure
    .input(
      z.object({
        profileToken: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(64)
          .exactOptional(),
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
        agentProfile: z.string().meta({ description: ' The submitted profiling data. ' }),
      }),
    )
    .output(PostAgentProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProfilingGroupsProfilingGroupNamePolicyActionGroup: t.procedure
    .input(
      z.object({
        actionGroup: z.literal('agentPermissions'),
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
        principals: z
          .array(PrincipalSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              ' A list ARNs for the roles and users you want to grant access to the profiling group. Wildcards are not are supported in the ARNs. ',
          }),
        revisionId: z
          .string()
          .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)
          .meta({
            description:
              ' A universally unique identifier (UUID) for the revision of the policy you are adding to the profiling group. Do not specify this when you add permissions to a profiling group for the first time. If a policy already exists on the profiling group, you must specify the <code>revisionId</code>. ',
          })
          .exactOptional(),
      }),
    )
    .output(PutPermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProfilingGroupsProfilingGroupNameNotificationConfigurationChannelId: t.procedure
    .input(
      z.object({
        channelId: z.string().regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(RemoveNotificationChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProfilingGroupsProfilingGroupNamePolicyActionGroupRevisionId: t.procedure
    .input(
      z.object({
        actionGroup: z.literal('agentPermissions'),
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
        revisionId: z
          .string()
          .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
      }),
    )
    .output(RemovePermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
