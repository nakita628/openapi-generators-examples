import * as z from 'zod'

export const TraceIdSchema = z.string().min(1).max(35)

export type TraceIdSchema = z.infer<typeof TraceIdSchema>

export const NullableDoubleSchema = z.number()

export type NullableDoubleSchema = z.infer<typeof NullableDoubleSchema>

export const NullableBooleanSchema = z.boolean()

export type NullableBooleanSchema = z.infer<typeof NullableBooleanSchema>

export const SegmentIdSchema = z.string()

export type SegmentIdSchema = z.infer<typeof SegmentIdSchema>

export const SegmentDocumentSchema = z.string().min(1)

export type SegmentDocumentSchema = z.infer<typeof SegmentDocumentSchema>

export const SegmentSchema = z
  .object({
    Id: z
      .intersection(SegmentIdSchema, z.any().meta({ description: "The segment's ID." }))
      .exactOptional(),
    Document: z
      .intersection(SegmentDocumentSchema, z.any().meta({ description: 'The segment document.' }))
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A segment from a trace that has been ingested by the X-Ray service. The segment can be compiled from documents uploaded with <a href="https://docs.aws.amazon.com/xray/latest/api/API_PutTraceSegments.html">PutTraceSegments</a>, or an <code>inferred</code> segment for a downstream service, generated from a subsegment sent by the service that called it.</p> <p>For the full segment document schema, see <a href="https://docs.aws.amazon.com/xray/latest/devguide/xray-api-segmentdocuments.html">Amazon Web Services X-Ray Segment Documents</a> in the <i>Amazon Web Services X-Ray Developer Guide</i>.</p>',
  })

export type SegmentSchema = z.infer<typeof SegmentSchema>

export const SegmentListSchema = z.array(SegmentSchema)

export type SegmentListSchema = z.infer<typeof SegmentListSchema>

export const TraceSchema = z
  .object({
    Id: z
      .intersection(
        TraceIdSchema,
        z
          .any()
          .meta({
            description:
              "The unique identifier for the request that generated the trace's segments and subsegments.",
          }),
      )
      .exactOptional(),
    Duration: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              'The length of time in seconds between the start time of the root segment and the end time of the last segment that completed.',
          }),
      )
      .exactOptional(),
    LimitExceeded: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              'LimitExceeded is set to true when the trace has exceeded the <code>Trace document size</code> limit. For more information about this limit and other X-Ray limits and quotas, see <a href="https://docs.aws.amazon.com/general/latest/gr/xray.html">Amazon Web Services X-Ray endpoints and quotas</a>.',
          }),
      )
      .exactOptional(),
    Segments: z
      .intersection(
        SegmentListSchema,
        z
          .any()
          .meta({
            description:
              'Segment documents for the segments and subsegments that comprise the trace.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A collection of segment documents with matching trace IDs.' })

export type TraceSchema = z.infer<typeof TraceSchema>

export const TraceListSchema = z.array(TraceSchema)

export type TraceListSchema = z.infer<typeof TraceListSchema>

export const UnprocessedTraceIdListSchema = z.array(TraceIdSchema)

export type UnprocessedTraceIdListSchema = z.infer<typeof UnprocessedTraceIdListSchema>

export const StringSchema = z.string()

export type StringSchema = z.infer<typeof StringSchema>

export const BatchGetTracesResultSchema = z.object({
  Traces: z
    .intersection(
      TraceListSchema,
      z.any().meta({ description: 'Full traces for the specified requests.' }),
    )
    .exactOptional(),
  UnprocessedTraceIds: z
    .intersection(
      UnprocessedTraceIdListSchema,
      z.any().meta({ description: "Trace IDs of requests that haven't been processed." }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(StringSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type BatchGetTracesResultSchema = z.infer<typeof BatchGetTracesResultSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestExceptionSchema = z.infer<typeof InvalidRequestExceptionSchema>

export const ThrottledExceptionSchema = z.any()

export type ThrottledExceptionSchema = z.infer<typeof ThrottledExceptionSchema>

export const InsightsConfigurationSchema = z
  .object({
    InsightsEnabled: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Set the InsightsEnabled value to true to enable insights or false to disable insights.',
          }),
      )
      .exactOptional(),
    NotificationsEnabled: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Set the NotificationsEnabled value to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The structure containing configurations related to insights.' })

export type InsightsConfigurationSchema = z.infer<typeof InsightsConfigurationSchema>

export const GroupSchema = z
  .object({
    GroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique case-sensitive name of the group.' }),
      )
      .exactOptional(),
    GroupARN: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the group generated based on the GroupName.',
          }),
      )
      .exactOptional(),
    FilterExpression: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The filter expression defining the parameters to include traces.',
          }),
      )
      .exactOptional(),
    InsightsConfiguration: z
      .intersection(
        InsightsConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>The structure containing configurations related to insights.</p> <ul> <li> <p>The InsightsEnabled boolean can be set to true to enable insights for the group or false to disable insights for the group.</p> </li> <li> <p>The NotificationsEnabled boolean can be set to true to enable insights notifications through Amazon EventBridge for the group.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details and metadata for a group.' })

export type GroupSchema = z.infer<typeof GroupSchema>

export const CreateGroupResultSchema = z.object({
  Group: z
    .intersection(
      GroupSchema,
      z
        .any()
        .meta({
          description:
            'The group that was created. Contains the name of the group that was created, the Amazon Resource Name (ARN) of the group that was generated based on the group name, the filter expression, and the insight configuration that was assigned to the group.',
        }),
    )
    .exactOptional(),
})

export type CreateGroupResultSchema = z.infer<typeof CreateGroupResultSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKeySchema = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValueSchema = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'A tag key, such as <code>Stage</code> or <code>Name</code>. A tag key cannot be empty. The key can be a maximum of 128 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> ',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            'An optional tag value, such as <code>Production</code> or <code>test-only</code>. The value can be a maximum of 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> ',
        }),
    ),
  })
  .meta({
    description:
      '<p>A map that contains tag keys and tag values to attach to an Amazon Web Services X-Ray group or sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use. You cannot edit or delete system tags.</p> </li> </ul>',
  })

export type TagSchema = z.infer<typeof TagSchema>

export const RuleNameSchema = z.string().min(1).max(32)

export type RuleNameSchema = z.infer<typeof RuleNameSchema>

export const ResourceARNSchema = z.string().max(500)

export type ResourceARNSchema = z.infer<typeof ResourceARNSchema>

export const PrioritySchema = z.int().min(1).max(9999)

export type PrioritySchema = z.infer<typeof PrioritySchema>

export const FixedRateSchema = z.number().min(0).max(1)

export type FixedRateSchema = z.infer<typeof FixedRateSchema>

export const ReservoirSizeSchema = z.int().min(0)

export type ReservoirSizeSchema = z.infer<typeof ReservoirSizeSchema>

export const ServiceNameSchema = z.string().max(64)

export type ServiceNameSchema = z.infer<typeof ServiceNameSchema>

export const ServiceTypeSchema = z.string().max(64)

export type ServiceTypeSchema = z.infer<typeof ServiceTypeSchema>

export const HostSchema = z.string().max(64)

export type HostSchema = z.infer<typeof HostSchema>

export const HTTPMethodSchema = z.string().max(10)

export type HTTPMethodSchema = z.infer<typeof HTTPMethodSchema>

export const URLPathSchema = z.string().max(128)

export type URLPathSchema = z.infer<typeof URLPathSchema>

export const VersionSchema = z.int().min(1)

export type VersionSchema = z.infer<typeof VersionSchema>

export const AttributeValueSchema = z.string().min(1).max(32)

export type AttributeValueSchema = z.infer<typeof AttributeValueSchema>

export const AttributeMapSchema = z.record(z.string(), AttributeValueSchema)

export type AttributeMapSchema = z.infer<typeof AttributeMapSchema>

export const SamplingRuleSchema = z
  .object({
    RuleName: z
      .intersection(
        RuleNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
          }),
      )
      .exactOptional(),
    RuleARN: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
          }),
      )
      .exactOptional(),
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            'Matches the ARN of the Amazon Web Services resource on which the service runs.',
        }),
    ),
    Priority: z.intersection(
      PrioritySchema,
      z.any().meta({ description: 'The priority of the sampling rule.' }),
    ),
    FixedRate: z.intersection(
      FixedRateSchema,
      z
        .any()
        .meta({
          description:
            'The percentage of matching requests to instrument, after the reservoir is exhausted.',
        }),
    ),
    ReservoirSize: z.intersection(
      ReservoirSizeSchema,
      z
        .any()
        .meta({
          description:
            'A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.',
        }),
    ),
    ServiceName: z.intersection(
      ServiceNameSchema,
      z
        .any()
        .meta({
          description:
            'Matches the <code>name</code> that the service uses to identify itself in segments.',
        }),
    ),
    ServiceType: z.intersection(
      ServiceTypeSchema,
      z
        .any()
        .meta({
          description:
            'Matches the <code>origin</code> that the service uses to identify its type in segments.',
        }),
    ),
    Host: z.intersection(
      HostSchema,
      z.any().meta({ description: 'Matches the hostname from a request URL.' }),
    ),
    HTTPMethod: z.intersection(
      HTTPMethodSchema,
      z.any().meta({ description: 'Matches the HTTP method of a request.' }),
    ),
    URLPath: z.intersection(
      URLPathSchema,
      z.any().meta({ description: 'Matches the path from a request URL.' }),
    ),
    Version: z.intersection(
      VersionSchema,
      z.any().meta({ description: 'The version of the sampling rule format (<code>1</code>).' }),
    ),
    Attributes: z
      .intersection(
        AttributeMapSchema,
        z.any().meta({ description: 'Matches attributes derived from the request.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A sampling rule that services use to decide whether to instrument a request. Rule fields can match properties of the service, or properties of a request. The service can ignore rules that don't match its properties.",
  })

export type SamplingRuleSchema = z.infer<typeof SamplingRuleSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const SamplingRuleRecordSchema = z
  .object({
    SamplingRule: z
      .intersection(SamplingRuleSchema, z.any().meta({ description: 'The sampling rule.' }))
      .exactOptional(),
    CreatedAt: z
      .intersection(TimestampSchema, z.any().meta({ description: 'When the rule was created.' }))
      .exactOptional(),
    ModifiedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the rule was last modified.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A <a href="https://docs.aws.amazon.com/xray/latest/api/API_SamplingRule.html">SamplingRule</a> and its metadata.',
  })

export type SamplingRuleRecordSchema = z.infer<typeof SamplingRuleRecordSchema>

export const CreateSamplingRuleResultSchema = z.object({
  SamplingRuleRecord: z
    .intersection(
      SamplingRuleRecordSchema,
      z.any().meta({ description: 'The saved rule definition and metadata.' }),
    )
    .exactOptional(),
})

export type CreateSamplingRuleResultSchema = z.infer<typeof CreateSamplingRuleResultSchema>

export const RuleLimitExceededExceptionSchema = z.any()

export type RuleLimitExceededExceptionSchema = z.infer<typeof RuleLimitExceededExceptionSchema>

export const DeleteGroupResultSchema = z.object({})

export type DeleteGroupResultSchema = z.infer<typeof DeleteGroupResultSchema>

export const DeleteResourcePolicyResultSchema = z.object({})

export type DeleteResourcePolicyResultSchema = z.infer<typeof DeleteResourcePolicyResultSchema>

export const InvalidPolicyRevisionIdExceptionSchema = z.any()

export type InvalidPolicyRevisionIdExceptionSchema = z.infer<
  typeof InvalidPolicyRevisionIdExceptionSchema
>

export const DeleteSamplingRuleResultSchema = z.object({
  SamplingRuleRecord: z
    .intersection(
      SamplingRuleRecordSchema,
      z.any().meta({ description: 'The deleted rule definition and metadata.' }),
    )
    .exactOptional(),
})

export type DeleteSamplingRuleResultSchema = z.infer<typeof DeleteSamplingRuleResultSchema>

export const EncryptionStatusSchema = z.enum(['UPDATING', 'ACTIVE'])

export type EncryptionStatusSchema = z.infer<typeof EncryptionStatusSchema>

export const EncryptionTypeSchema = z.enum(['NONE', 'KMS'])

export type EncryptionTypeSchema = z.infer<typeof EncryptionTypeSchema>

export const EncryptionConfigSchema = z
  .object({
    KeyId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the KMS key used for encryption, if applicable.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        EncryptionStatusSchema,
        z
          .any()
          .meta({
            description:
              'The encryption status. While the status is <code>UPDATING</code>, X-Ray may encrypt data with a combination of the new and old settings.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        EncryptionTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of encryption. Set to <code>KMS</code> for encryption with KMS keys. Set to <code>NONE</code> for default encryption.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A configuration document that specifies encryption configuration settings.',
  })

export type EncryptionConfigSchema = z.infer<typeof EncryptionConfigSchema>

export const GetEncryptionConfigResultSchema = z.object({
  EncryptionConfig: z
    .intersection(
      EncryptionConfigSchema,
      z.any().meta({ description: 'The encryption configuration document.' }),
    )
    .exactOptional(),
})

export type GetEncryptionConfigResultSchema = z.infer<typeof GetEncryptionConfigResultSchema>

export const GetGroupResultSchema = z.object({
  Group: z
    .intersection(
      GroupSchema,
      z
        .any()
        .meta({
          description:
            'The group that was requested. Contains the name of the group, the ARN of the group, the filter expression, and the insight configuration assigned to the group.',
        }),
    )
    .exactOptional(),
})

export type GetGroupResultSchema = z.infer<typeof GetGroupResultSchema>

export const GroupSummarySchema = z
  .object({
    GroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique case-sensitive name of the group.' }),
      )
      .exactOptional(),
    GroupARN: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the group generated based on the GroupName.' }),
      )
      .exactOptional(),
    FilterExpression: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The filter expression defining the parameters to include traces.',
          }),
      )
      .exactOptional(),
    InsightsConfiguration: z
      .intersection(
        InsightsConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>The structure containing configurations related to insights.</p> <ul> <li> <p>The InsightsEnabled boolean can be set to true to enable insights for the group or false to disable insights for the group.</p> </li> <li> <p>The NotificationsEnabled boolean can be set to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details for a group without metadata.' })

export type GroupSummarySchema = z.infer<typeof GroupSummarySchema>

export const GroupSummaryListSchema = z.array(GroupSummarySchema)

export type GroupSummaryListSchema = z.infer<typeof GroupSummaryListSchema>

export const GetGroupsResultSchema = z.object({
  Groups: z
    .intersection(
      GroupSummaryListSchema,
      z.any().meta({ description: 'The collection of all active groups.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(StringSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type GetGroupsResultSchema = z.infer<typeof GetGroupsResultSchema>

export const InsightIdSchema = z
  .string()
  .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/)

export type InsightIdSchema = z.infer<typeof InsightIdSchema>

export const GroupARNSchema = z.string().min(1).max(400)

export type GroupARNSchema = z.infer<typeof GroupARNSchema>

export const GroupNameSchema = z.string().min(1).max(32)

export type GroupNameSchema = z.infer<typeof GroupNameSchema>

export const ServiceNamesSchema = z.array(StringSchema)

export type ServiceNamesSchema = z.infer<typeof ServiceNamesSchema>

export const ServiceIdSchema = z
  .object({
    Name: z.intersection(StringSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
    Names: z
      .intersection(ServiceNamesSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    AccountId: z.intersection(StringSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
    Type: z.intersection(StringSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ServiceIdSchema = z.infer<typeof ServiceIdSchema>

export const InsightCategorySchema = z.literal('FAULT')

export type InsightCategorySchema = z.infer<typeof InsightCategorySchema>

export const InsightCategoryListSchema = z.array(InsightCategorySchema)

export type InsightCategoryListSchema = z.infer<typeof InsightCategoryListSchema>

export const InsightStateSchema = z.enum(['ACTIVE', 'CLOSED'])

export type InsightStateSchema = z.infer<typeof InsightStateSchema>

export const InsightSummaryTextSchema = z.string()

export type InsightSummaryTextSchema = z.infer<typeof InsightSummaryTextSchema>

export const NullableLongSchema = z.int()

export type NullableLongSchema = z.infer<typeof NullableLongSchema>

export const RequestImpactStatisticsSchema = z
  .object({
    FaultCount: z
      .intersection(
        NullableLongSchema,
        z.any().meta({ description: 'The number of requests that have resulted in a fault,' }),
      )
      .exactOptional(),
    OkCount: z
      .intersection(
        NullableLongSchema,
        z.any().meta({ description: 'The number of successful requests.' }),
      )
      .exactOptional(),
    TotalCount: z
      .intersection(
        NullableLongSchema,
        z.any().meta({ description: 'The total number of requests to the service.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Statistics that describe how the incident has impacted a service.' })

export type RequestImpactStatisticsSchema = z.infer<typeof RequestImpactStatisticsSchema>

export const AnomalousServiceSchema = z
  .object({ ServiceId: ServiceIdSchema.exactOptional() })
  .meta({
    description: 'The service within the service graph that has anomalously high fault rates. ',
  })

export type AnomalousServiceSchema = z.infer<typeof AnomalousServiceSchema>

export const AnomalousServiceListSchema = z.array(AnomalousServiceSchema)

export type AnomalousServiceListSchema = z.infer<typeof AnomalousServiceListSchema>

export const InsightSchema = z
  .object({
    InsightId: z
      .intersection(
        InsightIdSchema,
        z.any().meta({ description: 'The insights unique identifier. ' }),
      )
      .exactOptional(),
    GroupARN: z
      .intersection(
        GroupARNSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the group that the insight belongs to.',
          }),
      )
      .exactOptional(),
    GroupName: z
      .intersection(
        GroupNameSchema,
        z.any().meta({ description: 'The name of the group that the insight belongs to.' }),
      )
      .exactOptional(),
    RootCauseServiceId: ServiceIdSchema.exactOptional(),
    Categories: z
      .intersection(
        InsightCategoryListSchema,
        z
          .any()
          .meta({ description: 'The categories that label and describe the type of insight.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        InsightStateSchema,
        z.any().meta({ description: 'The current state of the insight.' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time, in Unix seconds, at which the insight began.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time, in Unix seconds, at which the insight ended.' }),
      )
      .exactOptional(),
    Summary: z
      .intersection(
        InsightSummaryTextSchema,
        z.any().meta({ description: 'A brief description of the insight.' }),
      )
      .exactOptional(),
    ClientRequestImpactStatistics: z
      .intersection(
        RequestImpactStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'The impact statistics of the client side service. This includes the number of requests to the client service and whether the requests were faults or okay.',
          }),
      )
      .exactOptional(),
    RootCauseServiceRequestImpactStatistics: z
      .intersection(
        RequestImpactStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'The impact statistics of the root cause service. This includes the number of requests to the client service and whether the requests were faults or okay.',
          }),
      )
      .exactOptional(),
    TopAnomalousServices: z
      .intersection(
        AnomalousServiceListSchema,
        z
          .any()
          .meta({
            description: 'The service within the insight that is most impacted by the incident.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'When fault rates go outside of the expected range, X-Ray creates an insight. Insights tracks emergent issues within your applications.',
  })

export type InsightSchema = z.infer<typeof InsightSchema>

export const GetInsightResultSchema = z.object({
  Insight: z
    .intersection(
      InsightSchema,
      z.any().meta({ description: 'The summary information of an insight.' }),
    )
    .exactOptional(),
})

export type GetInsightResultSchema = z.infer<typeof GetInsightResultSchema>

export const EventSummaryTextSchema = z.string()

export type EventSummaryTextSchema = z.infer<typeof EventSummaryTextSchema>

export const InsightEventSchema = z
  .object({
    Summary: z
      .intersection(
        EventSummaryTextSchema,
        z.any().meta({ description: 'A brief description of the event.' }),
      )
      .exactOptional(),
    EventTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time, in Unix seconds, at which the event was recorded.' }),
      )
      .exactOptional(),
    ClientRequestImpactStatistics: z
      .intersection(
        RequestImpactStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'The impact statistics of the client side service. This includes the number of requests to the client service and whether the requests were faults or okay.',
          }),
      )
      .exactOptional(),
    RootCauseServiceRequestImpactStatistics: z
      .intersection(
        RequestImpactStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'The impact statistics of the root cause service. This includes the number of requests to the client service and whether the requests were faults or okay.',
          }),
      )
      .exactOptional(),
    TopAnomalousServices: z
      .intersection(
        AnomalousServiceListSchema,
        z
          .any()
          .meta({
            description: 'The service during the event that is most impacted by the incident.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'X-Ray reevaluates insights periodically until they are resolved, and records each intermediate state in an event. You can review incident events in the Impact Timeline on the Inspect page in the X-Ray console.',
  })

export type InsightEventSchema = z.infer<typeof InsightEventSchema>

export const InsightEventListSchema = z.array(InsightEventSchema)

export type InsightEventListSchema = z.infer<typeof InsightEventListSchema>

export const TokenSchema = z.string().min(1).max(2000)

export type TokenSchema = z.infer<typeof TokenSchema>

export const GetInsightEventsResultSchema = z.object({
  InsightEvents: z
    .intersection(
      InsightEventListSchema,
      z
        .any()
        .meta({
          description:
            'A detailed description of the event. This includes the time of the event, client and root cause impact statistics, and the top anomalous service at the time of the event.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'Use this token to retrieve the next page of insight events.' }),
    )
    .exactOptional(),
})

export type GetInsightEventsResultSchema = z.infer<typeof GetInsightEventsResultSchema>

export const NullableIntegerSchema = z.int()

export type NullableIntegerSchema = z.infer<typeof NullableIntegerSchema>

export const InsightImpactGraphEdgeSchema = z
  .object({
    ReferenceId: z
      .intersection(
        NullableIntegerSchema,
        z.any().meta({ description: 'Identifier of the edge. Unique within a service map.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The connection between two service in an insight impact graph.' })

export type InsightImpactGraphEdgeSchema = z.infer<typeof InsightImpactGraphEdgeSchema>

export const InsightImpactGraphEdgeListSchema = z.array(InsightImpactGraphEdgeSchema)

export type InsightImpactGraphEdgeListSchema = z.infer<typeof InsightImpactGraphEdgeListSchema>

export const InsightImpactGraphServiceSchema = z
  .object({
    ReferenceId: z
      .intersection(
        NullableIntegerSchema,
        z.any().meta({ description: 'Identifier for the service. Unique within the service map.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>Identifier for the service. Unique within the service map.</p> <ul> <li> <p>Amazon Web Services Resource - The type of an Amazon Web Services resource. For example, AWS::EC2::Instance for an application running on Amazon EC2 or AWS::DynamoDB::Table for an Amazon DynamoDB table that the application used. </p> </li> <li> <p>Amazon Web Services Service - The type of an Amazon Web Services service. For example, AWS::DynamoDB for downstream calls to Amazon DynamoDB that didn't target a specific table. </p> </li> <li> <p>Amazon Web Services Service - The type of an Amazon Web Services service. For example, AWS::DynamoDB for downstream calls to Amazon DynamoDB that didn't target a specific table. </p> </li> <li> <p>remote - A downstream service of indeterminate type.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The canonical name of the service.' }),
      )
      .exactOptional(),
    Names: z
      .intersection(
        ServiceNamesSchema,
        z
          .any()
          .meta({ description: 'A list of names for the service, including the canonical name.' }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Identifier of the Amazon Web Services account in which the service runs.',
          }),
      )
      .exactOptional(),
    Edges: z
      .intersection(
        InsightImpactGraphEdgeListSchema,
        z.any().meta({ description: 'Connections to downstream services.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an application that processed requests, users that made requests, or downstream services, resources, and applications that an application used. ',
  })

export type InsightImpactGraphServiceSchema = z.infer<typeof InsightImpactGraphServiceSchema>

export const InsightImpactGraphServiceListSchema = z.array(InsightImpactGraphServiceSchema)

export type InsightImpactGraphServiceListSchema = z.infer<
  typeof InsightImpactGraphServiceListSchema
>

export const GetInsightImpactGraphResultSchema = z.object({
  InsightId: z
    .intersection(
      InsightIdSchema,
      z.any().meta({ description: "The insight's unique identifier." }),
    )
    .exactOptional(),
  StartTime: z
    .intersection(TimestampSchema, z.any().meta({ description: 'The provided start time.' }))
    .exactOptional(),
  EndTime: z
    .intersection(TimestampSchema, z.any().meta({ description: 'The provided end time. ' }))
    .exactOptional(),
  ServiceGraphStartTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The time, in Unix seconds, at which the service graph started.' }),
    )
    .exactOptional(),
  ServiceGraphEndTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time, in Unix seconds, at which the service graph ended.' }),
    )
    .exactOptional(),
  Services: z
    .intersection(
      InsightImpactGraphServiceListSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Web Services instrumented services related to the insight.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(TokenSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type GetInsightImpactGraphResultSchema = z.infer<typeof GetInsightImpactGraphResultSchema>

export const InsightSummarySchema = z
  .object({
    InsightId: z
      .intersection(
        InsightIdSchema,
        z.any().meta({ description: 'The insights unique identifier. ' }),
      )
      .exactOptional(),
    GroupARN: z
      .intersection(
        GroupARNSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the group that the insight belongs to.',
          }),
      )
      .exactOptional(),
    GroupName: z
      .intersection(
        GroupNameSchema,
        z.any().meta({ description: 'The name of the group that the insight belongs to.' }),
      )
      .exactOptional(),
    RootCauseServiceId: ServiceIdSchema.exactOptional(),
    Categories: z
      .intersection(
        InsightCategoryListSchema,
        z
          .any()
          .meta({
            description: ' Categories The categories that label and describe the type of insight.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        InsightStateSchema,
        z.any().meta({ description: 'The current state of the insight.' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time, in Unix seconds, at which the insight began.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time, in Unix seconds, at which the insight ended.' }),
      )
      .exactOptional(),
    Summary: z
      .intersection(
        InsightSummaryTextSchema,
        z.any().meta({ description: 'A brief description of the insight.' }),
      )
      .exactOptional(),
    ClientRequestImpactStatistics: z
      .intersection(
        RequestImpactStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'The impact statistics of the client side service. This includes the number of requests to the client service and whether the requests were faults or okay. ',
          }),
      )
      .exactOptional(),
    RootCauseServiceRequestImpactStatistics: z
      .intersection(
        RequestImpactStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'The impact statistics of the root cause service. This includes the number of requests to the client service and whether the requests were faults or okay. ',
          }),
      )
      .exactOptional(),
    TopAnomalousServices: z
      .intersection(
        AnomalousServiceListSchema,
        z
          .any()
          .meta({
            description: 'The service within the insight that is most impacted by the incident.',
          }),
      )
      .exactOptional(),
    LastUpdateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time, in Unix seconds, that the insight was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information that describes an insight.' })

export type InsightSummarySchema = z.infer<typeof InsightSummarySchema>

export const InsightSummaryListSchema = z.array(InsightSummarySchema)

export type InsightSummaryListSchema = z.infer<typeof InsightSummaryListSchema>

export const GetInsightSummariesResultSchema = z.object({
  InsightSummaries: z
    .intersection(
      InsightSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'The summary of each insight within the group matching the provided filters. The summary contains the InsightID, start and end time, the root cause service, the root cause and client impact statistics, the top anomalous services, and the status of the insight.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(TokenSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type GetInsightSummariesResultSchema = z.infer<typeof GetInsightSummariesResultSchema>

export const SamplingRuleRecordListSchema = z.array(SamplingRuleRecordSchema)

export type SamplingRuleRecordListSchema = z.infer<typeof SamplingRuleRecordListSchema>

export const GetSamplingRulesResultSchema = z.object({
  SamplingRuleRecords: z
    .intersection(
      SamplingRuleRecordListSchema,
      z.any().meta({ description: 'Rule definitions and metadata.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(StringSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type GetSamplingRulesResultSchema = z.infer<typeof GetSamplingRulesResultSchema>

export const IntegerSchema = z.int()

export type IntegerSchema = z.infer<typeof IntegerSchema>

export const SamplingStatisticSummarySchema = z
  .object({
    RuleName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the sampling rule.' }))
      .exactOptional(),
    Timestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The start time of the reporting window.' }),
      )
      .exactOptional(),
    RequestCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of requests that matched the rule.' }),
      )
      .exactOptional(),
    BorrowCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The number of requests recorded with borrowed reservoir quota.' }),
      )
      .exactOptional(),
    SampledCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of requests recorded.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Aggregated request sampling data for a sampling rule across all services for a 10-second window.',
  })

export type SamplingStatisticSummarySchema = z.infer<typeof SamplingStatisticSummarySchema>

export const SamplingStatisticSummaryListSchema = z.array(SamplingStatisticSummarySchema)

export type SamplingStatisticSummaryListSchema = z.infer<typeof SamplingStatisticSummaryListSchema>

export const GetSamplingStatisticSummariesResultSchema = z.object({
  SamplingStatisticSummaries: z
    .intersection(
      SamplingStatisticSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'Information about the number of requests instrumented for each sampling rule.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(StringSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type GetSamplingStatisticSummariesResultSchema = z.infer<
  typeof GetSamplingStatisticSummariesResultSchema
>

export const DoubleSchema = z.number()

export type DoubleSchema = z.infer<typeof DoubleSchema>

export const SamplingTargetDocumentSchema = z
  .object({
    RuleName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the sampling rule.' }))
      .exactOptional(),
    FixedRate: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of matching requests to instrument, after the reservoir is exhausted.',
          }),
      )
      .exactOptional(),
    ReservoirQuota: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description: 'The number of requests per second that X-Ray allocated for this service.',
          }),
      )
      .exactOptional(),
    ReservoirQuotaTTL: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the reservoir quota expires.' }),
      )
      .exactOptional(),
    Interval: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of seconds for the service to wait before getting sampling targets again.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Temporary changes to a sampling rule configuration. To meet the global sampling target for a rule, X-Ray calculates a new reservoir for each service based on the recent sampling results of all services that called <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingTargets.html">GetSamplingTargets</a>.',
  })

export type SamplingTargetDocumentSchema = z.infer<typeof SamplingTargetDocumentSchema>

export const SamplingTargetDocumentListSchema = z.array(SamplingTargetDocumentSchema)

export type SamplingTargetDocumentListSchema = z.infer<typeof SamplingTargetDocumentListSchema>

export const UnprocessedStatisticsSchema = z
  .object({
    RuleName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the sampling rule.' }))
      .exactOptional(),
    ErrorCode: z
      .intersection(StringSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    Message: z
      .intersection(StringSchema, z.any().meta({ description: 'The error message.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Sampling statistics from a call to <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingTargets.html">GetSamplingTargets</a> that X-Ray could not process.',
  })

export type UnprocessedStatisticsSchema = z.infer<typeof UnprocessedStatisticsSchema>

export const UnprocessedStatisticsListSchema = z.array(UnprocessedStatisticsSchema)

export type UnprocessedStatisticsListSchema = z.infer<typeof UnprocessedStatisticsListSchema>

export const GetSamplingTargetsResultSchema = z.object({
  SamplingTargetDocuments: z
    .intersection(
      SamplingTargetDocumentListSchema,
      z
        .any()
        .meta({ description: 'Updated rules that the service should use to sample requests.' }),
    )
    .exactOptional(),
  LastRuleModification: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The last time a user changed the sampling rule configuration. If the sampling rule configuration changed since the service last retrieved it, the service should call <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingRules.html">GetSamplingRules</a> to get the latest version.',
        }),
    )
    .exactOptional(),
  UnprocessedStatistics: z
    .intersection(
      UnprocessedStatisticsListSchema,
      z
        .any()
        .meta({
          description:
            'Information about <a href="https://docs.aws.amazon.com/xray/latest/api/API_SamplingStatisticsDocument.html">SamplingStatisticsDocument</a> that X-Ray could not process.',
        }),
    )
    .exactOptional(),
})

export type GetSamplingTargetsResultSchema = z.infer<typeof GetSamplingTargetsResultSchema>

export const ClientIDSchema = z.string().length(24)

export type ClientIDSchema = z.infer<typeof ClientIDSchema>

export const RequestCountSchema = z.int().min(0)

export type RequestCountSchema = z.infer<typeof RequestCountSchema>

export const SampledCountSchema = z.int().min(0)

export type SampledCountSchema = z.infer<typeof SampledCountSchema>

export const BorrowCountSchema = z.int().min(0)

export type BorrowCountSchema = z.infer<typeof BorrowCountSchema>

export const SamplingStatisticsDocumentSchema = z
  .object({
    RuleName: z.intersection(
      RuleNameSchema,
      z.any().meta({ description: 'The name of the sampling rule.' }),
    ),
    ClientID: z.intersection(
      ClientIDSchema,
      z.any().meta({ description: 'A unique identifier for the service in hexadecimal.' }),
    ),
    Timestamp: z.intersection(TimestampSchema, z.any().meta({ description: 'The current time.' })),
    RequestCount: z.intersection(
      RequestCountSchema,
      z.any().meta({ description: 'The number of requests that matched the rule.' }),
    ),
    SampledCount: z.intersection(
      SampledCountSchema,
      z.any().meta({ description: 'The number of requests recorded.' }),
    ),
    BorrowCount: z
      .intersection(
        BorrowCountSchema,
        z
          .any()
          .meta({ description: 'The number of requests recorded with borrowed reservoir quota.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Request sampling results for a single rule from a service. Results are for the last 10 seconds unless the service has been assigned a longer reporting interval after a previous call to <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingTargets.html">GetSamplingTargets</a>.',
  })

export type SamplingStatisticsDocumentSchema = z.infer<typeof SamplingStatisticsDocumentSchema>

export const ErrorStatisticsSchema = z
  .object({
    ThrottleCount: z
      .intersection(
        NullableLongSchema,
        z
          .any()
          .meta({
            description: 'The number of requests that failed with a 419 throttling status code.',
          }),
      )
      .exactOptional(),
    OtherCount: z
      .intersection(
        NullableLongSchema,
        z
          .any()
          .meta({
            description:
              'The number of requests that failed with untracked 4xx Client Error status codes.',
          }),
      )
      .exactOptional(),
    TotalCount: z
      .intersection(
        NullableLongSchema,
        z
          .any()
          .meta({
            description:
              'The total number of requests that failed with a 4xx Client Error status code.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about requests that failed with a 4xx Client Error status code.',
  })

export type ErrorStatisticsSchema = z.infer<typeof ErrorStatisticsSchema>

export const FaultStatisticsSchema = z
  .object({
    OtherCount: z
      .intersection(
        NullableLongSchema,
        z
          .any()
          .meta({
            description:
              'The number of requests that failed with untracked 5xx Server Error status codes.',
          }),
      )
      .exactOptional(),
    TotalCount: z
      .intersection(
        NullableLongSchema,
        z
          .any()
          .meta({
            description:
              'The total number of requests that failed with a 5xx Server Error status code.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about requests that failed with a 5xx Server Error status code.',
  })

export type FaultStatisticsSchema = z.infer<typeof FaultStatisticsSchema>

export const EdgeStatisticsSchema = z
  .object({
    OkCount: z
      .intersection(
        NullableLongSchema,
        z
          .any()
          .meta({
            description: 'The number of requests that completed with a 2xx Success status code.',
          }),
      )
      .exactOptional(),
    ErrorStatistics: z
      .intersection(
        ErrorStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'Information about requests that failed with a 4xx Client Error status code.',
          }),
      )
      .exactOptional(),
    FaultStatistics: z
      .intersection(
        FaultStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'Information about requests that failed with a 5xx Server Error status code.',
          }),
      )
      .exactOptional(),
    TotalCount: z
      .intersection(
        NullableLongSchema,
        z.any().meta({ description: 'The total number of completed requests.' }),
      )
      .exactOptional(),
    TotalResponseTime: z
      .intersection(
        NullableDoubleSchema,
        z.any().meta({ description: 'The aggregate response time of completed requests.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response statistics for an edge.' })

export type EdgeStatisticsSchema = z.infer<typeof EdgeStatisticsSchema>

export const HistogramEntrySchema = z
  .object({
    Value: z
      .intersection(DoubleSchema, z.any().meta({ description: 'The value of the entry.' }))
      .exactOptional(),
    Count: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The prevalence of the entry.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'An entry in a histogram for a statistic. A histogram maps the range of observed values on the X axis, and the prevalence of each value on the Y axis.',
  })

export type HistogramEntrySchema = z.infer<typeof HistogramEntrySchema>

export const HistogramSchema = z.array(HistogramEntrySchema)

export type HistogramSchema = z.infer<typeof HistogramSchema>

export const AliasNamesSchema = z.array(StringSchema)

export type AliasNamesSchema = z.infer<typeof AliasNamesSchema>

export const AliasSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The canonical name of the alias.' }))
      .exactOptional(),
    Names: z
      .intersection(
        AliasNamesSchema,
        z
          .any()
          .meta({ description: 'A list of names for the alias, including the canonical name.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(StringSchema, z.any().meta({ description: 'The type of the alias.' }))
      .exactOptional(),
  })
  .meta({ description: 'An alias for an edge.' })

export type AliasSchema = z.infer<typeof AliasSchema>

export const AliasListSchema = z.array(AliasSchema)

export type AliasListSchema = z.infer<typeof AliasListSchema>

export const EdgeSchema = z
  .object({
    ReferenceId: z
      .intersection(
        NullableIntegerSchema,
        z.any().meta({ description: 'Identifier of the edge. Unique within a service map.' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The start time of the first segment on the edge.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The end time of the last segment on the edge.' }),
      )
      .exactOptional(),
    SummaryStatistics: z
      .intersection(
        EdgeStatisticsSchema,
        z.any().meta({ description: 'Response statistics for segments on the edge.' }),
      )
      .exactOptional(),
    ResponseTimeHistogram: z
      .intersection(
        HistogramSchema,
        z
          .any()
          .meta({
            description:
              'A histogram that maps the spread of client response times on an edge. Only populated for synchronous edges.',
          }),
      )
      .exactOptional(),
    Aliases: z
      .intersection(AliasListSchema, z.any().meta({ description: 'Aliases for the edge.' }))
      .exactOptional(),
    EdgeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Describes an asynchronous connection, with a value of <code>link</code>.',
          }),
      )
      .exactOptional(),
    ReceivedEventAgeHistogram: z
      .intersection(
        HistogramSchema,
        z
          .any()
          .meta({
            description:
              'A histogram that maps the spread of event age when received by consumers. Age is calculated each time an event is received. Only populated when <i>EdgeType</i> is <code>link</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a connection between two services. An edge can be a synchronous connection, such as typical call between client and service, or an asynchronous link, such as a Lambda function which retrieves an event from an SNS queue.',
  })

export type EdgeSchema = z.infer<typeof EdgeSchema>

export const EdgeListSchema = z.array(EdgeSchema)

export type EdgeListSchema = z.infer<typeof EdgeListSchema>

export const ServiceStatisticsSchema = z
  .object({
    OkCount: z
      .intersection(
        NullableLongSchema,
        z
          .any()
          .meta({
            description: 'The number of requests that completed with a 2xx Success status code.',
          }),
      )
      .exactOptional(),
    ErrorStatistics: z
      .intersection(
        ErrorStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'Information about requests that failed with a 4xx Client Error status code.',
          }),
      )
      .exactOptional(),
    FaultStatistics: z
      .intersection(
        FaultStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'Information about requests that failed with a 5xx Server Error status code.',
          }),
      )
      .exactOptional(),
    TotalCount: z
      .intersection(
        NullableLongSchema,
        z.any().meta({ description: 'The total number of completed requests.' }),
      )
      .exactOptional(),
    TotalResponseTime: z
      .intersection(
        NullableDoubleSchema,
        z.any().meta({ description: 'The aggregate response time of completed requests.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response statistics for a service.' })

export type ServiceStatisticsSchema = z.infer<typeof ServiceStatisticsSchema>

export const ServiceSchema = z
  .object({
    ReferenceId: z
      .intersection(
        NullableIntegerSchema,
        z.any().meta({ description: 'Identifier for the service. Unique within the service map.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The canonical name of the service.' }),
      )
      .exactOptional(),
    Names: z
      .intersection(
        ServiceNamesSchema,
        z
          .any()
          .meta({ description: 'A list of names for the service, including the canonical name.' }),
      )
      .exactOptional(),
    Root: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description: 'Indicates that the service was the first service to process a request.',
          }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Identifier of the Amazon Web Services account in which the service runs.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of service.</p> <ul> <li> <p>Amazon Web Services Resource - The type of an Amazon Web Services resource. For example, <code>AWS::EC2::Instance</code> for an application running on Amazon EC2 or <code>AWS::DynamoDB::Table</code> for an Amazon DynamoDB table that the application used.</p> </li> <li> <p>Amazon Web Services Service - The type of an Amazon Web Services service. For example, <code>AWS::DynamoDB</code> for downstream calls to Amazon DynamoDB that didn't target a specific table.</p> </li> <li> <p> <code>client</code> - Represents the clients that sent requests to a root service.</p> </li> <li> <p> <code>remote</code> - A downstream service of indeterminate type.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    State: z
      .intersection(StringSchema, z.any().meta({ description: "The service's state." }))
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The start time of the first segment that the service generated.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The end time of the last segment that the service generated.' }),
      )
      .exactOptional(),
    Edges: z
      .intersection(
        EdgeListSchema,
        z.any().meta({ description: 'Connections to downstream services.' }),
      )
      .exactOptional(),
    SummaryStatistics: z
      .intersection(
        ServiceStatisticsSchema,
        z.any().meta({ description: 'Aggregated statistics for the service.' }),
      )
      .exactOptional(),
    DurationHistogram: z
      .intersection(
        HistogramSchema,
        z.any().meta({ description: 'A histogram that maps the spread of service durations.' }),
      )
      .exactOptional(),
    ResponseTimeHistogram: z
      .intersection(
        HistogramSchema,
        z
          .any()
          .meta({ description: 'A histogram that maps the spread of service response times.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an application that processed requests, users that made requests, or downstream services, resources, and applications that an application used.',
  })

export type ServiceSchema = z.infer<typeof ServiceSchema>

export const ServiceListSchema = z.array(ServiceSchema)

export type ServiceListSchema = z.infer<typeof ServiceListSchema>

export const BooleanSchema = z.boolean()

export type BooleanSchema = z.infer<typeof BooleanSchema>

export const GetServiceGraphResultSchema = z.object({
  StartTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The start of the time frame for which the graph was generated.' }),
    )
    .exactOptional(),
  EndTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The end of the time frame for which the graph was generated.' }),
    )
    .exactOptional(),
  Services: z
    .intersection(
      ServiceListSchema,
      z
        .any()
        .meta({
          description:
            'The services that have processed a traced request during the specified time frame.',
        }),
    )
    .exactOptional(),
  ContainsOldGroupVersions: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "A flag indicating whether the group's filter expression has been consistent, or if the returned service graph may show traces from an older version of the group's filter expression.",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(StringSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type GetServiceGraphResultSchema = z.infer<typeof GetServiceGraphResultSchema>

export const ForecastStatisticsSchema = z
  .object({
    FaultCountHigh: z
      .intersection(
        NullableLongSchema,
        z.any().meta({ description: 'The upper limit of fault counts for a service.' }),
      )
      .exactOptional(),
    FaultCountLow: z
      .intersection(
        NullableLongSchema,
        z.any().meta({ description: 'The lower limit of fault counts for a service.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The predicted high and low fault count. This is used to determine if a service has become anomalous and if an insight should be created.',
  })

export type ForecastStatisticsSchema = z.infer<typeof ForecastStatisticsSchema>

export const TimeSeriesServiceStatisticsSchema = z
  .object({
    Timestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'Timestamp of the window for which statistics are aggregated.' }),
      )
      .exactOptional(),
    EdgeSummaryStatistics: EdgeStatisticsSchema.exactOptional(),
    ServiceSummaryStatistics: ServiceStatisticsSchema.exactOptional(),
    ServiceForecastStatistics: z
      .intersection(
        ForecastStatisticsSchema,
        z.any().meta({ description: 'The forecasted high and low fault count values.' }),
      )
      .exactOptional(),
    ResponseTimeHistogram: z
      .intersection(
        HistogramSchema,
        z.any().meta({ description: 'The response time histogram for the selected entities.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of TimeSeriesStatistic structures.' })

export type TimeSeriesServiceStatisticsSchema = z.infer<typeof TimeSeriesServiceStatisticsSchema>

export const TimeSeriesServiceStatisticsListSchema = z.array(TimeSeriesServiceStatisticsSchema)

export type TimeSeriesServiceStatisticsListSchema = z.infer<
  typeof TimeSeriesServiceStatisticsListSchema
>

export const GetTimeSeriesServiceStatisticsResultSchema = z.object({
  TimeSeriesServiceStatistics: z
    .intersection(
      TimeSeriesServiceStatisticsListSchema,
      z.any().meta({ description: 'The collection of statistics.' }),
    )
    .exactOptional(),
  ContainsOldGroupVersions: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "A flag indicating whether or not a group's filter expression has been consistent, or if a returned aggregation might show statistics from an older version of the group's filter expression.",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(StringSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type GetTimeSeriesServiceStatisticsResultSchema = z.infer<
  typeof GetTimeSeriesServiceStatisticsResultSchema
>

export const GetTraceGraphResultSchema = z.object({
  Services: z
    .intersection(
      ServiceListSchema,
      z
        .any()
        .meta({ description: 'The services that have processed one of the specified requests.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(StringSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type GetTraceGraphResultSchema = z.infer<typeof GetTraceGraphResultSchema>

export const HttpSchema = z
  .object({
    HttpURL: z
      .intersection(StringSchema, z.any().meta({ description: 'The request URL.' }))
      .exactOptional(),
    HttpStatus: z
      .intersection(NullableIntegerSchema, z.any().meta({ description: 'The response status.' }))
      .exactOptional(),
    HttpMethod: z
      .intersection(StringSchema, z.any().meta({ description: 'The request method.' }))
      .exactOptional(),
    UserAgent: z
      .intersection(StringSchema, z.any().meta({ description: "The request's user agent string." }))
      .exactOptional(),
    ClientIp: z
      .intersection(StringSchema, z.any().meta({ description: 'The IP address of the requestor.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about an HTTP request.' })

export type HttpSchema = z.infer<typeof HttpSchema>

export const AnnotationValueSchema = z
  .object({
    NumberValue: z
      .intersection(
        NullableDoubleSchema,
        z.any().meta({ description: 'Value for a Number annotation.' }),
      )
      .exactOptional(),
    BooleanValue: z
      .intersection(
        NullableBooleanSchema,
        z.any().meta({ description: 'Value for a Boolean annotation.' }),
      )
      .exactOptional(),
    StringValue: z
      .intersection(StringSchema, z.any().meta({ description: 'Value for a String annotation.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Value of a segment annotation. Has one of three value types: Number, Boolean, or String.',
  })

export type AnnotationValueSchema = z.infer<typeof AnnotationValueSchema>

export const ServiceIdsSchema = z.array(ServiceIdSchema)

export type ServiceIdsSchema = z.infer<typeof ServiceIdsSchema>

export const ValueWithServiceIdsSchema = z
  .object({
    AnnotationValue: z
      .intersection(
        AnnotationValueSchema,
        z.any().meta({ description: 'Values of the annotation.' }),
      )
      .exactOptional(),
    ServiceIds: z
      .intersection(
        ServiceIdsSchema,
        z.any().meta({ description: 'Services to which the annotation applies.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a segment annotation.' })

export type ValueWithServiceIdsSchema = z.infer<typeof ValueWithServiceIdsSchema>

export const ValuesWithServiceIdsSchema = z.array(ValueWithServiceIdsSchema)

export type ValuesWithServiceIdsSchema = z.infer<typeof ValuesWithServiceIdsSchema>

export const AnnotationsSchema = z.record(z.string(), ValuesWithServiceIdsSchema)

export type AnnotationsSchema = z.infer<typeof AnnotationsSchema>

export const TraceUserSchema = z
  .object({
    UserName: z
      .intersection(StringSchema, z.any().meta({ description: "The user's name." }))
      .exactOptional(),
    ServiceIds: z
      .intersection(
        ServiceIdsSchema,
        z.any().meta({ description: "Services that the user's request hit." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a user recorded in segment documents.' })

export type TraceUserSchema = z.infer<typeof TraceUserSchema>

export const TraceUsersSchema = z.array(TraceUserSchema)

export type TraceUsersSchema = z.infer<typeof TraceUsersSchema>

export const ResourceARNDetailSchema = z
  .object({
    ARN: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of a corresponding resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of resources ARNs corresponding to the segments in a trace.' })

export type ResourceARNDetailSchema = z.infer<typeof ResourceARNDetailSchema>

export const TraceResourceARNsSchema = z.array(ResourceARNDetailSchema)

export type TraceResourceARNsSchema = z.infer<typeof TraceResourceARNsSchema>

export const InstanceIdDetailSchema = z
  .object({
    Id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of a corresponding EC2 instance.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of EC2 instance IDs corresponding to the segments in a trace. ' })

export type InstanceIdDetailSchema = z.infer<typeof InstanceIdDetailSchema>

export const TraceInstanceIdsSchema = z.array(InstanceIdDetailSchema)

export type TraceInstanceIdsSchema = z.infer<typeof TraceInstanceIdsSchema>

export const AvailabilityZoneDetailSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of a corresponding Availability Zone.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of Availability Zones corresponding to the segments in a trace.' })

export type AvailabilityZoneDetailSchema = z.infer<typeof AvailabilityZoneDetailSchema>

export const TraceAvailabilityZonesSchema = z.array(AvailabilityZoneDetailSchema)

export type TraceAvailabilityZonesSchema = z.infer<typeof TraceAvailabilityZonesSchema>

export const RootCauseExceptionSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the exception.' }))
      .exactOptional(),
    Message: z
      .intersection(StringSchema, z.any().meta({ description: 'The message of the exception.' }))
      .exactOptional(),
  })
  .meta({ description: 'The exception associated with a root cause.' })

export type RootCauseExceptionSchema = z.infer<typeof RootCauseExceptionSchema>

export const RootCauseExceptionsSchema = z.array(RootCauseExceptionSchema)

export type RootCauseExceptionsSchema = z.infer<typeof RootCauseExceptionsSchema>

export const FaultRootCauseEntitySchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the entity.' }))
      .exactOptional(),
    Exceptions: z
      .intersection(
        RootCauseExceptionsSchema,
        z.any().meta({ description: 'The types and messages of the exceptions.' }),
      )
      .exactOptional(),
    Remote: z
      .intersection(
        NullableBooleanSchema,
        z.any().meta({ description: 'A flag that denotes a remote subsegment.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A collection of segments and corresponding subsegments associated to a trace summary fault error.',
  })

export type FaultRootCauseEntitySchema = z.infer<typeof FaultRootCauseEntitySchema>

export const FaultRootCauseEntityPathSchema = z.array(FaultRootCauseEntitySchema)

export type FaultRootCauseEntityPathSchema = z.infer<typeof FaultRootCauseEntityPathSchema>

export const FaultRootCauseServiceSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The service name.' }))
      .exactOptional(),
    Names: z
      .intersection(
        ServiceNamesSchema,
        z.any().meta({ description: 'A collection of associated service names.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The type associated to the service.' }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The account ID associated to the service.' }),
      )
      .exactOptional(),
    EntityPath: z
      .intersection(
        FaultRootCauseEntityPathSchema,
        z.any().meta({ description: 'The path of root cause entities found on the service. ' }),
      )
      .exactOptional(),
    Inferred: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description: 'A Boolean value indicating if the service is inferred from the trace.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A collection of fields identifying the services in a trace summary fault.',
  })

export type FaultRootCauseServiceSchema = z.infer<typeof FaultRootCauseServiceSchema>

export const FaultRootCauseServicesSchema = z.array(FaultRootCauseServiceSchema)

export type FaultRootCauseServicesSchema = z.infer<typeof FaultRootCauseServicesSchema>

export const FaultRootCauseSchema = z
  .object({
    Services: z
      .intersection(
        FaultRootCauseServicesSchema,
        z
          .any()
          .meta({
            description:
              'A list of corresponding services. A service identifies a segment and it contains a name, account ID, type, and inferred flag.',
          }),
      )
      .exactOptional(),
    ClientImpacting: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description: 'A flag that denotes that the root cause impacts the trace client.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The root cause information for a trace summary fault.' })

export type FaultRootCauseSchema = z.infer<typeof FaultRootCauseSchema>

export const FaultRootCausesSchema = z.array(FaultRootCauseSchema)

export type FaultRootCausesSchema = z.infer<typeof FaultRootCausesSchema>

export const ErrorRootCauseEntitySchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the entity.' }))
      .exactOptional(),
    Exceptions: z
      .intersection(
        RootCauseExceptionsSchema,
        z.any().meta({ description: 'The types and messages of the exceptions.' }),
      )
      .exactOptional(),
    Remote: z
      .intersection(
        NullableBooleanSchema,
        z.any().meta({ description: 'A flag that denotes a remote subsegment.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A collection of segments and corresponding subsegments associated to a trace summary error.',
  })

export type ErrorRootCauseEntitySchema = z.infer<typeof ErrorRootCauseEntitySchema>

export const ErrorRootCauseEntityPathSchema = z.array(ErrorRootCauseEntitySchema)

export type ErrorRootCauseEntityPathSchema = z.infer<typeof ErrorRootCauseEntityPathSchema>

export const ErrorRootCauseServiceSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The service name.' }))
      .exactOptional(),
    Names: z
      .intersection(
        ServiceNamesSchema,
        z.any().meta({ description: 'A collection of associated service names.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The type associated to the service.' }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The account ID associated to the service.' }),
      )
      .exactOptional(),
    EntityPath: z
      .intersection(
        ErrorRootCauseEntityPathSchema,
        z.any().meta({ description: 'The path of root cause entities found on the service. ' }),
      )
      .exactOptional(),
    Inferred: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description: 'A Boolean value indicating if the service is inferred from the trace.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A collection of fields identifying the services in a trace summary error.',
  })

export type ErrorRootCauseServiceSchema = z.infer<typeof ErrorRootCauseServiceSchema>

export const ErrorRootCauseServicesSchema = z.array(ErrorRootCauseServiceSchema)

export type ErrorRootCauseServicesSchema = z.infer<typeof ErrorRootCauseServicesSchema>

export const ErrorRootCauseSchema = z
  .object({
    Services: z
      .intersection(
        ErrorRootCauseServicesSchema,
        z
          .any()
          .meta({
            description:
              'A list of services corresponding to an error. A service identifies a segment and it contains a name, account ID, type, and inferred flag.',
          }),
      )
      .exactOptional(),
    ClientImpacting: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description: 'A flag that denotes that the root cause impacts the trace client.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The root cause of a trace summary error.' })

export type ErrorRootCauseSchema = z.infer<typeof ErrorRootCauseSchema>

export const ErrorRootCausesSchema = z.array(ErrorRootCauseSchema)

export type ErrorRootCausesSchema = z.infer<typeof ErrorRootCausesSchema>

export const ResponseTimeRootCauseEntitySchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the entity.' }))
      .exactOptional(),
    Coverage: z
      .intersection(
        NullableDoubleSchema,
        z.any().meta({ description: 'The type and messages of the exceptions.' }),
      )
      .exactOptional(),
    Remote: z
      .intersection(
        NullableBooleanSchema,
        z.any().meta({ description: 'A flag that denotes a remote subsegment.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A collection of segments and corresponding subsegments associated to a response time warning.',
  })

export type ResponseTimeRootCauseEntitySchema = z.infer<typeof ResponseTimeRootCauseEntitySchema>

export const ResponseTimeRootCauseEntityPathSchema = z.array(ResponseTimeRootCauseEntitySchema)

export type ResponseTimeRootCauseEntityPathSchema = z.infer<
  typeof ResponseTimeRootCauseEntityPathSchema
>

export const ResponseTimeRootCauseServiceSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The service name.' }))
      .exactOptional(),
    Names: z
      .intersection(
        ServiceNamesSchema,
        z.any().meta({ description: 'A collection of associated service names.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The type associated to the service.' }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The account ID associated to the service.' }),
      )
      .exactOptional(),
    EntityPath: z
      .intersection(
        ResponseTimeRootCauseEntityPathSchema,
        z.any().meta({ description: 'The path of root cause entities found on the service. ' }),
      )
      .exactOptional(),
    Inferred: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description: 'A Boolean value indicating if the service is inferred from the trace.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A collection of fields identifying the service in a response time warning.',
  })

export type ResponseTimeRootCauseServiceSchema = z.infer<typeof ResponseTimeRootCauseServiceSchema>

export const ResponseTimeRootCauseServicesSchema = z.array(ResponseTimeRootCauseServiceSchema)

export type ResponseTimeRootCauseServicesSchema = z.infer<
  typeof ResponseTimeRootCauseServicesSchema
>

export const ResponseTimeRootCauseSchema = z
  .object({
    Services: z
      .intersection(
        ResponseTimeRootCauseServicesSchema,
        z
          .any()
          .meta({
            description:
              'A list of corresponding services. A service identifies a segment and contains a name, account ID, type, and inferred flag.',
          }),
      )
      .exactOptional(),
    ClientImpacting: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description: 'A flag that denotes that the root cause impacts the trace client.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The root cause information for a response time warning.' })

export type ResponseTimeRootCauseSchema = z.infer<typeof ResponseTimeRootCauseSchema>

export const ResponseTimeRootCausesSchema = z.array(ResponseTimeRootCauseSchema)

export type ResponseTimeRootCausesSchema = z.infer<typeof ResponseTimeRootCausesSchema>

export const TraceSummarySchema = z
  .object({
    Id: z
      .intersection(
        TraceIdSchema,
        z
          .any()
          .meta({
            description:
              "The unique identifier for the request that generated the trace's segments and subsegments.",
          }),
      )
      .exactOptional(),
    Duration: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              'The length of time in seconds between the start time of the root segment and the end time of the last segment that completed.',
          }),
      )
      .exactOptional(),
    ResponseTime: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              'The length of time in seconds between the start and end times of the root segment. If the service performs work asynchronously, the response time measures the time before the response is sent to the user, while the duration measures the amount of time before the last traced activity completes.',
          }),
      )
      .exactOptional(),
    HasFault: z
      .intersection(
        NullableBooleanSchema,
        z.any().meta({ description: 'The root segment document has a 500 series error.' }),
      )
      .exactOptional(),
    HasError: z
      .intersection(
        NullableBooleanSchema,
        z.any().meta({ description: 'The root segment document has a 400 series error.' }),
      )
      .exactOptional(),
    HasThrottle: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description: 'One or more of the segment documents has a 429 throttling error.',
          }),
      )
      .exactOptional(),
    IsPartial: z
      .intersection(
        NullableBooleanSchema,
        z.any().meta({ description: 'One or more of the segment documents is in progress.' }),
      )
      .exactOptional(),
    Http: z
      .intersection(
        HttpSchema,
        z.any().meta({ description: 'Information about the HTTP request served by the trace.' }),
      )
      .exactOptional(),
    Annotations: z
      .intersection(
        AnnotationsSchema,
        z.any().meta({ description: "Annotations from the trace's segment documents." }),
      )
      .exactOptional(),
    Users: z
      .intersection(
        TraceUsersSchema,
        z.any().meta({ description: "Users from the trace's segment documents." }),
      )
      .exactOptional(),
    ServiceIds: z
      .intersection(
        ServiceIdsSchema,
        z.any().meta({ description: "Service IDs from the trace's segment documents." }),
      )
      .exactOptional(),
    ResourceARNs: z
      .intersection(
        TraceResourceARNsSchema,
        z
          .any()
          .meta({
            description:
              'A list of resource ARNs for any resource corresponding to the trace segments.',
          }),
      )
      .exactOptional(),
    InstanceIds: z
      .intersection(
        TraceInstanceIdsSchema,
        z
          .any()
          .meta({
            description:
              'A list of EC2 instance IDs for any instance corresponding to the trace segments.',
          }),
      )
      .exactOptional(),
    AvailabilityZones: z
      .intersection(
        TraceAvailabilityZonesSchema,
        z
          .any()
          .meta({
            description:
              'A list of Availability Zones for any zone corresponding to the trace segments.',
          }),
      )
      .exactOptional(),
    EntryPoint: z
      .intersection(ServiceIdSchema, z.any().meta({ description: 'The root of a trace.' }))
      .exactOptional(),
    FaultRootCauses: z
      .intersection(
        FaultRootCausesSchema,
        z
          .any()
          .meta({
            description:
              'A collection of FaultRootCause structures corresponding to the trace segments.',
          }),
      )
      .exactOptional(),
    ErrorRootCauses: z
      .intersection(
        ErrorRootCausesSchema,
        z
          .any()
          .meta({
            description:
              'A collection of ErrorRootCause structures corresponding to the trace segments.',
          }),
      )
      .exactOptional(),
    ResponseTimeRootCauses: z
      .intersection(
        ResponseTimeRootCausesSchema,
        z
          .any()
          .meta({
            description:
              'A collection of ResponseTimeRootCause structures corresponding to the trace segments.',
          }),
      )
      .exactOptional(),
    Revision: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The revision number of a trace.' }))
      .exactOptional(),
    MatchedEventTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The matched time stamp of a defined event.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Metadata generated from the segment documents in a trace.' })

export type TraceSummarySchema = z.infer<typeof TraceSummarySchema>

export const TraceSummaryListSchema = z.array(TraceSummarySchema)

export type TraceSummaryListSchema = z.infer<typeof TraceSummaryListSchema>

export const GetTraceSummariesResultSchema = z.object({
  TraceSummaries: z
    .intersection(
      TraceSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'Trace IDs and annotations for traces that were found in the specified time frame.',
        }),
    )
    .exactOptional(),
  ApproximateTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The start time of this page of results.' }),
    )
    .exactOptional(),
  TracesProcessedCount: z
    .intersection(
      NullableLongSchema,
      z
        .any()
        .meta({
          description:
            'The total number of traces processed, including traces that did not match the specified filter expression.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If the requested time frame contained more than one page of results, you can use this token to retrieve the next page. The first page contains the most recent results, closest to the end of the time frame.',
        }),
    )
    .exactOptional(),
})

export type GetTraceSummariesResultSchema = z.infer<typeof GetTraceSummariesResultSchema>

export const SamplingStrategyNameSchema = z.enum(['PartialScan', 'FixedRate'])

export type SamplingStrategyNameSchema = z.infer<typeof SamplingStrategyNameSchema>

export const PolicyNameSchema = z
  .string()
  .regex(/[\w+=,.@-]+/)
  .min(1)
  .max(128)

export type PolicyNameSchema = z.infer<typeof PolicyNameSchema>

export const PolicyDocumentSchema = z.string()

export type PolicyDocumentSchema = z.infer<typeof PolicyDocumentSchema>

export const PolicyRevisionIdSchema = z.string()

export type PolicyRevisionIdSchema = z.infer<typeof PolicyRevisionIdSchema>

export const ResourcePolicySchema = z
  .object({
    PolicyName: z
      .intersection(
        PolicyNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the resource policy. Must be unique within a specific Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    PolicyDocument: z
      .intersection(
        PolicyDocumentSchema,
        z
          .any()
          .meta({ description: 'The resource policy document, which can be up to 5kb in size.' }),
      )
      .exactOptional(),
    PolicyRevisionId: z
      .intersection(
        PolicyRevisionIdSchema,
        z
          .any()
          .meta({ description: 'Returns the current policy revision id for this policy name.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the policy was last updated, in Unix time seconds.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A resource policy grants one or more Amazon Web Services services and accounts permissions to access X-Ray. Each resource policy is associated with a specific Amazon Web Services account.',
  })

export type ResourcePolicySchema = z.infer<typeof ResourcePolicySchema>

export const ResourcePolicyListSchema = z.array(ResourcePolicySchema)

export type ResourcePolicyListSchema = z.infer<typeof ResourcePolicyListSchema>

export const ResourcePolicyNextTokenSchema = z.string().min(1).max(100)

export type ResourcePolicyNextTokenSchema = z.infer<typeof ResourcePolicyNextTokenSchema>

export const ListResourcePoliciesResultSchema = z.object({
  ResourcePolicies: z
    .intersection(
      ResourcePolicyListSchema,
      z
        .any()
        .meta({
          description: 'The list of resource policies in the target Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      ResourcePolicyNextTokenSchema,
      z.any().meta({ description: 'Pagination token. Not currently supported.' }),
    )
    .exactOptional(),
})

export type ListResourcePoliciesResultSchema = z.infer<typeof ListResourcePoliciesResultSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(200)

export type TagListSchema = z.infer<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of tags, as key and value pairs, that is associated with the specified X-Ray group or sampling rule.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token. If multiple pages of results are returned, use the <code>NextToken</code> value returned with the current page of results to get the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponseSchema = z.infer<typeof ListTagsForResourceResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const PutEncryptionConfigResultSchema = z.object({
  EncryptionConfig: z
    .intersection(
      EncryptionConfigSchema,
      z.any().meta({ description: 'The new encryption configuration.' }),
    )
    .exactOptional(),
})

export type PutEncryptionConfigResultSchema = z.infer<typeof PutEncryptionConfigResultSchema>

export const PutResourcePolicyResultSchema = z.object({
  ResourcePolicy: z
    .intersection(
      ResourcePolicySchema,
      z
        .any()
        .meta({
          description:
            'The resource policy document, as provided in the <code>PutResourcePolicyRequest</code>.',
        }),
    )
    .exactOptional(),
})

export type PutResourcePolicyResultSchema = z.infer<typeof PutResourcePolicyResultSchema>

export const MalformedPolicyDocumentExceptionSchema = z.any()

export type MalformedPolicyDocumentExceptionSchema = z.infer<
  typeof MalformedPolicyDocumentExceptionSchema
>

export const LockoutPreventionExceptionSchema = z.any()

export type LockoutPreventionExceptionSchema = z.infer<typeof LockoutPreventionExceptionSchema>

export const PolicySizeLimitExceededExceptionSchema = z.any()

export type PolicySizeLimitExceededExceptionSchema = z.infer<
  typeof PolicySizeLimitExceededExceptionSchema
>

export const PolicyCountLimitExceededExceptionSchema = z.any()

export type PolicyCountLimitExceededExceptionSchema = z.infer<
  typeof PolicyCountLimitExceededExceptionSchema
>

export const PutTelemetryRecordsResultSchema = z.object({})

export type PutTelemetryRecordsResultSchema = z.infer<typeof PutTelemetryRecordsResultSchema>

export const BackendConnectionErrorsSchema = z
  .object({
    TimeoutCount: z
      .intersection(NullableIntegerSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    ConnectionRefusedCount: z
      .intersection(NullableIntegerSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    HTTPCode4XXCount: z
      .intersection(NullableIntegerSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    HTTPCode5XXCount: z
      .intersection(NullableIntegerSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    UnknownHostCount: z
      .intersection(NullableIntegerSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    OtherCount: z
      .intersection(NullableIntegerSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type BackendConnectionErrorsSchema = z.infer<typeof BackendConnectionErrorsSchema>

export const TelemetryRecordSchema = z
  .object({
    Timestamp: z.intersection(TimestampSchema, z.any().meta({ description: '<p/>' })),
    SegmentsReceivedCount: z
      .intersection(NullableIntegerSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    SegmentsSentCount: z
      .intersection(NullableIntegerSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    SegmentsSpilloverCount: z
      .intersection(NullableIntegerSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    SegmentsRejectedCount: z
      .intersection(NullableIntegerSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    BackendConnectionErrors: z
      .intersection(BackendConnectionErrorsSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type TelemetryRecordSchema = z.infer<typeof TelemetryRecordSchema>

export const UnprocessedTraceSegmentSchema = z
  .object({
    Id: z
      .intersection(StringSchema, z.any().meta({ description: "The segment's ID." }))
      .exactOptional(),
    ErrorCode: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The error that caused processing to fail.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(StringSchema, z.any().meta({ description: 'The error message.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a segment that failed processing.' })

export type UnprocessedTraceSegmentSchema = z.infer<typeof UnprocessedTraceSegmentSchema>

export const UnprocessedTraceSegmentListSchema = z.array(UnprocessedTraceSegmentSchema)

export type UnprocessedTraceSegmentListSchema = z.infer<typeof UnprocessedTraceSegmentListSchema>

export const PutTraceSegmentsResultSchema = z.object({
  UnprocessedTraceSegments: z
    .intersection(
      UnprocessedTraceSegmentListSchema,
      z.any().meta({ description: 'Segments that failed processing.' }),
    )
    .exactOptional(),
})

export type PutTraceSegmentsResultSchema = z.infer<typeof PutTraceSegmentsResultSchema>

export const TraceSegmentDocumentSchema = z.string()

export type TraceSegmentDocumentSchema = z.infer<typeof TraceSegmentDocumentSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponseSchema = z.infer<typeof TagResourceResponseSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsExceptionSchema = z.infer<typeof TooManyTagsExceptionSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponseSchema = z.infer<typeof UntagResourceResponseSchema>

export const UpdateGroupResultSchema = z.object({
  Group: z
    .intersection(
      GroupSchema,
      z
        .any()
        .meta({
          description:
            'The group that was updated. Contains the name of the group that was updated, the ARN of the group that was updated, the updated filter expression, and the updated insight configuration assigned to the group.',
        }),
    )
    .exactOptional(),
})

export type UpdateGroupResultSchema = z.infer<typeof UpdateGroupResultSchema>

export const UpdateSamplingRuleResultSchema = z.object({
  SamplingRuleRecord: z
    .intersection(
      SamplingRuleRecordSchema,
      z.any().meta({ description: 'The updated rule definition and metadata.' }),
    )
    .exactOptional(),
})

export type UpdateSamplingRuleResultSchema = z.infer<typeof UpdateSamplingRuleResultSchema>

export const AmazonResourceNameSchema = z.string().min(1).max(1011)

export type AmazonResourceNameSchema = z.infer<typeof AmazonResourceNameSchema>

export const AnnotationKeySchema = z.string()

export type AnnotationKeySchema = z.infer<typeof AnnotationKeySchema>

export const AttributeKeySchema = z.string().min(1).max(32)

export type AttributeKeySchema = z.infer<typeof AttributeKeySchema>

export const TraceIdListSchema = z.array(TraceIdSchema)

export type TraceIdListSchema = z.infer<typeof TraceIdListSchema>

export const BatchGetTracesRequestSchema = z.object({
  TraceIds: z.intersection(
    TraceIdListSchema,
    z
      .any()
      .meta({ description: 'Specify the trace IDs of requests for which to retrieve segments.' }),
  ),
  NextToken: z
    .intersection(StringSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type BatchGetTracesRequestSchema = z.infer<typeof BatchGetTracesRequestSchema>

export const FilterExpressionSchema = z.string()

export type FilterExpressionSchema = z.infer<typeof FilterExpressionSchema>

export const CreateGroupRequestSchema = z.object({
  GroupName: z.intersection(
    GroupNameSchema,
    z
      .any()
      .meta({
        description:
          'The case-sensitive name of the new group. Default is a reserved name and names must be unique.',
      }),
  ),
  FilterExpression: z
    .intersection(
      FilterExpressionSchema,
      z
        .any()
        .meta({ description: 'The filter expression defining criteria by which to group traces.' }),
    )
    .exactOptional(),
  InsightsConfiguration: z
    .intersection(
      InsightsConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>The structure containing configurations related to insights.</p> <ul> <li> <p>The InsightsEnabled boolean can be set to true to enable insights for the new group or false to disable insights for the new group.</p> </li> <li> <p>The NotificationsEnabled boolean can be set to true to enable insights notifications for the new group. Notifications may only be enabled on a group with InsightsEnabled set to true.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray group. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateGroupRequestSchema = z.infer<typeof CreateGroupRequestSchema>

export const CreateSamplingRuleRequestSchema = z.object({
  SamplingRule: z.intersection(
    SamplingRuleSchema,
    z.any().meta({ description: 'The rule definition.' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateSamplingRuleRequestSchema = z.infer<typeof CreateSamplingRuleRequestSchema>

export const DeleteGroupRequestSchema = z.object({
  GroupName: z
    .intersection(
      GroupNameSchema,
      z.any().meta({ description: 'The case-sensitive name of the group.' }),
    )
    .exactOptional(),
  GroupARN: z
    .intersection(
      GroupARNSchema,
      z.any().meta({ description: 'The ARN of the group that was generated on creation.' }),
    )
    .exactOptional(),
})

export type DeleteGroupRequestSchema = z.infer<typeof DeleteGroupRequestSchema>

export const DeleteResourcePolicyRequestSchema = z.object({
  PolicyName: z.intersection(
    PolicyNameSchema,
    z.any().meta({ description: 'The name of the resource policy to delete.' }),
  ),
  PolicyRevisionId: z
    .intersection(
      PolicyRevisionIdSchema,
      z
        .any()
        .meta({
          description:
            'Specifies a specific policy revision to delete. Provide a <code>PolicyRevisionId</code> to ensure an atomic delete operation. If the provided revision id does not match the latest policy revision id, an <code>InvalidPolicyRevisionIdException</code> exception is returned. ',
        }),
    )
    .exactOptional(),
})

export type DeleteResourcePolicyRequestSchema = z.infer<typeof DeleteResourcePolicyRequestSchema>

export const DeleteSamplingRuleRequestSchema = z.object({
  RuleName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
        }),
    )
    .exactOptional(),
  RuleARN: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
        }),
    )
    .exactOptional(),
})

export type DeleteSamplingRuleRequestSchema = z.infer<typeof DeleteSamplingRuleRequestSchema>

export const EC2InstanceIdSchema = z.string().max(20)

export type EC2InstanceIdSchema = z.infer<typeof EC2InstanceIdSchema>

export const EncryptionKeyIdSchema = z.string().min(1).max(3000)

export type EncryptionKeyIdSchema = z.infer<typeof EncryptionKeyIdSchema>

export const EntitySelectorExpressionSchema = z.string().min(1).max(500)

export type EntitySelectorExpressionSchema = z.infer<typeof EntitySelectorExpressionSchema>

export const GetEncryptionConfigRequestSchema = z.object({})

export type GetEncryptionConfigRequestSchema = z.infer<typeof GetEncryptionConfigRequestSchema>

export const GetGroupRequestSchema = z.object({
  GroupName: z
    .intersection(
      GroupNameSchema,
      z.any().meta({ description: 'The case-sensitive name of the group.' }),
    )
    .exactOptional(),
  GroupARN: z
    .intersection(
      GroupARNSchema,
      z.any().meta({ description: 'The ARN of the group that was generated on creation.' }),
    )
    .exactOptional(),
})

export type GetGroupRequestSchema = z.infer<typeof GetGroupRequestSchema>

export const GetGroupsNextTokenSchema = z.string().min(1).max(100)

export type GetGroupsNextTokenSchema = z.infer<typeof GetGroupsNextTokenSchema>

export const GetGroupsRequestSchema = z.object({
  NextToken: z
    .intersection(GetGroupsNextTokenSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type GetGroupsRequestSchema = z.infer<typeof GetGroupsRequestSchema>

export const GetInsightEventsMaxResultsSchema = z.int().min(1).max(50)

export type GetInsightEventsMaxResultsSchema = z.infer<typeof GetInsightEventsMaxResultsSchema>

export const GetInsightEventsRequestSchema = z.object({
  InsightId: z.intersection(
    InsightIdSchema,
    z
      .any()
      .meta({
        description:
          "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
      }),
  ),
  MaxResults: z
    .intersection(
      GetInsightEventsMaxResultsSchema,
      z.any().meta({ description: 'Used to retrieve at most the specified value of events.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'Specify the pagination token returned by a previous request to retrieve the next page of events. ',
        }),
    )
    .exactOptional(),
})

export type GetInsightEventsRequestSchema = z.infer<typeof GetInsightEventsRequestSchema>

export const GetInsightImpactGraphRequestSchema = z.object({
  InsightId: z.intersection(
    InsightIdSchema,
    z
      .any()
      .meta({
        description:
          "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
      }),
  ),
  StartTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          "The estimated start time of the insight, in Unix time seconds. The StartTime is inclusive of the value provided and can't be more than 30 days old.",
      }),
  ),
  EndTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          "The estimated end time of the insight, in Unix time seconds. The EndTime is exclusive of the value provided. The time range between the start time and end time can't be more than six hours. ",
      }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'Specify the pagination token returned by a previous request to retrieve the next page of results. ',
        }),
    )
    .exactOptional(),
})

export type GetInsightImpactGraphRequestSchema = z.infer<typeof GetInsightImpactGraphRequestSchema>

export const GetInsightRequestSchema = z.object({
  InsightId: z.intersection(
    InsightIdSchema,
    z
      .any()
      .meta({
        description:
          "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
      }),
  ),
})

export type GetInsightRequestSchema = z.infer<typeof GetInsightRequestSchema>

export const GetInsightSummariesMaxResultsSchema = z.int().min(1).max(100)

export type GetInsightSummariesMaxResultsSchema = z.infer<
  typeof GetInsightSummariesMaxResultsSchema
>

export const InsightStateListSchema = z.array(InsightStateSchema).min(0).max(1)

export type InsightStateListSchema = z.infer<typeof InsightStateListSchema>

export const GetInsightSummariesRequestSchema = z.object({
  States: z
    .intersection(
      InsightStateListSchema,
      z.any().meta({ description: 'The list of insight states. ' }),
    )
    .exactOptional(),
  GroupARN: z
    .intersection(
      GroupARNSchema,
      z
        .any()
        .meta({
          description:
            "The Amazon Resource Name (ARN) of the group. Required if the GroupName isn't provided.",
        }),
    )
    .exactOptional(),
  GroupName: z
    .intersection(
      GroupNameSchema,
      z
        .any()
        .meta({ description: "The name of the group. Required if the GroupARN isn't provided." }),
    )
    .exactOptional(),
  StartTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          "The beginning of the time frame in which the insights started. The start time can't be more than 30 days old.",
      }),
  ),
  EndTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          "The end of the time frame in which the insights ended. The end time can't be more than 30 days old.",
      }),
  ),
  MaxResults: z
    .intersection(
      GetInsightSummariesMaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to display.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(TokenSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type GetInsightSummariesRequestSchema = z.infer<typeof GetInsightSummariesRequestSchema>

export const GetSamplingRulesRequestSchema = z.object({
  NextToken: z
    .intersection(StringSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type GetSamplingRulesRequestSchema = z.infer<typeof GetSamplingRulesRequestSchema>

export const GetSamplingStatisticSummariesRequestSchema = z.object({
  NextToken: z
    .intersection(StringSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type GetSamplingStatisticSummariesRequestSchema = z.infer<
  typeof GetSamplingStatisticSummariesRequestSchema
>

export const SamplingStatisticsDocumentListSchema = z
  .array(SamplingStatisticsDocumentSchema)
  .max(25)

export type SamplingStatisticsDocumentListSchema = z.infer<
  typeof SamplingStatisticsDocumentListSchema
>

export const GetSamplingTargetsRequestSchema = z.object({
  SamplingStatisticsDocuments: z.intersection(
    SamplingStatisticsDocumentListSchema,
    z
      .any()
      .meta({
        description: 'Information about rules that the service is using to sample requests.',
      }),
  ),
})

export type GetSamplingTargetsRequestSchema = z.infer<typeof GetSamplingTargetsRequestSchema>

export const GetServiceGraphRequestSchema = z.object({
  StartTime: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The start of the time frame for which to generate a graph.' }),
  ),
  EndTime: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The end of the timeframe for which to generate a graph.' }),
  ),
  GroupName: z
    .intersection(
      GroupNameSchema,
      z
        .any()
        .meta({ description: 'The name of a group based on which you want to generate a graph.' }),
    )
    .exactOptional(),
  GroupARN: z
    .intersection(
      GroupARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of a group based on which you want to generate a graph.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(StringSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type GetServiceGraphRequestSchema = z.infer<typeof GetServiceGraphRequestSchema>

export const GetTimeSeriesServiceStatisticsRequestSchema = z.object({
  StartTime: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The start of the time frame for which to aggregate statistics.' }),
  ),
  EndTime: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The end of the time frame for which to aggregate statistics.' }),
  ),
  GroupName: z
    .intersection(
      GroupNameSchema,
      z
        .any()
        .meta({
          description: 'The case-sensitive name of the group for which to pull statistics from.',
        }),
    )
    .exactOptional(),
  GroupARN: z
    .intersection(
      GroupARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the group for which to pull statistics from.',
        }),
    )
    .exactOptional(),
  EntitySelectorExpression: z
    .intersection(
      EntitySelectorExpressionSchema,
      z
        .any()
        .meta({
          description:
            'A filter expression defining entities that will be aggregated for statistics. Supports ID, service, and edge functions. If no selector expression is specified, edge statistics are returned. ',
        }),
    )
    .exactOptional(),
  Period: z
    .intersection(
      NullableIntegerSchema,
      z.any().meta({ description: 'Aggregation period in seconds.' }),
    )
    .exactOptional(),
  ForecastStatistics: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({
          description:
            'The forecasted high and low fault count values. Forecast enabled requests require the EntitySelectorExpression ID be provided.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(StringSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type GetTimeSeriesServiceStatisticsRequestSchema = z.infer<
  typeof GetTimeSeriesServiceStatisticsRequestSchema
>

export const GetTraceGraphRequestSchema = z.object({
  TraceIds: z.intersection(
    TraceIdListSchema,
    z.any().meta({ description: 'Trace IDs of requests for which to generate a service graph.' }),
  ),
  NextToken: z
    .intersection(StringSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type GetTraceGraphRequestSchema = z.infer<typeof GetTraceGraphRequestSchema>

export const TimeRangeTypeSchema = z.enum(['TraceId', 'Event'])

export type TimeRangeTypeSchema = z.infer<typeof TimeRangeTypeSchema>

export const SamplingStrategySchema = z
  .object({
    Name: z
      .intersection(
        SamplingStrategyNameSchema,
        z.any().meta({ description: 'The name of a sampling rule.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        NullableDoubleSchema,
        z.any().meta({ description: 'The value of a sampling rule.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The name and value of a sampling rule to apply to a trace summary.' })

export type SamplingStrategySchema = z.infer<typeof SamplingStrategySchema>

export const GetTraceSummariesRequestSchema = z.object({
  StartTime: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The start of the time frame for which to retrieve traces.' }),
  ),
  EndTime: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The end of the time frame for which to retrieve traces.' }),
  ),
  TimeRangeType: z
    .intersection(
      TimeRangeTypeSchema,
      z
        .any()
        .meta({
          description:
            'A parameter to indicate whether to query trace summaries by TraceId or Event time.',
        }),
    )
    .exactOptional(),
  Sampling: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({
          description:
            'Set to <code>true</code> to get summaries for only a subset of available traces.',
        }),
    )
    .exactOptional(),
  SamplingStrategy: z
    .intersection(
      SamplingStrategySchema,
      z
        .any()
        .meta({
          description:
            'A parameter to indicate whether to enable sampling on trace summaries. Input parameters are Name and Value.',
        }),
    )
    .exactOptional(),
  FilterExpression: z
    .intersection(
      FilterExpressionSchema,
      z
        .any()
        .meta({
          description:
            'Specify a filter expression to retrieve trace summaries for services or requests that meet certain requirements.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specify the pagination token returned by a previous request to retrieve the next page of results.',
        }),
    )
    .exactOptional(),
})

export type GetTraceSummariesRequestSchema = z.infer<typeof GetTraceSummariesRequestSchema>

export const HostnameSchema = z.string().max(255)

export type HostnameSchema = z.infer<typeof HostnameSchema>

export const ListResourcePoliciesRequestSchema = z.object({
  NextToken: z
    .intersection(
      ResourcePolicyNextTokenSchema,
      z.any().meta({ description: 'Not currently supported.' }),
    )
    .exactOptional(),
})

export type ListResourcePoliciesRequestSchema = z.infer<typeof ListResourcePoliciesRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.',
      }),
  ),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A pagination token. If multiple pages of results are returned, use the <code>NextToken</code> value returned with the current page of results as the value of this parameter to get the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceRequestSchema = z.infer<typeof ListTagsForResourceRequestSchema>

export const PutEncryptionConfigRequestSchema = z.object({
  KeyId: z
    .intersection(
      EncryptionKeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>An Amazon Web Services KMS key in one of the following formats:</p> <ul> <li> <p> <b>Alias</b> - The name of the key. For example, <code>alias/MyKey</code>.</p> </li> <li> <p> <b>Key ID</b> - The KMS key ID of the key. For example, <code>ae4aa6d49-a4d8-9df9-a475-4ff6d7898456</code>. Amazon Web Services X-Ray does not support asymmetric KMS keys.</p> </li> <li> <p> <b>ARN</b> - The full Amazon Resource Name of the key ID or alias. For example, <code>arn:aws:kms:us-east-2:123456789012:key/ae4aa6d49-a4d8-9df9-a475-4ff6d7898456</code>. Use this format to specify a key in a different account.</p> </li> </ul> <p>Omit this key if you set <code>Type</code> to <code>NONE</code>.</p>',
        }),
    )
    .exactOptional(),
  Type: z.intersection(
    EncryptionTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of encryption. Set to <code>KMS</code> to use your own key for encryption. Set to <code>NONE</code> for default encryption.',
      }),
  ),
})

export type PutEncryptionConfigRequestSchema = z.infer<typeof PutEncryptionConfigRequestSchema>

export const PutResourcePolicyRequestSchema = z.object({
  PolicyName: z.intersection(
    PolicyNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the resource policy. Must be unique within a specific Amazon Web Services account.',
      }),
  ),
  PolicyDocument: z.intersection(
    PolicyDocumentSchema,
    z.any().meta({ description: 'The resource policy document, which can be up to 5kb in size.' }),
  ),
  PolicyRevisionId: z
    .intersection(
      PolicyRevisionIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a specific policy revision, to ensure an atomic create operation. By default the resource policy is created if it does not exist, or updated with an incremented revision id. The revision id is unique to each policy in the account.</p> <p>If the policy revision id does not match the latest revision id, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception. You can also provide a <code>PolicyRevisionId</code> of 0. In this case, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception if a resource policy with the same name already exists. </p>',
        }),
    )
    .exactOptional(),
  BypassPolicyLockoutCheck: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>A flag to indicate whether to bypass the resource policy lockout safety check.</p> <important> <p>Setting this value to true increases the risk that the policy becomes unmanageable. Do not set this value to true indiscriminately.</p> </important> <p>Use this parameter only when you include a policy in the request and you intend to prevent the principal that is making the request from making a subsequent <code>PutResourcePolicy</code> request.</p> <p>The default value is false.</p>',
        }),
    )
    .exactOptional(),
})

export type PutResourcePolicyRequestSchema = z.infer<typeof PutResourcePolicyRequestSchema>

export const TelemetryRecordListSchema = z.array(TelemetryRecordSchema)

export type TelemetryRecordListSchema = z.infer<typeof TelemetryRecordListSchema>

export const PutTelemetryRecordsRequestSchema = z.object({
  TelemetryRecords: z.intersection(
    TelemetryRecordListSchema,
    z.any().meta({ description: '<p/>' }),
  ),
  EC2InstanceId: z
    .intersection(EC2InstanceIdSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
  Hostname: z.intersection(HostnameSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
  ResourceARN: z
    .intersection(ResourceARNSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
})

export type PutTelemetryRecordsRequestSchema = z.infer<typeof PutTelemetryRecordsRequestSchema>

export const TraceSegmentDocumentListSchema = z.array(TraceSegmentDocumentSchema)

export type TraceSegmentDocumentListSchema = z.infer<typeof TraceSegmentDocumentListSchema>

export const PutTraceSegmentsRequestSchema = z.object({
  TraceSegmentDocuments: z.intersection(
    TraceSegmentDocumentListSchema,
    z
      .any()
      .meta({
        description:
          'A string containing a JSON document defining one or more segments or subsegments.',
      }),
  ),
})

export type PutTraceSegmentsRequestSchema = z.infer<typeof PutTraceSegmentsRequestSchema>

export const SamplingRuleUpdateSchema = z
  .object({
    RuleName: z
      .intersection(
        RuleNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
          }),
      )
      .exactOptional(),
    RuleARN: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
          }),
      )
      .exactOptional(),
    ResourceARN: z
      .intersection(
        ResourceARNSchema,
        z
          .any()
          .meta({
            description:
              'Matches the ARN of the Amazon Web Services resource on which the service runs.',
          }),
      )
      .exactOptional(),
    Priority: z
      .intersection(
        NullableIntegerSchema,
        z.any().meta({ description: 'The priority of the sampling rule.' }),
      )
      .exactOptional(),
    FixedRate: z
      .intersection(
        NullableDoubleSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of matching requests to instrument, after the reservoir is exhausted.',
          }),
      )
      .exactOptional(),
    ReservoirSize: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.',
          }),
      )
      .exactOptional(),
    Host: z
      .intersection(
        HostSchema,
        z.any().meta({ description: 'Matches the hostname from a request URL.' }),
      )
      .exactOptional(),
    ServiceName: z
      .intersection(
        ServiceNameSchema,
        z
          .any()
          .meta({
            description:
              'Matches the <code>name</code> that the service uses to identify itself in segments.',
          }),
      )
      .exactOptional(),
    ServiceType: z
      .intersection(
        ServiceTypeSchema,
        z
          .any()
          .meta({
            description:
              'Matches the <code>origin</code> that the service uses to identify its type in segments.',
          }),
      )
      .exactOptional(),
    HTTPMethod: z
      .intersection(
        HTTPMethodSchema,
        z.any().meta({ description: 'Matches the HTTP method of a request.' }),
      )
      .exactOptional(),
    URLPath: z
      .intersection(
        URLPathSchema,
        z.any().meta({ description: 'Matches the path from a request URL.' }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        AttributeMapSchema,
        z.any().meta({ description: 'Matches attributes derived from the request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "A document specifying changes to a sampling rule's configuration." })

export type SamplingRuleUpdateSchema = z.infer<typeof SamplingRuleUpdateSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200)

export type TagKeyListSchema = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray group or sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use. You cannot edit or delete system tags.</p> </li> </ul>',
      }),
  ),
})

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z
      .any()
      .meta({
        description:
          'Keys for one or more tags that you want to remove from an X-Ray group or sampling rule.',
      }),
  ),
})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>

export const UpdateGroupRequestSchema = z.object({
  GroupName: z
    .intersection(
      GroupNameSchema,
      z.any().meta({ description: 'The case-sensitive name of the group.' }),
    )
    .exactOptional(),
  GroupARN: z
    .intersection(
      GroupARNSchema,
      z.any().meta({ description: 'The ARN that was generated upon creation.' }),
    )
    .exactOptional(),
  FilterExpression: z
    .intersection(
      FilterExpressionSchema,
      z
        .any()
        .meta({
          description: 'The updated filter expression defining criteria by which to group traces.',
        }),
    )
    .exactOptional(),
  InsightsConfiguration: z
    .intersection(
      InsightsConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>The structure containing configurations related to insights.</p> <ul> <li> <p>The InsightsEnabled boolean can be set to true to enable insights for the group or false to disable insights for the group.</p> </li> <li> <p>The NotificationsEnabled boolean can be set to true to enable insights notifications for the group. Notifications can only be enabled on a group with InsightsEnabled set to true.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type UpdateGroupRequestSchema = z.infer<typeof UpdateGroupRequestSchema>

export const UpdateSamplingRuleRequestSchema = z.object({
  SamplingRuleUpdate: z.intersection(
    SamplingRuleUpdateSchema,
    z.any().meta({ description: 'The rule and fields to change.' }),
  ),
})

export type UpdateSamplingRuleRequestSchema = z.infer<typeof UpdateSamplingRuleRequestSchema>
