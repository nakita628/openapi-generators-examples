import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AttributeMapSchema,
  BatchGetTracesResultSchema,
  CreateGroupResultSchema,
  CreateSamplingRuleResultSchema,
  DeleteGroupResultSchema,
  DeleteResourcePolicyResultSchema,
  DeleteSamplingRuleResultSchema,
  FixedRateSchema,
  GetEncryptionConfigResultSchema,
  GetGroupResultSchema,
  GetGroupsResultSchema,
  GetInsightEventsResultSchema,
  GetInsightImpactGraphResultSchema,
  GetInsightResultSchema,
  GetInsightSummariesResultSchema,
  GetSamplingRulesResultSchema,
  GetSamplingStatisticSummariesResultSchema,
  GetSamplingTargetsResultSchema,
  GetServiceGraphResultSchema,
  GetTimeSeriesServiceStatisticsResultSchema,
  GetTraceGraphResultSchema,
  GetTraceSummariesResultSchema,
  HTTPMethodSchema,
  HostSchema,
  InsightStateSchema,
  ListResourcePoliciesResultSchema,
  ListTagsForResourceResponseSchema,
  NullableBooleanSchema,
  NullableDoubleSchema,
  NullableIntegerSchema,
  PrioritySchema,
  PutEncryptionConfigResultSchema,
  PutResourcePolicyResultSchema,
  PutTelemetryRecordsResultSchema,
  PutTraceSegmentsResultSchema,
  ReservoirSizeSchema,
  ResourceARNSchema,
  RuleNameSchema,
  SamplingStatisticsDocumentSchema,
  SamplingStrategyNameSchema,
  ServiceNameSchema,
  ServiceTypeSchema,
  StringSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  TelemetryRecordSchema,
  TraceIdSchema,
  TraceSegmentDocumentSchema,
  URLPathSchema,
  UntagResourceResponseSchema,
  UpdateGroupResultSchema,
  UpdateSamplingRuleResultSchema,
  VersionSchema,
} from './components'

export const contract = {
  postTraces: oc
    .route({
      method: 'POST',
      path: '/Traces',
      description:
        'Retrieves a list of traces specified by ID. Each trace is a collection of segment documents that originates from a single request. Use <code>GetTraceSummaries</code> to get a list of trace IDs.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        TraceIds: v.pipe(
          v.array(TraceIdSchema),
          v.description('Specify the trace IDs of requests for which to retrieve segments.'),
        ),
      }),
    )
    .output(BatchGetTracesResultSchema),
  postCreateGroup: oc
    .route({
      method: 'POST',
      path: '/CreateGroup',
      description: 'Creates a group resource with a name and a filter expression. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        GroupName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description(
            'The case-sensitive name of the new group. Default is a reserved name and names must be unique.',
          ),
        ),
        FilterExpression: v.optional(
          v.pipe(
            v.string(),
            v.description('The filter expression defining criteria by which to group traces.'),
          ),
        ),
        InsightsConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                InsightsEnabled: v.intersect([
                  NullableBooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Set the InsightsEnabled value to true to enable insights or false to disable insights.',
                    ),
                  ),
                ]),
                NotificationsEnabled: v.intersect([
                  NullableBooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Set the NotificationsEnabled value to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The structure containing configurations related to insights.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray group. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use.</p> </li> </ul>',
            ),
          ),
        ),
      }),
    )
    .output(CreateGroupResultSchema),
  postCreateSamplingRule: oc
    .route({
      method: 'POST',
      path: '/CreateSamplingRule',
      description:
        'Creates a rule to control sampling behavior for instrumented applications. Services retrieve rules with <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingRules.html">GetSamplingRules</a>, and evaluate each rule in ascending order of <i>priority</i> for each request. If a rule matches, the service records a trace, borrowing it from the reservoir size. After 10 seconds, the service reports back to X-Ray with <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingTargets.html">GetSamplingTargets</a> to get updated versions of each in-use rule. The updated rule contains a trace quota that the service can use instead of borrowing from the reservoir.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        SamplingRule: v.pipe(
          v.partial(
            v.object({
              RuleName: v.intersect([
                RuleNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
                  ),
                ),
              ]),
              RuleARN: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
                  ),
                ),
              ]),
              ResourceARN: v.intersect([
                ResourceARNSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Matches the ARN of the Amazon Web Services resource on which the service runs.',
                  ),
                ),
              ]),
              Priority: v.intersect([
                PrioritySchema,
                v.pipe(v.any(), v.description('The priority of the sampling rule.')),
              ]),
              FixedRate: v.intersect([
                FixedRateSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The percentage of matching requests to instrument, after the reservoir is exhausted.',
                  ),
                ),
              ]),
              ReservoirSize: v.intersect([
                ReservoirSizeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.',
                  ),
                ),
              ]),
              ServiceName: v.intersect([
                ServiceNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Matches the <code>name</code> that the service uses to identify itself in segments.',
                  ),
                ),
              ]),
              ServiceType: v.intersect([
                ServiceTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Matches the <code>origin</code> that the service uses to identify its type in segments.',
                  ),
                ),
              ]),
              Host: v.intersect([
                HostSchema,
                v.pipe(v.any(), v.description('Matches the hostname from a request URL.')),
              ]),
              HTTPMethod: v.intersect([
                HTTPMethodSchema,
                v.pipe(v.any(), v.description('Matches the HTTP method of a request.')),
              ]),
              URLPath: v.intersect([
                URLPathSchema,
                v.pipe(v.any(), v.description('Matches the path from a request URL.')),
              ]),
              Version: v.intersect([
                VersionSchema,
                v.pipe(
                  v.any(),
                  v.description('The version of the sampling rule format (<code>1</code>).'),
                ),
              ]),
              Attributes: v.intersect([
                AttributeMapSchema,
                v.pipe(v.any(), v.description('Matches attributes derived from the request.')),
              ]),
            }),
          ),
          v.description(
            "A sampling rule that services use to decide whether to instrument a request. Rule fields can match properties of the service, or properties of a request. The service can ignore rules that don't match its properties.",
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use.</p> </li> </ul>',
            ),
          ),
        ),
      }),
    )
    .output(CreateSamplingRuleResultSchema),
  postDeleteGroup: oc
    .route({
      method: 'POST',
      path: '/DeleteGroup',
      description: 'Deletes a group resource.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          GroupName: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
            v.description('The case-sensitive name of the group.'),
          ),
          GroupARN: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400)),
            v.description('The ARN of the group that was generated on creation.'),
          ),
        }),
      ),
    )
    .output(DeleteGroupResultSchema),
  postDeleteResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/DeleteResourcePolicy',
      description: 'Deletes a resource policy from the target Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        PolicyName: v.pipe(
          v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The name of the resource policy to delete.'),
        ),
        PolicyRevisionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies a specific policy revision to delete. Provide a <code>PolicyRevisionId</code> to ensure an atomic delete operation. If the provided revision id does not match the latest policy revision id, an <code>InvalidPolicyRevisionIdException</code> exception is returned. ',
            ),
          ),
        ),
      }),
    )
    .output(DeleteResourcePolicyResultSchema),
  postDeleteSamplingRule: oc
    .route({
      method: 'POST',
      path: '/DeleteSamplingRule',
      description: 'Deletes a sampling rule.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          RuleName: v.pipe(
            v.string(),
            v.description(
              'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
            ),
          ),
          RuleARN: v.pipe(
            v.string(),
            v.description(
              'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
            ),
          ),
        }),
      ),
    )
    .output(DeleteSamplingRuleResultSchema),
  postEncryptionConfig: oc
    .route({
      method: 'POST',
      path: '/EncryptionConfig',
      description: 'Retrieves the current encryption configuration for X-Ray data.',
      successDescription: 'Success',
    })
    .output(GetEncryptionConfigResultSchema),
  postGetGroup: oc
    .route({
      method: 'POST',
      path: '/GetGroup',
      description: 'Retrieves group resource details.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          GroupName: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
            v.description('The case-sensitive name of the group.'),
          ),
          GroupARN: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400)),
            v.description('The ARN of the group that was generated on creation.'),
          ),
        }),
      ),
    )
    .output(GetGroupResultSchema),
  postGroups: oc
    .route({
      method: 'POST',
      path: '/Groups',
      description: 'Retrieves all active group details.',
      successDescription: 'Success',
    })
    .input(v.object({ NextToken: v.optional(v.string()) }))
    .output(GetGroupsResultSchema),
  postInsight: oc
    .route({
      method: 'POST',
      path: '/Insight',
      description:
        'Retrieves the summary information of an insight. This includes impact to clients and root cause services, the top anomalous services, the category, the state of the insight, and the start and end time of the insight.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        InsightId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
            ),
          ),
          v.description(
            "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
          ),
        ),
      }),
    )
    .output(GetInsightResultSchema),
  postInsightEvents: oc
    .route({
      method: 'POST',
      path: '/InsightEvents',
      description:
        "X-Ray reevaluates insights periodically until they're resolved, and records each intermediate state as an event. You can review an insight's events in the Impact Timeline on the Inspect page in the X-Ray console.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        InsightId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
            ),
          ),
          v.description(
            "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
          ),
        ),
      }),
    )
    .output(GetInsightEventsResultSchema),
  postInsightImpactGraph: oc
    .route({
      method: 'POST',
      path: '/InsightImpactGraph',
      description:
        'Retrieves a service graph structure filtered by the specified insight. The service graph is limited to only structural information. For a complete service graph, use this API with the GetServiceGraph API.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        InsightId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
            ),
          ),
          v.description(
            "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
          ),
        ),
        StartTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "The estimated start time of the insight, in Unix time seconds. The StartTime is inclusive of the value provided and can't be more than 30 days old.",
          ),
        ),
        EndTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "The estimated end time of the insight, in Unix time seconds. The EndTime is exclusive of the value provided. The time range between the start time and end time can't be more than six hours. ",
          ),
        ),
        NextToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
            v.description(
              'Specify the pagination token returned by a previous request to retrieve the next page of results. ',
            ),
          ),
        ),
      }),
    )
    .output(GetInsightImpactGraphResultSchema),
  postInsightSummaries: oc
    .route({
      method: 'POST',
      path: '/InsightSummaries',
      description:
        'Retrieves the summaries of all insights in the specified group matching the provided filter values.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        States: v.optional(
          v.pipe(
            v.pipe(v.array(InsightStateSchema), v.minLength(0), v.maxLength(1)),
            v.description('The list of insight states. '),
          ),
        ),
        GroupARN: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400)),
            v.description(
              "The Amazon Resource Name (ARN) of the group. Required if the GroupName isn't provided.",
            ),
          ),
        ),
        GroupName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
            v.description("The name of the group. Required if the GroupARN isn't provided."),
          ),
        ),
        StartTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "The beginning of the time frame in which the insights started. The start time can't be more than 30 days old.",
          ),
        ),
        EndTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "The end of the time frame in which the insights ended. The end time can't be more than 30 days old.",
          ),
        ),
      }),
    )
    .output(GetInsightSummariesResultSchema),
  postGetSamplingRules: oc
    .route({
      method: 'POST',
      path: '/GetSamplingRules',
      description: 'Retrieves all sampling rules.',
      successDescription: 'Success',
    })
    .input(v.object({ NextToken: v.optional(v.string()) }))
    .output(GetSamplingRulesResultSchema),
  postSamplingStatisticSummaries: oc
    .route({
      method: 'POST',
      path: '/SamplingStatisticSummaries',
      description: 'Retrieves information about recent sampling results for all sampling rules.',
      successDescription: 'Success',
    })
    .input(v.object({ NextToken: v.optional(v.string()) }))
    .output(GetSamplingStatisticSummariesResultSchema),
  postSamplingTargets: oc
    .route({
      method: 'POST',
      path: '/SamplingTargets',
      description:
        'Requests a sampling quota for rules that the service is using to sample requests. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        SamplingStatisticsDocuments: v.pipe(
          v.pipe(v.array(SamplingStatisticsDocumentSchema), v.maxLength(25)),
          v.description('Information about rules that the service is using to sample requests.'),
        ),
      }),
    )
    .output(GetSamplingTargetsResultSchema),
  postServiceGraph: oc
    .route({
      method: 'POST',
      path: '/ServiceGraph',
      description:
        'Retrieves a document that describes services that process incoming requests, and downstream services that they call as a result. Root services process incoming requests and make calls to downstream services. Root services are applications that use the <a href="https://docs.aws.amazon.com/xray/index.html">Amazon Web Services X-Ray SDK</a>. Downstream services can be other applications, Amazon Web Services resources, HTTP web APIs, or SQL databases.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        StartTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The start of the time frame for which to generate a graph.'),
        ),
        EndTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The end of the timeframe for which to generate a graph.'),
        ),
        GroupName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
            v.description('The name of a group based on which you want to generate a graph.'),
          ),
        ),
        GroupARN: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400)),
            v.description(
              'The Amazon Resource Name (ARN) of a group based on which you want to generate a graph.',
            ),
          ),
        ),
      }),
    )
    .output(GetServiceGraphResultSchema),
  postTimeSeriesServiceStatistics: oc
    .route({
      method: 'POST',
      path: '/TimeSeriesServiceStatistics',
      description: 'Get an aggregation of service statistics defined by a specific time range.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        StartTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The start of the time frame for which to aggregate statistics.'),
        ),
        EndTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The end of the time frame for which to aggregate statistics.'),
        ),
        GroupName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
            v.description(
              'The case-sensitive name of the group for which to pull statistics from.',
            ),
          ),
        ),
        GroupARN: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400)),
            v.description(
              'The Amazon Resource Name (ARN) of the group for which to pull statistics from.',
            ),
          ),
        ),
        EntitySelectorExpression: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
            v.description(
              'A filter expression defining entities that will be aggregated for statistics. Supports ID, service, and edge functions. If no selector expression is specified, edge statistics are returned. ',
            ),
          ),
        ),
        Period: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Aggregation period in seconds.')),
        ),
        ForecastStatistics: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The forecasted high and low fault count values. Forecast enabled requests require the EntitySelectorExpression ID be provided.',
            ),
          ),
        ),
      }),
    )
    .output(GetTimeSeriesServiceStatisticsResultSchema),
  postTraceGraph: oc
    .route({
      method: 'POST',
      path: '/TraceGraph',
      description: 'Retrieves a service graph for one or more specific trace IDs.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        TraceIds: v.pipe(
          v.array(TraceIdSchema),
          v.description('Trace IDs of requests for which to generate a service graph.'),
        ),
      }),
    )
    .output(GetTraceGraphResultSchema),
  postTraceSummaries: oc
    .route({
      method: 'POST',
      path: '/TraceSummaries',
      description:
        '<p>Retrieves IDs and annotations for traces available for a specified time frame using an optional filter. To get the full traces, pass the trace IDs to <code>BatchGetTraces</code>.</p> <p>A filter expression can target traced requests that hit specific service nodes or edges, have errors, or come from a known user. For example, the following filter expression targets traces that pass through <code>api.example.com</code>:</p> <p> <code>service("api.example.com")</code> </p> <p>This filter expression finds traces that have an annotation named <code>account</code> with the value <code>12345</code>:</p> <p> <code>annotation.account = "12345"</code> </p> <p>For a full list of indexed fields and keywords that you can use in filter expressions, see <a href="https://docs.aws.amazon.com/xray/latest/devguide/xray-console-filters.html">Using Filter Expressions</a> in the <i>Amazon Web Services X-Ray Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        StartTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The start of the time frame for which to retrieve traces.'),
        ),
        EndTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The end of the time frame for which to retrieve traces.'),
        ),
        TimeRangeType: v.optional(
          v.pipe(
            v.picklist(['TraceId', 'Event']),
            v.description(
              'A parameter to indicate whether to query trace summaries by TraceId or Event time.',
            ),
          ),
        ),
        Sampling: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to <code>true</code> to get summaries for only a subset of available traces.',
            ),
          ),
        ),
        SamplingStrategy: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Name: v.intersect([
                  SamplingStrategyNameSchema,
                  v.pipe(v.any(), v.description('The name of a sampling rule.')),
                ]),
                Value: v.intersect([
                  NullableDoubleSchema,
                  v.pipe(v.any(), v.description('The value of a sampling rule.')),
                ]),
              }),
            ),
            v.description('The name and value of a sampling rule to apply to a trace summary.'),
          ),
        ),
        FilterExpression: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specify a filter expression to retrieve trace summaries for services or requests that meet certain requirements.',
            ),
          ),
        ),
      }),
    )
    .output(GetTraceSummariesResultSchema),
  postListResourcePolicies: oc
    .route({
      method: 'POST',
      path: '/ListResourcePolicies',
      description:
        'Returns the list of resource policies in the target Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(v.object({ NextToken: v.optional(v.string()) }))
    .output(ListResourcePoliciesResultSchema),
  postListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/ListTagsForResource',
      description:
        'Returns a list of tags that are applied to the specified Amazon Web Services X-Ray group or sampling rule.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        ResourceARN: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
          v.description('The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.'),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postPutEncryptionConfig: oc
    .route({
      method: 'POST',
      path: '/PutEncryptionConfig',
      description: 'Updates the encryption configuration for X-Ray data.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        KeyId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3000)),
            v.description(
              '<p>An Amazon Web Services KMS key in one of the following formats:</p> <ul> <li> <p> <b>Alias</b> - The name of the key. For example, <code>alias/MyKey</code>.</p> </li> <li> <p> <b>Key ID</b> - The KMS key ID of the key. For example, <code>ae4aa6d49-a4d8-9df9-a475-4ff6d7898456</code>. Amazon Web Services X-Ray does not support asymmetric KMS keys.</p> </li> <li> <p> <b>ARN</b> - The full Amazon Resource Name of the key ID or alias. For example, <code>arn:aws:kms:us-east-2:123456789012:key/ae4aa6d49-a4d8-9df9-a475-4ff6d7898456</code>. Use this format to specify a key in a different account.</p> </li> </ul> <p>Omit this key if you set <code>Type</code> to <code>NONE</code>.</p>',
            ),
          ),
        ),
        Type: v.pipe(
          v.picklist(['NONE', 'KMS']),
          v.description(
            'The type of encryption. Set to <code>KMS</code> to use your own key for encryption. Set to <code>NONE</code> for default encryption.',
          ),
        ),
      }),
    )
    .output(PutEncryptionConfigResultSchema),
  postPutResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/PutResourcePolicy',
      description:
        ' Sets the resource policy to grant one or more Amazon Web Services services and accounts permissions to access X-Ray. Each resource policy will be associated with a specific Amazon Web Services account. Each Amazon Web Services account can have a maximum of 5 resource policies, and each policy name must be unique within that account. The maximum size of each resource policy is 5KB. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        PolicyName: v.pipe(
          v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            'The name of the resource policy. Must be unique within a specific Amazon Web Services account.',
          ),
        ),
        PolicyDocument: v.pipe(
          v.string(),
          v.description('The resource policy document, which can be up to 5kb in size.'),
        ),
        PolicyRevisionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>Specifies a specific policy revision, to ensure an atomic create operation. By default the resource policy is created if it does not exist, or updated with an incremented revision id. The revision id is unique to each policy in the account.</p> <p>If the policy revision id does not match the latest revision id, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception. You can also provide a <code>PolicyRevisionId</code> of 0. In this case, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception if a resource policy with the same name already exists. </p>',
            ),
          ),
        ),
        BypassPolicyLockoutCheck: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '<p>A flag to indicate whether to bypass the resource policy lockout safety check.</p> <important> <p>Setting this value to true increases the risk that the policy becomes unmanageable. Do not set this value to true indiscriminately.</p> </important> <p>Use this parameter only when you include a policy in the request and you intend to prevent the principal that is making the request from making a subsequent <code>PutResourcePolicy</code> request.</p> <p>The default value is false.</p>',
            ),
          ),
        ),
      }),
    )
    .output(PutResourcePolicyResultSchema),
  postTelemetryRecords: oc
    .route({
      method: 'POST',
      path: '/TelemetryRecords',
      description: 'Used by the Amazon Web Services X-Ray daemon to upload telemetry.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TelemetryRecords: v.pipe(v.array(TelemetryRecordSchema), v.description('<p/>')),
        EC2InstanceId: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(20)), v.description('<p/>')),
        ),
        Hostname: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('<p/>')),
        ),
        ResourceARN: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(500)), v.description('<p/>')),
        ),
      }),
    )
    .output(PutTelemetryRecordsResultSchema),
  postTraceSegments: oc
    .route({
      method: 'POST',
      path: '/TraceSegments',
      description:
        '<p>Uploads segment documents to Amazon Web Services X-Ray. The <a href="https://docs.aws.amazon.com/xray/index.html">X-Ray SDK</a> generates segment documents and sends them to the X-Ray daemon, which uploads them in batches. A segment document can be a completed segment, an in-progress segment, or an array of subsegments.</p> <p>Segments must include the following fields. For the full segment document schema, see <a href="https://docs.aws.amazon.com/xray/latest/devguide/xray-api-segmentdocuments.html">Amazon Web Services X-Ray Segment Documents</a> in the <i>Amazon Web Services X-Ray Developer Guide</i>.</p> <p class="title"> <b>Required segment document fields</b> </p> <ul> <li> <p> <code>name</code> - The name of the service that handled the request.</p> </li> <li> <p> <code>id</code> - A 64-bit identifier for the segment, unique among segments in the same trace, in 16 hexadecimal digits.</p> </li> <li> <p> <code>trace_id</code> - A unique identifier that connects all segments and subsegments originating from a single client request.</p> </li> <li> <p> <code>start_time</code> - Time the segment or subsegment was created, in floating point seconds in epoch time, accurate to milliseconds. For example, <code>1480615200.010</code> or <code>1.480615200010E9</code>.</p> </li> <li> <p> <code>end_time</code> - Time the segment or subsegment was closed. For example, <code>1480615200.090</code> or <code>1.480615200090E9</code>. Specify either an <code>end_time</code> or <code>in_progress</code>.</p> </li> <li> <p> <code>in_progress</code> - Set to <code>true</code> instead of specifying an <code>end_time</code> to record that a segment has been started, but is not complete. Send an in-progress segment when your application receives a request that will take a long time to serve, to trace that the request was received. When the response is sent, send the complete segment to overwrite the in-progress segment.</p> </li> </ul> <p>A <code>trace_id</code> consists of three numbers separated by hyphens. For example, 1-58406520-a006649127e371903a2de979. This includes:</p> <p class="title"> <b>Trace ID Format</b> </p> <ul> <li> <p>The version number, for instance, <code>1</code>.</p> </li> <li> <p>The time of the original request, in Unix epoch time, in 8 hexadecimal digits. For example, 10:00AM December 2nd, 2016 PST in epoch time is <code>1480615200</code> seconds, or <code>58406520</code> in hexadecimal.</p> </li> <li> <p>A 96-bit identifier for the trace, globally unique, in 24 hexadecimal digits.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TraceSegmentDocuments: v.pipe(
          v.array(TraceSegmentDocumentSchema),
          v.description(
            'A string containing a JSON document defining one or more segments or subsegments.',
          ),
        ),
      }),
    )
    .output(PutTraceSegmentsResultSchema),
  postTagResource: oc
    .route({
      method: 'POST',
      path: '/TagResource',
      description: 'Applies tags to an existing Amazon Web Services X-Ray group or sampling rule.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceARN: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
          v.description('The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.'),
        ),
        Tags: v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
          v.description(
            '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray group or sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use. You cannot edit or delete system tags.</p> </li> </ul>',
          ),
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postUntagResource: oc
    .route({
      method: 'POST',
      path: '/UntagResource',
      description:
        'Removes tags from an Amazon Web Services X-Ray group or sampling rule. You cannot edit or delete system tags (those with an <code>aws:</code> prefix).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceARN: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
          v.description('The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.'),
        ),
        TagKeys: v.pipe(
          v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
          v.description(
            'Keys for one or more tags that you want to remove from an X-Ray group or sampling rule.',
          ),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  postUpdateGroup: oc
    .route({
      method: 'POST',
      path: '/UpdateGroup',
      description: 'Updates a group resource.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          GroupName: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
            v.description('The case-sensitive name of the group.'),
          ),
          GroupARN: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400)),
            v.description('The ARN that was generated upon creation.'),
          ),
          FilterExpression: v.pipe(
            v.string(),
            v.description(
              'The updated filter expression defining criteria by which to group traces.',
            ),
          ),
          InsightsConfiguration: v.pipe(
            v.partial(
              v.object({
                InsightsEnabled: v.intersect([
                  NullableBooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Set the InsightsEnabled value to true to enable insights or false to disable insights.',
                    ),
                  ),
                ]),
                NotificationsEnabled: v.intersect([
                  NullableBooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Set the NotificationsEnabled value to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The structure containing configurations related to insights.'),
          ),
        }),
      ),
    )
    .output(UpdateGroupResultSchema),
  postUpdateSamplingRule: oc
    .route({
      method: 'POST',
      path: '/UpdateSamplingRule',
      description: "Modifies a sampling rule's configuration.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        SamplingRuleUpdate: v.pipe(
          v.partial(
            v.object({
              RuleName: v.intersect([
                RuleNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
                  ),
                ),
              ]),
              RuleARN: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
                  ),
                ),
              ]),
              ResourceARN: v.intersect([
                ResourceARNSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Matches the ARN of the Amazon Web Services resource on which the service runs.',
                  ),
                ),
              ]),
              Priority: v.intersect([
                NullableIntegerSchema,
                v.pipe(v.any(), v.description('The priority of the sampling rule.')),
              ]),
              FixedRate: v.intersect([
                NullableDoubleSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The percentage of matching requests to instrument, after the reservoir is exhausted.',
                  ),
                ),
              ]),
              ReservoirSize: v.intersect([
                NullableIntegerSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.',
                  ),
                ),
              ]),
              Host: v.intersect([
                HostSchema,
                v.pipe(v.any(), v.description('Matches the hostname from a request URL.')),
              ]),
              ServiceName: v.intersect([
                ServiceNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Matches the <code>name</code> that the service uses to identify itself in segments.',
                  ),
                ),
              ]),
              ServiceType: v.intersect([
                ServiceTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Matches the <code>origin</code> that the service uses to identify its type in segments.',
                  ),
                ),
              ]),
              HTTPMethod: v.intersect([
                HTTPMethodSchema,
                v.pipe(v.any(), v.description('Matches the HTTP method of a request.')),
              ]),
              URLPath: v.intersect([
                URLPathSchema,
                v.pipe(v.any(), v.description('Matches the path from a request URL.')),
              ]),
              Attributes: v.intersect([
                AttributeMapSchema,
                v.pipe(v.any(), v.description('Matches attributes derived from the request.')),
              ]),
            }),
          ),
          v.description("A document specifying changes to a sampling rule's configuration."),
        ),
      }),
    )
    .output(UpdateSamplingRuleResultSchema),
}
