import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddNotificationChannelsResponseSchema,
  BatchGetFrameMetricDataResponseSchema,
  BooleanSchema,
  ChannelSchema,
  ConfigureAgentResponseSchema,
  CreateProfilingGroupResponseSchema,
  DeleteProfilingGroupResponseSchema,
  DescribeProfilingGroupResponseSchema,
  FrameMetricSchema,
  GetFindingsReportAccountSummaryResponseSchema,
  GetNotificationConfigurationResponseSchema,
  GetPolicyResponseSchema,
  GetProfileResponseSchema,
  GetRecommendationsResponseSchema,
  ListFindingsReportsResponseSchema,
  ListProfileTimesResponseSchema,
  ListProfilingGroupsResponseSchema,
  ListTagsForResourceResponseSchema,
  PostAgentProfileResponseSchema,
  PrincipalSchema,
  PutPermissionResponseSchema,
  RemoveNotificationChannelResponseSchema,
  RemovePermissionResponseSchema,
  StringSchema,
  SubmitFeedbackResponseSchema,
  TagResourceResponseSchema,
  UntagResourceResponseSchema,
  UpdateProfilingGroupResponseSchema,
} from './components'

export const contract = {
  getProfilingGroupsProfilingGroupNameNotificationConfiguration: oc
    .route({
      method: 'GET',
      path: '/profilingGroups/{profilingGroupName}/notificationConfiguration',
      description: 'Get the current configuration for anomaly notifications for a profiling group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(GetNotificationConfigurationResponseSchema),
  postProfilingGroupsProfilingGroupNameNotificationConfiguration: oc
    .route({
      method: 'POST',
      path: '/profilingGroups/{profilingGroupName}/notificationConfiguration',
      description: 'Add up to 2 anomaly notifications channels for a profiling group.',
      successDescription: 'Success',
    })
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
    .output(AddNotificationChannelsResponseSchema),
  postProfilingGroupsProfilingGroupNameFramesMetrics: oc
    .route({
      method: 'POST',
      path: '/profilingGroups/{profilingGroupName}/frames/-/metrics',
      description:
        ' Returns the time series of values for a requested list of frame metrics from a time period.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
        period: z.string().min(1).max(64).exactOptional(),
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
    .output(BatchGetFrameMetricDataResponseSchema),
  postProfilingGroupsProfilingGroupNameConfigureAgent: oc
    .route({
      method: 'POST',
      path: '/profilingGroups/{profilingGroupName}/configureAgent',
      description:
        ' Used by profiler agents to report their current state and to receive remote configuration updates. For example, <code>ConfigureAgent</code> can be used to tell an agent whether to profile or not and for how long to return profiling data. ',
      successDescription: 'Success',
    })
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
    .output(ConfigureAgentResponseSchema),
  postProfilingGroupsClientToken: oc
    .route({
      method: 'POST',
      path: '/profilingGroups#clientToken',
      description: 'Creates a profiling group.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        clientToken: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(64),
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
          })
          .exactOptional(),
        computePlatform: z
          .enum(['Default', 'AWSLambda'])
          .meta({
            description:
              ' The compute platform of the profiling group. Use <code>AWSLambda</code> if your application runs on AWS Lambda. Use <code>Default</code> if your application runs on a compute platform that is not AWS Lambda, such an Amazon EC2 instance, an on-premises server, or a different platform. If not specified, <code>Default</code> is used. ',
          })
          .exactOptional(),
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the profiling group to create.' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: ' A list of tags to add to the created profiling group. ' })
          .exactOptional(),
      }),
    )
    .output(CreateProfilingGroupResponseSchema),
  getProfilingGroupsProfilingGroupName: oc
    .route({
      method: 'GET',
      path: '/profilingGroups/{profilingGroupName}',
      description:
        ' Returns a <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> object that contains information about the requested profiling group. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(DescribeProfilingGroupResponseSchema),
  putProfilingGroupsProfilingGroupName: oc
    .route({
      method: 'PUT',
      path: '/profilingGroups/{profilingGroupName}',
      description: 'Updates a profiling group.',
      successDescription: 'Success',
    })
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
    .output(UpdateProfilingGroupResponseSchema),
  deleteProfilingGroupsProfilingGroupName: oc
    .route({
      method: 'DELETE',
      path: '/profilingGroups/{profilingGroupName}',
      description: 'Deletes a profiling group.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(DeleteProfilingGroupResponseSchema),
  getInternalFindingsReports: oc
    .route({
      method: 'GET',
      path: '/internal/findingsReports',
      description:
        ' Returns a list of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_FindingsReportSummary.html"> <code>FindingsReportSummary</code> </a> objects that contain analysis results for all profiling groups in your AWS account. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        dailyReportsOnly: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    )
    .output(GetFindingsReportAccountSummaryResponseSchema),
  getProfilingGroupsProfilingGroupNamePolicy: oc
    .route({
      method: 'GET',
      path: '/profilingGroups/{profilingGroupName}/policy',
      description: ' Returns the JSON-formatted resource-based policy on a profiling group. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(GetPolicyResponseSchema),
  getProfilingGroupsProfilingGroupNameProfile: oc
    .route({
      method: 'GET',
      path: '/profilingGroups/{profilingGroupName}/profile',
      description:
        "<p> Gets the aggregated profile of a profiling group for a specified time range. Amazon CodeGuru Profiler collects posted agent profiles for a profiling group into aggregated profiles. </p> <pre><code> &lt;note&gt; &lt;p&gt; Because aggregated profiles expire over time &lt;code&gt;GetProfile&lt;/code&gt; is not idempotent. &lt;/p&gt; &lt;/note&gt; &lt;p&gt; Specify the time range for the requested aggregated profile using 1 or 2 of the following parameters: &lt;code&gt;startTime&lt;/code&gt;, &lt;code&gt;endTime&lt;/code&gt;, &lt;code&gt;period&lt;/code&gt;. The maximum time range allowed is 7 days. If you specify all 3 parameters, an exception is thrown. If you specify only &lt;code&gt;period&lt;/code&gt;, the latest aggregated profile is returned. &lt;/p&gt; &lt;p&gt; Aggregated profiles are available with aggregation periods of 5 minutes, 1 hour, and 1 day, aligned to UTC. The aggregation period of an aggregated profile determines how long it is retained. For more information, see &lt;a href=&quot;https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_AggregatedProfileTime.html&quot;&gt; &lt;code&gt;AggregatedProfileTime&lt;/code&gt; &lt;/a&gt;. The aggregated profile's aggregation period determines how long it is retained by CodeGuru Profiler. &lt;/p&gt; &lt;ul&gt; &lt;li&gt; &lt;p&gt; If the aggregation period is 5 minutes, the aggregated profile is retained for 15 days. &lt;/p&gt; &lt;/li&gt; &lt;li&gt; &lt;p&gt; If the aggregation period is 1 hour, the aggregated profile is retained for 60 days. &lt;/p&gt; &lt;/li&gt; &lt;li&gt; &lt;p&gt; If the aggregation period is 1 day, the aggregated profile is retained for 3 years. &lt;/p&gt; &lt;/li&gt; &lt;/ul&gt; &lt;p&gt;There are two use cases for calling &lt;code&gt;GetProfile&lt;/code&gt;.&lt;/p&gt; &lt;ol&gt; &lt;li&gt; &lt;p&gt; If you want to return an aggregated profile that already exists, use &lt;a href=&quot;https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ListProfileTimes.html&quot;&gt; &lt;code&gt;ListProfileTimes&lt;/code&gt; &lt;/a&gt; to view the time ranges of existing aggregated profiles. Use them in a &lt;code&gt;GetProfile&lt;/code&gt; request to return a specific, existing aggregated profile. &lt;/p&gt; &lt;/li&gt; &lt;li&gt; &lt;p&gt; If you want to return an aggregated profile for a time range that doesn't align with an existing aggregated profile, then CodeGuru Profiler makes a best effort to combine existing aggregated profiles from the requested time range and return them as one aggregated profile. &lt;/p&gt; &lt;p&gt; If aggregated profiles do not exist for the full time range requested, then aggregated profiles for a smaller time range are returned. For example, if the requested time range is from 00:00 to 00:20, and the existing aggregated profiles are from 00:15 and 00:25, then the aggregated profiles from 00:15 to 00:20 are returned. &lt;/p&gt; &lt;/li&gt; &lt;/ol&gt; </code></pre>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
        maxDepth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .exactOptional(),
        period: z.string().min(1).max(64).exactOptional(),
        startTime: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(GetProfileResponseSchema),
  getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTime: oc
    .route({
      method: 'GET',
      path: '/internal/profilingGroups/{profilingGroupName}/recommendations#endTime&startTime',
      description:
        ' Returns a list of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_Recommendation.html"> <code>Recommendation</code> </a> objects that contain recommendations for a profiling group for a given time period. A list of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_Anomaly.html"> <code>Anomaly</code> </a> objects that contains details about anomalies detected in the profiling group for the same time period is also returned. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
        endTime: z.iso.datetime({ offset: true }),
        locale: z
          .string()
          .meta({
            description:
              'BCP47 language code. Supported locales: de-DE, en-GB, en-US, es-ES, fr-FR, it-IT, ja-JP, ko-KR, pt-BR, zh-CN, zh-TW',
          })
          .exactOptional(),
        startTime: z.iso.datetime({ offset: true }),
      }),
    )
    .output(GetRecommendationsResponseSchema),
  getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTime: oc
    .route({
      method: 'GET',
      path: '/internal/profilingGroups/{profilingGroupName}/findingsReports#endTime&startTime',
      description: 'List the available reports for a given profiling group and time range.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
        dailyReportsOnly: z.stringbool().exactOptional(),
        endTime: z.iso.datetime({ offset: true }),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(64)
          .exactOptional(),
        startTime: z.iso.datetime({ offset: true }),
      }),
    )
    .output(ListFindingsReportsResponseSchema),
  getProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTime: oc
    .route({
      method: 'GET',
      path: '/profilingGroups/{profilingGroupName}/profileTimes#endTime&period&startTime',
      description:
        'Lists the start times of the available aggregated profiles of a profiling group for an aggregation period within the specified time range.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
        endTime: z.iso.datetime({ offset: true }),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(64)
          .exactOptional(),
        orderBy: z.enum(['TimestampDescending', 'TimestampAscending']).exactOptional(),
        period: z.enum(['PT5M', 'PT1H', 'P1D']),
        startTime: z.iso.datetime({ offset: true }),
      }),
    )
    .output(ListProfileTimesResponseSchema),
  getProfilingGroups: oc
    .route({
      method: 'GET',
      path: '/profilingGroups',
      description:
        ' Returns a list of profiling groups. The profiling groups are returned as <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> objects. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        includeDescription: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    )
    .output(ListProfilingGroupsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: ' Returns a list of the tags that are assigned to a specified resource. ',
      successDescription: 'Success',
    })
    .input(z.object({ resourceArn: z.string() }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: ' Use to assign one or more tags to a resource. ',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: ' The list of tags that are added to the specified resource. ' }),
      }),
    )
    .output(TagResourceResponseSchema),
  postProfilingGroupsProfilingGroupNameAgentProfileContentType: oc
    .route({
      method: 'POST',
      path: '/profilingGroups/{profilingGroupName}/agentProfile#Content-Type',
      description:
        ' Submits profiling data to an aggregated profile of a profiling group. To get an aggregated profile that is created with this profiling data, use <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_GetProfile.html"> <code>GetProfile</code> </a>. ',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
        profileToken: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(64)
          .exactOptional(),
        agentProfile: z.string().meta({ description: ' The submitted profiling data. ' }),
      }),
    )
    .output(PostAgentProfileResponseSchema),
  putProfilingGroupsProfilingGroupNamePolicyActionGroup: oc
    .route({
      method: 'PUT',
      path: '/profilingGroups/{profilingGroupName}/policy/{actionGroup}',
      description:
        "<p> Adds permissions to a profiling group's resource-based policy that are provided using an action group. If a profiling group doesn't have a resource-based policy, one is created for it using the permissions in the action group and the roles and users in the <code>principals</code> parameter. </p> <pre><code> &lt;p&gt; The one supported action group that can be added is &lt;code&gt;agentPermission&lt;/code&gt; which grants &lt;code&gt;ConfigureAgent&lt;/code&gt; and &lt;code&gt;PostAgent&lt;/code&gt; permissions. For more information, see &lt;a href=&quot;https://docs.aws.amazon.com/codeguru/latest/profiler-ug/resource-based-policies.html&quot;&gt;Resource-based policies in CodeGuru Profiler&lt;/a&gt; in the &lt;i&gt;Amazon CodeGuru Profiler User Guide&lt;/i&gt;, &lt;a href=&quot;https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html&quot;&gt; &lt;code&gt;ConfigureAgent&lt;/code&gt; &lt;/a&gt;, and &lt;a href=&quot;https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_PostAgentProfile.html&quot;&gt; &lt;code&gt;PostAgentProfile&lt;/code&gt; &lt;/a&gt;. &lt;/p&gt; &lt;p&gt; The first time you call &lt;code&gt;PutPermission&lt;/code&gt; on a profiling group, do not specify a &lt;code&gt;revisionId&lt;/code&gt; because it doesn't have a resource-based policy. Subsequent calls must provide a &lt;code&gt;revisionId&lt;/code&gt; to specify which revision of the resource-based policy to add the permissions to. &lt;/p&gt; &lt;p&gt; The response contains the profiling group's JSON-formatted resource policy. &lt;/p&gt; </code></pre>",
      successDescription: 'Success',
    })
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
    .output(PutPermissionResponseSchema),
  deleteProfilingGroupsProfilingGroupNameNotificationConfigurationChannelId: oc
    .route({
      method: 'DELETE',
      path: '/profilingGroups/{profilingGroupName}/notificationConfiguration/{channelId}',
      description: 'Remove one anomaly notifications channel for a profiling group.',
      successDescription: 'Success',
    })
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
    .output(RemoveNotificationChannelResponseSchema),
  deleteProfilingGroupsProfilingGroupNamePolicyActionGroupRevisionId: oc
    .route({
      method: 'DELETE',
      path: '/profilingGroups/{profilingGroupName}/policy/{actionGroup}#revisionId',
      description:
        ' Removes permissions from a profiling group\'s resource-based policy that are provided using an action group. The one supported action group that can be removed is <code>agentPermission</code> which grants <code>ConfigureAgent</code> and <code>PostAgent</code> permissions. For more information, see <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-ug/resource-based-policies.html">Resource-based policies in CodeGuru Profiler</a> in the <i>Amazon CodeGuru Profiler User Guide</i>, <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a>, and <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_PostAgentProfile.html"> <code>PostAgentProfile</code> </a>. ',
      successDescription: 'Success',
    })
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
    .output(RemovePermissionResponseSchema),
  postInternalProfilingGroupsProfilingGroupNameAnomaliesAnomalyInstanceIdFeedback: oc
    .route({
      method: 'POST',
      path: '/internal/profilingGroups/{profilingGroupName}/anomalies/{anomalyInstanceId}/feedback',
      description:
        'Sends feedback to CodeGuru Profiler about whether the anomaly detected by the analysis is useful or not.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        anomalyInstanceId: z
          .string()
          .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
        comment: z
          .string()
          .meta({ description: 'Optional feedback about this anomaly.' })
          .exactOptional(),
        type: z
          .enum(['Positive', 'Negative'])
          .meta({
            description:
              ' The feedback tpye. Thee are two valid values, <code>Positive</code> and <code>Negative</code>. ',
          }),
      }),
    )
    .output(SubmitFeedbackResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: ' Use to remove one or more tags from a resource. ',
      successStatus: 204,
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
