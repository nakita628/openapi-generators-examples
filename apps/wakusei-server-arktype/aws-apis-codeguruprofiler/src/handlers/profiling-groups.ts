import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getProfilingGroupsProfilingGroupNameNotificationConfiguration = os
  .route({
    method: 'GET',
    path: '/profilingGroups/{profilingGroupName}/notificationConfiguration',
    description: 'Get the current configuration for anomaly notifications for a profiling group.',
    successDescription: 'Success',
  })
  .input(
    type({
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(GetNotificationConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProfilingGroupsProfilingGroupNameNotificationConfiguration = os
  .route({
    method: 'POST',
    path: '/profilingGroups/{profilingGroupName}/notificationConfiguration',
    description: 'Add up to 2 anomaly notifications channels for a profiling group.',
    successDescription: 'Success',
  })
  .input(
    type({
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      channels: type(type(ChannelSchema).array())
        .and(type('1 <= unknown[] <= 2'))
        .describe('One or 2 channels to report to when anomalies are detected.'),
    }),
  )
  .output(AddNotificationChannelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProfilingGroupsProfilingGroupNameFramesMetrics = os
  .route({
    method: 'POST',
    path: '/profilingGroups/{profilingGroupName}/frames/-/metrics',
    description:
      ' Returns the time series of values for a requested list of frame metrics from a time period.',
    successDescription: 'Success',
  })
  .input(
    type({
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'period?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'targetResolution?': type("'PT5M' | 'PT1H' | 'P1D'"),
      'frameMetrics?': type(FrameMetricSchema)
        .array()
        .describe(
          ' The details of the metrics that are used to request a time series of values. The metric includes the name of the frame, the aggregation type to calculate the metric value for the frame, and the thread states to use to get the count for the metric value of the frame.',
        ),
    }),
  )
  .output(BatchGetFrameMetricDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProfilingGroupsProfilingGroupNameConfigureAgent = os
  .route({
    method: 'POST',
    path: '/profilingGroups/{profilingGroupName}/configureAgent',
    description:
      ' Used by profiler agents to report their current state and to receive remote configuration updates. For example, <code>ConfigureAgent</code> can be used to tell an agent whether to profile or not and for how long to return profiling data. ',
    successDescription: 'Success',
  })
  .input(
    type({
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'fleetInstanceId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          " A universally unique identifier (UUID) for a profiling instance. For example, if the profiling instance is an Amazon EC2 instance, it is the instance ID. If it is an AWS Fargate container, it is the container's task ID. ",
        ),
      'metadata?': type({ '[string]': StringSchema }).describe(
        '<p> Metadata captured about the compute platform the agent is running on. It includes information about sampling and reporting. The valid fields are:</p> <ul> <li> <p> <code>COMPUTE_PLATFORM</code> - The compute platform on which the agent is running </p> </li> <li> <p> <code>AGENT_ID</code> - The ID for an agent instance. </p> </li> <li> <p> <code>AWS_REQUEST_ID</code> - The AWS request ID of a Lambda invocation. </p> </li> <li> <p> <code>EXECUTION_ENVIRONMENT</code> - The execution environment a Lambda function is running on. </p> </li> <li> <p> <code>LAMBDA_FUNCTION_ARN</code> - The Amazon Resource Name (ARN) that is used to invoke a Lambda function. </p> </li> <li> <p> <code>LAMBDA_MEMORY_LIMIT_IN_MB</code> - The memory allocated to a Lambda function. </p> </li> <li> <p> <code>LAMBDA_REMAINING_TIME_IN_MILLISECONDS</code> - The time in milliseconds before execution of a Lambda function times out. </p> </li> <li> <p> <code>LAMBDA_TIME_GAP_BETWEEN_INVOKES_IN_MILLISECONDS</code> - The time in milliseconds between two invocations of a Lambda function. </p> </li> <li> <p> <code>LAMBDA_PREVIOUS_EXECUTION_TIME_IN_MILLISECONDS</code> - The time in milliseconds for the previous Lambda invocation. </p> </li> </ul>',
      ),
    }),
  )
  .output(ConfigureAgentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProfilingGroupsProfilingGroupName = os
  .route({
    method: 'GET',
    path: '/profilingGroups/{profilingGroupName}',
    description:
      ' Returns a <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> object that contains information about the requested profiling group. ',
    successDescription: 'Success',
  })
  .input(
    type({
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(DescribeProfilingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProfilingGroupsProfilingGroupName = os
  .route({
    method: 'PUT',
    path: '/profilingGroups/{profilingGroupName}',
    description: 'Updates a profiling group.',
    successDescription: 'Success',
  })
  .input(
    type({
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      agentOrchestrationConfig: type({
        'profilingEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            ' A <code>Boolean</code> that specifies whether the profiling agent collects profiling data or not. Set to <code>true</code> to enable profiling. ',
          ),
        ),
      }).describe(
        ' Specifies whether profiling is enabled or disabled for a profiling group. It is used by <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> to enable or disable profiling for a profiling group. ',
      ),
    }),
  )
  .output(UpdateProfilingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProfilingGroupsProfilingGroupName = os
  .route({
    method: 'DELETE',
    path: '/profilingGroups/{profilingGroupName}',
    description: 'Deletes a profiling group.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(DeleteProfilingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProfilingGroupsProfilingGroupNamePolicy = os
  .route({
    method: 'GET',
    path: '/profilingGroups/{profilingGroupName}/policy',
    description: ' Returns the JSON-formatted resource-based policy on a profiling group. ',
    successDescription: 'Success',
  })
  .input(
    type({
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(GetPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProfilingGroupsProfilingGroupNameProfile = os
  .route({
    method: 'GET',
    path: '/profilingGroups/{profilingGroupName}/profile',
    description:
      "<p> Gets the aggregated profile of a profiling group for a specified time range. Amazon CodeGuru Profiler collects posted agent profiles for a profiling group into aggregated profiles. </p> <pre><code> &lt;note&gt; &lt;p&gt; Because aggregated profiles expire over time &lt;code&gt;GetProfile&lt;/code&gt; is not idempotent. &lt;/p&gt; &lt;/note&gt; &lt;p&gt; Specify the time range for the requested aggregated profile using 1 or 2 of the following parameters: &lt;code&gt;startTime&lt;/code&gt;, &lt;code&gt;endTime&lt;/code&gt;, &lt;code&gt;period&lt;/code&gt;. The maximum time range allowed is 7 days. If you specify all 3 parameters, an exception is thrown. If you specify only &lt;code&gt;period&lt;/code&gt;, the latest aggregated profile is returned. &lt;/p&gt; &lt;p&gt; Aggregated profiles are available with aggregation periods of 5 minutes, 1 hour, and 1 day, aligned to UTC. The aggregation period of an aggregated profile determines how long it is retained. For more information, see &lt;a href=&quot;https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_AggregatedProfileTime.html&quot;&gt; &lt;code&gt;AggregatedProfileTime&lt;/code&gt; &lt;/a&gt;. The aggregated profile's aggregation period determines how long it is retained by CodeGuru Profiler. &lt;/p&gt; &lt;ul&gt; &lt;li&gt; &lt;p&gt; If the aggregation period is 5 minutes, the aggregated profile is retained for 15 days. &lt;/p&gt; &lt;/li&gt; &lt;li&gt; &lt;p&gt; If the aggregation period is 1 hour, the aggregated profile is retained for 60 days. &lt;/p&gt; &lt;/li&gt; &lt;li&gt; &lt;p&gt; If the aggregation period is 1 day, the aggregated profile is retained for 3 years. &lt;/p&gt; &lt;/li&gt; &lt;/ul&gt; &lt;p&gt;There are two use cases for calling &lt;code&gt;GetProfile&lt;/code&gt;.&lt;/p&gt; &lt;ol&gt; &lt;li&gt; &lt;p&gt; If you want to return an aggregated profile that already exists, use &lt;a href=&quot;https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ListProfileTimes.html&quot;&gt; &lt;code&gt;ListProfileTimes&lt;/code&gt; &lt;/a&gt; to view the time ranges of existing aggregated profiles. Use them in a &lt;code&gt;GetProfile&lt;/code&gt; request to return a specific, existing aggregated profile. &lt;/p&gt; &lt;/li&gt; &lt;li&gt; &lt;p&gt; If you want to return an aggregated profile for a time range that doesn't align with an existing aggregated profile, then CodeGuru Profiler makes a best effort to combine existing aggregated profiles from the requested time range and return them as one aggregated profile. &lt;/p&gt; &lt;p&gt; If aggregated profiles do not exist for the full time range requested, then aggregated profiles for a smaller time range are returned. For example, if the requested time range is from 00:00 to 00:20, and the existing aggregated profiles are from 00:15 and 00:25, then the aggregated profiles from 00:15 to 00:20 are returned. &lt;/p&gt; &lt;/li&gt; &lt;/ol&gt; </code></pre>",
    successDescription: 'Success',
  })
  .input(
    type({
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'maxDepth?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'period?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(GetProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTime = os
  .route({
    method: 'GET',
    path: '/profilingGroups/{profilingGroupName}/profileTimes#endTime&period&startTime',
    description:
      'Lists the start times of the available aggregated profiles of a profiling group for an aggregation period within the specified time range.',
    successDescription: 'Success',
  })
  .input(
    type({
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      endTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'nextToken?': type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'orderBy?': type("'TimestampDescending' | 'TimestampAscending'"),
      period: type("'PT5M' | 'PT1H' | 'P1D'"),
      startTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(ListProfileTimesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProfilingGroups = os
  .route({
    method: 'GET',
    path: '/profilingGroups',
    description:
      ' Returns a list of profiling groups. The profiling groups are returned as <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> objects. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'includeDescription?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'nextToken?': type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    }),
  )
  .output(ListProfilingGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProfilingGroupsProfilingGroupNameAgentProfileContentType = os
  .route({
    method: 'POST',
    path: '/profilingGroups/{profilingGroupName}/agentProfile#Content-Type',
    description:
      ' Submits profiling data to an aggregated profile of a profiling group. To get an aggregated profile that is created with this profiling data, use <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_GetProfile.html"> <code>GetProfile</code> </a>. ',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'profileToken?': type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      agentProfile: type('string').describe(' The submitted profiling data. '),
    }),
  )
  .output(PostAgentProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProfilingGroupsProfilingGroupNamePolicyActionGroup = os
  .route({
    method: 'PUT',
    path: '/profilingGroups/{profilingGroupName}/policy/{actionGroup}',
    description:
      "<p> Adds permissions to a profiling group's resource-based policy that are provided using an action group. If a profiling group doesn't have a resource-based policy, one is created for it using the permissions in the action group and the roles and users in the <code>principals</code> parameter. </p> <pre><code> &lt;p&gt; The one supported action group that can be added is &lt;code&gt;agentPermission&lt;/code&gt; which grants &lt;code&gt;ConfigureAgent&lt;/code&gt; and &lt;code&gt;PostAgent&lt;/code&gt; permissions. For more information, see &lt;a href=&quot;https://docs.aws.amazon.com/codeguru/latest/profiler-ug/resource-based-policies.html&quot;&gt;Resource-based policies in CodeGuru Profiler&lt;/a&gt; in the &lt;i&gt;Amazon CodeGuru Profiler User Guide&lt;/i&gt;, &lt;a href=&quot;https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html&quot;&gt; &lt;code&gt;ConfigureAgent&lt;/code&gt; &lt;/a&gt;, and &lt;a href=&quot;https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_PostAgentProfile.html&quot;&gt; &lt;code&gt;PostAgentProfile&lt;/code&gt; &lt;/a&gt;. &lt;/p&gt; &lt;p&gt; The first time you call &lt;code&gt;PutPermission&lt;/code&gt; on a profiling group, do not specify a &lt;code&gt;revisionId&lt;/code&gt; because it doesn't have a resource-based policy. Subsequent calls must provide a &lt;code&gt;revisionId&lt;/code&gt; to specify which revision of the resource-based policy to add the permissions to. &lt;/p&gt; &lt;p&gt; The response contains the profiling group's JSON-formatted resource policy. &lt;/p&gt; </code></pre>",
    successDescription: 'Success',
  })
  .input(
    type({
      actionGroup: type("'agentPermissions'"),
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      principals: type(type(PrincipalSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe(
          ' A list ARNs for the roles and users you want to grant access to the profiling group. Wildcards are not are supported in the ARNs. ',
        ),
      'revisionId?': type('string')
        .and(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)
        .describe(
          ' A universally unique identifier (UUID) for the revision of the policy you are adding to the profiling group. Do not specify this when you add permissions to a profiling group for the first time. If a policy already exists on the profiling group, you must specify the <code>revisionId</code>. ',
        ),
    }),
  )
  .output(PutPermissionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProfilingGroupsProfilingGroupNameNotificationConfigurationChannelId = os
  .route({
    method: 'DELETE',
    path: '/profilingGroups/{profilingGroupName}/notificationConfiguration/{channelId}',
    description: 'Remove one anomaly notifications channel for a profiling group.',
    successDescription: 'Success',
  })
  .input(
    type({
      channelId: type('string').and(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(RemoveNotificationChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProfilingGroupsProfilingGroupNamePolicyActionGroupRevisionId = os
  .route({
    method: 'DELETE',
    path: '/profilingGroups/{profilingGroupName}/policy/{actionGroup}#revisionId',
    description:
      ' Removes permissions from a profiling group\'s resource-based policy that are provided using an action group. The one supported action group that can be removed is <code>agentPermission</code> which grants <code>ConfigureAgent</code> and <code>PostAgent</code> permissions. For more information, see <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-ug/resource-based-policies.html">Resource-based policies in CodeGuru Profiler</a> in the <i>Amazon CodeGuru Profiler User Guide</i>, <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a>, and <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_PostAgentProfile.html"> <code>PostAgentProfile</code> </a>. ',
    successDescription: 'Success',
  })
  .input(
    type({
      actionGroup: type("'agentPermissions'"),
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      revisionId: type('string').and(
        /[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
      ),
    }),
  )
  .output(RemovePermissionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
