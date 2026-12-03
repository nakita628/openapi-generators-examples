import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        profilingGroupName: v.pipe(
          v.string(),
          v.regex(/^[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(GetNotificationConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProfilingGroupsProfilingGroupNameNotificationConfiguration: t.procedure
    .input(
      v.object({
        profilingGroupName: v.pipe(
          v.string(),
          v.regex(/^[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        channels: v.pipe(
          v.pipe(v.array(ChannelSchema), v.minLength(1), v.maxLength(2)),
          v.description('One or 2 channels to report to when anomalies are detected.'),
        ),
      }),
    )
    .output(AddNotificationChannelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProfilingGroupsProfilingGroupNameFramesMetrics: t.procedure
    .input(
      v.object({
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        period: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
        profilingGroupName: v.pipe(
          v.string(),
          v.regex(/^[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        targetResolution: v.optional(v.picklist(['PT5M', 'PT1H', 'P1D'])),
        frameMetrics: v.optional(
          v.pipe(
            v.array(FrameMetricSchema),
            v.description(
              ' The details of the metrics that are used to request a time series of values. The metric includes the name of the frame, the aggregation type to calculate the metric value for the frame, and the thread states to use to get the count for the metric value of the frame.',
            ),
          ),
        ),
      }),
    )
    .output(BatchGetFrameMetricDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProfilingGroupsProfilingGroupNameConfigureAgent: t.procedure
    .input(
      v.object({
        profilingGroupName: v.pipe(
          v.string(),
          v.regex(/^[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        fleetInstanceId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              " A universally unique identifier (UUID) for a profiling instance. For example, if the profiling instance is an Amazon EC2 instance, it is the instance ID. If it is an AWS Fargate container, it is the container's task ID. ",
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              '<p> Metadata captured about the compute platform the agent is running on. It includes information about sampling and reporting. The valid fields are:</p> <ul> <li> <p> <code>COMPUTE_PLATFORM</code> - The compute platform on which the agent is running </p> </li> <li> <p> <code>AGENT_ID</code> - The ID for an agent instance. </p> </li> <li> <p> <code>AWS_REQUEST_ID</code> - The AWS request ID of a Lambda invocation. </p> </li> <li> <p> <code>EXECUTION_ENVIRONMENT</code> - The execution environment a Lambda function is running on. </p> </li> <li> <p> <code>LAMBDA_FUNCTION_ARN</code> - The Amazon Resource Name (ARN) that is used to invoke a Lambda function. </p> </li> <li> <p> <code>LAMBDA_MEMORY_LIMIT_IN_MB</code> - The memory allocated to a Lambda function. </p> </li> <li> <p> <code>LAMBDA_REMAINING_TIME_IN_MILLISECONDS</code> - The time in milliseconds before execution of a Lambda function times out. </p> </li> <li> <p> <code>LAMBDA_TIME_GAP_BETWEEN_INVOKES_IN_MILLISECONDS</code> - The time in milliseconds between two invocations of a Lambda function. </p> </li> <li> <p> <code>LAMBDA_PREVIOUS_EXECUTION_TIME_IN_MILLISECONDS</code> - The time in milliseconds for the previous Lambda invocation. </p> </li> </ul>',
            ),
          ),
        ),
      }),
    )
    .output(ConfigureAgentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProfilingGroupsProfilingGroupName: t.procedure
    .input(
      v.object({
        profilingGroupName: v.pipe(
          v.string(),
          v.regex(/^[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(DescribeProfilingGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProfilingGroupsProfilingGroupName: t.procedure
    .input(
      v.object({
        profilingGroupName: v.pipe(
          v.string(),
          v.regex(/^[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        agentOrchestrationConfig: v.pipe(
          v.partial(
            v.object({
              profilingEnabled: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' A <code>Boolean</code> that specifies whether the profiling agent collects profiling data or not. Set to <code>true</code> to enable profiling. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            ' Specifies whether profiling is enabled or disabled for a profiling group. It is used by <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> to enable or disable profiling for a profiling group. ',
          ),
        ),
      }),
    )
    .output(UpdateProfilingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProfilingGroupsProfilingGroupName: t.procedure
    .input(
      v.object({
        profilingGroupName: v.pipe(
          v.string(),
          v.regex(/^[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(DeleteProfilingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProfilingGroupsProfilingGroupNamePolicy: t.procedure
    .input(
      v.object({
        profilingGroupName: v.pipe(
          v.string(),
          v.regex(/^[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(GetPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProfilingGroupsProfilingGroupNameProfile: t.procedure
    .input(
      v.object({
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        maxDepth: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000))),
        period: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
        profilingGroupName: v.pipe(
          v.string(),
          v.regex(/^[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(GetProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTime: t.procedure
    .input(
      v.object({
        endTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/^[\w-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
        ),
        orderBy: v.optional(v.picklist(['TimestampDescending', 'TimestampAscending'])),
        period: v.picklist(['PT5M', 'PT1H', 'P1D']),
        profilingGroupName: v.pipe(
          v.string(),
          v.regex(/^[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        startTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .output(ListProfileTimesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProfilingGroups: t.procedure
    .input(
      v.partial(
        v.object({
          includeDescription: v.boolean(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          nextToken: v.pipe(
            v.string(),
            v.regex(/^[\w-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
        }),
      ),
    )
    .output(ListProfilingGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProfilingGroupsProfilingGroupNameAgentProfileContentType: t.procedure
    .input(
      v.object({
        profileToken: v.optional(
          v.pipe(v.string(), v.regex(/^[\w-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
        ),
        profilingGroupName: v.pipe(
          v.string(),
          v.regex(/^[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        agentProfile: v.pipe(v.string(), v.description(' The submitted profiling data. ')),
      }),
    )
    .output(PostAgentProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProfilingGroupsProfilingGroupNamePolicyActionGroup: t.procedure
    .input(
      v.object({
        actionGroup: v.literal('agentPermissions'),
        profilingGroupName: v.pipe(
          v.string(),
          v.regex(/^[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        principals: v.pipe(
          v.pipe(v.array(PrincipalSchema), v.minLength(1), v.maxLength(50)),
          v.description(
            ' A list ARNs for the roles and users you want to grant access to the profiling group. Wildcards are not are supported in the ARNs. ',
          ),
        ),
        revisionId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
            ),
            v.description(
              ' A universally unique identifier (UUID) for the revision of the policy you are adding to the profiling group. Do not specify this when you add permissions to a profiling group for the first time. If a policy already exists on the profiling group, you must specify the <code>revisionId</code>. ',
            ),
          ),
        ),
      }),
    )
    .output(PutPermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProfilingGroupsProfilingGroupNameNotificationConfigurationChannelId: t.procedure
    .input(
      v.object({
        channelId: v.pipe(
          v.string(),
          v.regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
        ),
        profilingGroupName: v.pipe(
          v.string(),
          v.regex(/^[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(RemoveNotificationChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProfilingGroupsProfilingGroupNamePolicyActionGroupRevisionId: t.procedure
    .input(
      v.object({
        actionGroup: v.literal('agentPermissions'),
        profilingGroupName: v.pipe(
          v.string(),
          v.regex(/^[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        revisionId: v.pipe(
          v.string(),
          v.regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
        ),
      }),
    )
    .output(RemovePermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
