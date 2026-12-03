import * as v from 'valibot'

export const AssociateServiceQuotaTemplateResponseSchema = v.partial(v.object({}))

export type AssociateServiceQuotaTemplateResponseSchema = v.InferOutput<
  typeof AssociateServiceQuotaTemplateResponseSchema
>

export const AssociateServiceQuotaTemplateRequestSchema = v.partial(v.object({}))

export type AssociateServiceQuotaTemplateRequestSchema = v.InferOutput<
  typeof AssociateServiceQuotaTemplateRequestSchema
>

export const DependencyAccessDeniedExceptionSchema = v.any()

export type DependencyAccessDeniedExceptionSchema = v.InferOutput<
  typeof DependencyAccessDeniedExceptionSchema
>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedExceptionSchema = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ServiceExceptionSchema = v.any()

export type ServiceExceptionSchema = v.InferOutput<typeof ServiceExceptionSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsExceptionSchema = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const AWSServiceAccessNotEnabledExceptionSchema = v.any()

export type AWSServiceAccessNotEnabledExceptionSchema = v.InferOutput<
  typeof AWSServiceAccessNotEnabledExceptionSchema
>

export const OrganizationNotInAllFeaturesModeExceptionSchema = v.any()

export type OrganizationNotInAllFeaturesModeExceptionSchema = v.InferOutput<
  typeof OrganizationNotInAllFeaturesModeExceptionSchema
>

export const TemplatesNotAvailableInRegionExceptionSchema = v.any()

export type TemplatesNotAvailableInRegionExceptionSchema = v.InferOutput<
  typeof TemplatesNotAvailableInRegionExceptionSchema
>

export const NoAvailableOrganizationExceptionSchema = v.any()

export type NoAvailableOrganizationExceptionSchema = v.InferOutput<
  typeof NoAvailableOrganizationExceptionSchema
>

export const DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema = v.partial(v.object({}))

export type DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema = v.InferOutput<
  typeof DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema
>

export const ServiceCodeSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z][a-zA-Z0-9-]{1,63}/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type ServiceCodeSchema = v.InferOutput<typeof ServiceCodeSchema>

export const QuotaCodeSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z][a-zA-Z0-9-]{1,128}/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type QuotaCodeSchema = v.InferOutput<typeof QuotaCodeSchema>

export const AwsRegionSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z][a-zA-Z0-9-]{1,128}/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type AwsRegionSchema = v.InferOutput<typeof AwsRegionSchema>

export const DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema = v.object({
  ServiceCode: v.intersect([
    ServiceCodeSchema,
    v.pipe(v.any(), v.description('The service identifier.')),
  ]),
  QuotaCode: v.intersect([
    QuotaCodeSchema,
    v.pipe(v.any(), v.description('The quota identifier.')),
  ]),
  AwsRegion: v.intersect([AwsRegionSchema, v.pipe(v.any(), v.description('The AWS Region.'))]),
})

export type DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema = v.InferOutput<
  typeof DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema
>

export const NoSuchResourceExceptionSchema = v.any()

export type NoSuchResourceExceptionSchema = v.InferOutput<typeof NoSuchResourceExceptionSchema>

export const IllegalArgumentExceptionSchema = v.any()

export type IllegalArgumentExceptionSchema = v.InferOutput<typeof IllegalArgumentExceptionSchema>

export const DisassociateServiceQuotaTemplateResponseSchema = v.partial(v.object({}))

export type DisassociateServiceQuotaTemplateResponseSchema = v.InferOutput<
  typeof DisassociateServiceQuotaTemplateResponseSchema
>

export const DisassociateServiceQuotaTemplateRequestSchema = v.partial(v.object({}))

export type DisassociateServiceQuotaTemplateRequestSchema = v.InferOutput<
  typeof DisassociateServiceQuotaTemplateRequestSchema
>

export const ServiceQuotaTemplateNotInUseExceptionSchema = v.any()

export type ServiceQuotaTemplateNotInUseExceptionSchema = v.InferOutput<
  typeof ServiceQuotaTemplateNotInUseExceptionSchema
>

export const ServiceNameSchema = v.string()

export type ServiceNameSchema = v.InferOutput<typeof ServiceNameSchema>

export const QuotaArnSchema = v.string()

export type QuotaArnSchema = v.InferOutput<typeof QuotaArnSchema>

export const QuotaNameSchema = v.string()

export type QuotaNameSchema = v.InferOutput<typeof QuotaNameSchema>

export const QuotaValueSchema = v.pipe(v.number(), v.minValue(0), v.maxValue(10000000000))

export type QuotaValueSchema = v.InferOutput<typeof QuotaValueSchema>

export const QuotaUnitSchema = v.string()

export type QuotaUnitSchema = v.InferOutput<typeof QuotaUnitSchema>

export const QuotaAdjustableSchema = v.boolean()

export type QuotaAdjustableSchema = v.InferOutput<typeof QuotaAdjustableSchema>

export const GlobalQuotaSchema = v.boolean()

export type GlobalQuotaSchema = v.InferOutput<typeof GlobalQuotaSchema>

export const QuotaMetricNamespaceSchema = v.string()

export type QuotaMetricNamespaceSchema = v.InferOutput<typeof QuotaMetricNamespaceSchema>

export const QuotaMetricNameSchema = v.string()

export type QuotaMetricNameSchema = v.InferOutput<typeof QuotaMetricNameSchema>

export const MetricDimensionValueSchema = v.string()

export type MetricDimensionValueSchema = v.InferOutput<typeof MetricDimensionValueSchema>

export const MetricDimensionsMapDefinitionSchema = v.record(v.string(), MetricDimensionValueSchema)

export type MetricDimensionsMapDefinitionSchema = v.InferOutput<
  typeof MetricDimensionsMapDefinitionSchema
>

export const StatisticSchema = v.pipe(
  v.string(),
  v.regex(/(Sum|Maximum)/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type StatisticSchema = v.InferOutput<typeof StatisticSchema>

export const MetricInfoSchema = v.pipe(
  v.partial(
    v.object({
      MetricNamespace: v.intersect([
        QuotaMetricNamespaceSchema,
        v.pipe(v.any(), v.description('The namespace of the metric.')),
      ]),
      MetricName: v.intersect([
        QuotaMetricNameSchema,
        v.pipe(v.any(), v.description('The name of the metric.')),
      ]),
      MetricDimensions: v.intersect([
        MetricDimensionsMapDefinitionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metric dimension. This is a name/value pair that is part of the identity of a metric.',
          ),
        ),
      ]),
      MetricStatisticRecommendation: v.intersect([
        StatisticSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metric statistic that we recommend you use when determining quota usage.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the CloudWatch metric that reflects quota usage.'),
)

export type MetricInfoSchema = v.InferOutput<typeof MetricInfoSchema>

export const PeriodValueSchema = v.pipe(v.number(), v.integer())

export type PeriodValueSchema = v.InferOutput<typeof PeriodValueSchema>

export const PeriodUnitSchema = v.picklist([
  'MICROSECOND',
  'MILLISECOND',
  'SECOND',
  'MINUTE',
  'HOUR',
  'DAY',
  'WEEK',
])

export type PeriodUnitSchema = v.InferOutput<typeof PeriodUnitSchema>

export const QuotaPeriodSchema = v.pipe(
  v.partial(
    v.object({
      PeriodValue: v.intersect([PeriodValueSchema, v.pipe(v.any(), v.description('The value.'))]),
      PeriodUnit: v.intersect([PeriodUnitSchema, v.pipe(v.any(), v.description('The time unit.'))]),
    }),
  ),
  v.description('Information about the quota period.'),
)

export type QuotaPeriodSchema = v.InferOutput<typeof QuotaPeriodSchema>

export const ErrorCodeSchema = v.picklist([
  'DEPENDENCY_ACCESS_DENIED_ERROR',
  'DEPENDENCY_THROTTLING_ERROR',
  'DEPENDENCY_SERVICE_ERROR',
  'SERVICE_QUOTA_NOT_AVAILABLE_ERROR',
])

export type ErrorCodeSchema = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorMessageSchema = v.string()

export type ErrorMessageSchema = v.InferOutput<typeof ErrorMessageSchema>

export const ErrorReasonSchema = v.pipe(
  v.partial(
    v.object({
      ErrorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Service Quotas returns the following error values:</p> <ul> <li> <p> <code>DEPENDENCY_ACCESS_DENIED_ERROR</code> - The caller does not have the required permissions to complete the action. To resolve the error, you must have permission to access the service or quota.</p> </li> <li> <p> <code>DEPENDENCY_THROTTLING_ERROR</code> - The service is throttling Service Quotas.</p> </li> <li> <p> <code>DEPENDENCY_SERVICE_ERROR</code> - The service is not available.</p> </li> <li> <p> <code>SERVICE_QUOTA_NOT_AVAILABLE_ERROR</code> - There was an error in Service Quotas.</p> </li> </ul>',
          ),
        ),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(v.any(), v.description('The error message.')),
      ]),
    }),
  ),
  v.description('An error that explains why an action did not succeed.'),
)

export type ErrorReasonSchema = v.InferOutput<typeof ErrorReasonSchema>

export const ServiceQuotaSchema = v.pipe(
  v.partial(
    v.object({
      ServiceCode: v.intersect([
        ServiceCodeSchema,
        v.pipe(v.any(), v.description('The service identifier.')),
      ]),
      ServiceName: v.intersect([
        ServiceNameSchema,
        v.pipe(v.any(), v.description('The service name.')),
      ]),
      QuotaArn: v.intersect([
        QuotaArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the quota.')),
      ]),
      QuotaCode: v.intersect([
        QuotaCodeSchema,
        v.pipe(v.any(), v.description('The quota identifier.')),
      ]),
      QuotaName: v.intersect([QuotaNameSchema, v.pipe(v.any(), v.description('The quota name.'))]),
      Value: v.intersect([QuotaValueSchema, v.pipe(v.any(), v.description('The quota value.'))]),
      Unit: v.intersect([
        QuotaUnitSchema,
        v.pipe(v.any(), v.description('The unit of measurement.')),
      ]),
      Adjustable: v.intersect([
        QuotaAdjustableSchema,
        v.pipe(v.any(), v.description('Indicates whether the quota value can be increased.')),
      ]),
      GlobalQuota: v.intersect([
        GlobalQuotaSchema,
        v.pipe(v.any(), v.description('Indicates whether the quota is global.')),
      ]),
      UsageMetric: v.intersect([
        MetricInfoSchema,
        v.pipe(v.any(), v.description('Information about the measurement.')),
      ]),
      Period: v.intersect([
        QuotaPeriodSchema,
        v.pipe(v.any(), v.description('The period of time.')),
      ]),
      ErrorReason: v.intersect([
        ErrorReasonSchema,
        v.pipe(v.any(), v.description('The error code and error reason.')),
      ]),
    }),
  ),
  v.description('Information about a quota.'),
)

export type ServiceQuotaSchema = v.InferOutput<typeof ServiceQuotaSchema>

export const GetAWSDefaultServiceQuotaResponseSchema = v.partial(
  v.object({
    Quota: v.intersect([
      ServiceQuotaSchema,
      v.pipe(v.any(), v.description('Information about the quota.')),
    ]),
  }),
)

export type GetAWSDefaultServiceQuotaResponseSchema = v.InferOutput<
  typeof GetAWSDefaultServiceQuotaResponseSchema
>

export const GetAWSDefaultServiceQuotaRequestSchema = v.object({
  ServiceCode: v.intersect([
    ServiceCodeSchema,
    v.pipe(v.any(), v.description('The service identifier.')),
  ]),
  QuotaCode: v.intersect([
    QuotaCodeSchema,
    v.pipe(v.any(), v.description('The quota identifier.')),
  ]),
})

export type GetAWSDefaultServiceQuotaRequestSchema = v.InferOutput<
  typeof GetAWSDefaultServiceQuotaRequestSchema
>

export const ServiceQuotaTemplateAssociationStatusSchema = v.picklist([
  'ASSOCIATED',
  'DISASSOCIATED',
])

export type ServiceQuotaTemplateAssociationStatusSchema = v.InferOutput<
  typeof ServiceQuotaTemplateAssociationStatusSchema
>

export const GetAssociationForServiceQuotaTemplateResponseSchema = v.partial(
  v.object({
    ServiceQuotaTemplateAssociationStatus: v.intersect([
      ServiceQuotaTemplateAssociationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The association status. If the status is <code>ASSOCIATED</code>, the quota increase requests in the template are automatically applied to new accounts in your organization.',
        ),
      ),
    ]),
  }),
)

export type GetAssociationForServiceQuotaTemplateResponseSchema = v.InferOutput<
  typeof GetAssociationForServiceQuotaTemplateResponseSchema
>

export const GetAssociationForServiceQuotaTemplateRequestSchema = v.partial(v.object({}))

export type GetAssociationForServiceQuotaTemplateRequestSchema = v.InferOutput<
  typeof GetAssociationForServiceQuotaTemplateRequestSchema
>

export const RequestIdSchema = v.pipe(
  v.string(),
  v.regex(/[0-9a-zA-Z][a-zA-Z0-9-]{1,128}/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type RequestIdSchema = v.InferOutput<typeof RequestIdSchema>

export const CustomerServiceEngagementIdSchema = v.string()

export type CustomerServiceEngagementIdSchema = v.InferOutput<
  typeof CustomerServiceEngagementIdSchema
>

export const RequestStatusSchema = v.picklist([
  'PENDING',
  'CASE_OPENED',
  'APPROVED',
  'DENIED',
  'CASE_CLOSED',
])

export type RequestStatusSchema = v.InferOutput<typeof RequestStatusSchema>

export const DateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateTimeSchema = v.InferOutput<typeof DateTimeSchema>

export const RequesterSchema = v.string()

export type RequesterSchema = v.InferOutput<typeof RequesterSchema>

export const RequestedServiceQuotaChangeSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([RequestIdSchema, v.pipe(v.any(), v.description('The unique identifier.'))]),
      CaseId: v.intersect([
        CustomerServiceEngagementIdSchema,
        v.pipe(v.any(), v.description('The case ID.')),
      ]),
      ServiceCode: v.intersect([
        ServiceCodeSchema,
        v.pipe(v.any(), v.description('The service identifier.')),
      ]),
      ServiceName: v.intersect([
        ServiceNameSchema,
        v.pipe(v.any(), v.description('The service name.')),
      ]),
      QuotaCode: v.intersect([
        QuotaCodeSchema,
        v.pipe(v.any(), v.description('The quota identifier.')),
      ]),
      QuotaName: v.intersect([QuotaNameSchema, v.pipe(v.any(), v.description('The quota name.'))]),
      DesiredValue: v.intersect([
        QuotaValueSchema,
        v.pipe(v.any(), v.description('The new, increased value for the quota.')),
      ]),
      Status: v.intersect([
        RequestStatusSchema,
        v.pipe(v.any(), v.description('The state of the quota increase request.')),
      ]),
      Created: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time when the quota increase request was received and the case ID was created.',
          ),
        ),
      ]),
      LastUpdated: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time of the most recent change.')),
      ]),
      Requester: v.intersect([
        RequesterSchema,
        v.pipe(v.any(), v.description('The IAM identity of the requester.')),
      ]),
      QuotaArn: v.intersect([
        QuotaArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the quota.')),
      ]),
      GlobalQuota: v.intersect([
        GlobalQuotaSchema,
        v.pipe(v.any(), v.description('Indicates whether the quota is global.')),
      ]),
      Unit: v.intersect([
        QuotaUnitSchema,
        v.pipe(v.any(), v.description('The unit of measurement.')),
      ]),
    }),
  ),
  v.description('Information about a quota increase request.'),
)

export type RequestedServiceQuotaChangeSchema = v.InferOutput<
  typeof RequestedServiceQuotaChangeSchema
>

export const GetRequestedServiceQuotaChangeResponseSchema = v.partial(
  v.object({
    RequestedQuota: v.intersect([
      RequestedServiceQuotaChangeSchema,
      v.pipe(v.any(), v.description('Information about the quota increase request.')),
    ]),
  }),
)

export type GetRequestedServiceQuotaChangeResponseSchema = v.InferOutput<
  typeof GetRequestedServiceQuotaChangeResponseSchema
>

export const GetRequestedServiceQuotaChangeRequestSchema = v.object({
  RequestId: v.intersect([
    RequestIdSchema,
    v.pipe(v.any(), v.description('The ID of the quota increase request.')),
  ]),
})

export type GetRequestedServiceQuotaChangeRequestSchema = v.InferOutput<
  typeof GetRequestedServiceQuotaChangeRequestSchema
>

export const GetServiceQuotaResponseSchema = v.partial(
  v.object({
    Quota: v.intersect([
      ServiceQuotaSchema,
      v.pipe(v.any(), v.description('Information about the quota.')),
    ]),
  }),
)

export type GetServiceQuotaResponseSchema = v.InferOutput<typeof GetServiceQuotaResponseSchema>

export const GetServiceQuotaRequestSchema = v.object({
  ServiceCode: v.intersect([
    ServiceCodeSchema,
    v.pipe(v.any(), v.description('The service identifier.')),
  ]),
  QuotaCode: v.intersect([
    QuotaCodeSchema,
    v.pipe(v.any(), v.description('The quota identifier.')),
  ]),
})

export type GetServiceQuotaRequestSchema = v.InferOutput<typeof GetServiceQuotaRequestSchema>

export const ServiceQuotaIncreaseRequestInTemplateSchema = v.pipe(
  v.partial(
    v.object({
      ServiceCode: v.intersect([
        ServiceCodeSchema,
        v.pipe(v.any(), v.description('The service identifier.')),
      ]),
      ServiceName: v.intersect([
        ServiceNameSchema,
        v.pipe(v.any(), v.description('The service name.')),
      ]),
      QuotaCode: v.intersect([
        QuotaCodeSchema,
        v.pipe(v.any(), v.description('The quota identifier.')),
      ]),
      QuotaName: v.intersect([QuotaNameSchema, v.pipe(v.any(), v.description('The quota name.'))]),
      DesiredValue: v.intersect([
        QuotaValueSchema,
        v.pipe(v.any(), v.description('The new, increased value of the quota.')),
      ]),
      AwsRegion: v.intersect([AwsRegionSchema, v.pipe(v.any(), v.description('The AWS Region.'))]),
      Unit: v.intersect([
        QuotaUnitSchema,
        v.pipe(v.any(), v.description('The unit of measurement.')),
      ]),
      GlobalQuota: v.intersect([
        GlobalQuotaSchema,
        v.pipe(v.any(), v.description('Indicates whether the quota is global.')),
      ]),
    }),
  ),
  v.description('Information about a quota increase request.'),
)

export type ServiceQuotaIncreaseRequestInTemplateSchema = v.InferOutput<
  typeof ServiceQuotaIncreaseRequestInTemplateSchema
>

export const GetServiceQuotaIncreaseRequestFromTemplateResponseSchema = v.partial(
  v.object({
    ServiceQuotaIncreaseRequestInTemplate: v.intersect([
      ServiceQuotaIncreaseRequestInTemplateSchema,
      v.pipe(v.any(), v.description('Information about the quota increase request.')),
    ]),
  }),
)

export type GetServiceQuotaIncreaseRequestFromTemplateResponseSchema = v.InferOutput<
  typeof GetServiceQuotaIncreaseRequestFromTemplateResponseSchema
>

export const GetServiceQuotaIncreaseRequestFromTemplateRequestSchema = v.object({
  ServiceCode: v.intersect([
    ServiceCodeSchema,
    v.pipe(v.any(), v.description('The service identifier.')),
  ]),
  QuotaCode: v.intersect([
    QuotaCodeSchema,
    v.pipe(v.any(), v.description('The quota identifier.')),
  ]),
  AwsRegion: v.intersect([AwsRegionSchema, v.pipe(v.any(), v.description('The AWS Region.'))]),
})

export type GetServiceQuotaIncreaseRequestFromTemplateRequestSchema = v.InferOutput<
  typeof GetServiceQuotaIncreaseRequestFromTemplateRequestSchema
>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\/+]*={0,2}$/),
  v.maxCodePoints(2048),
)

export type NextTokenSchema = v.InferOutput<typeof NextTokenSchema>

export const ServiceQuotaListDefinitionSchema = v.array(ServiceQuotaSchema)

export type ServiceQuotaListDefinitionSchema = v.InferOutput<
  typeof ServiceQuotaListDefinitionSchema
>

export const ListAWSDefaultServiceQuotasResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
    Quotas: v.intersect([
      ServiceQuotaListDefinitionSchema,
      v.pipe(v.any(), v.description('Information about the quotas.')),
    ]),
  }),
)

export type ListAWSDefaultServiceQuotasResponseSchema = v.InferOutput<
  typeof ListAWSDefaultServiceQuotasResponseSchema
>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResultsSchema = v.InferOutput<typeof MaxResultsSchema>

export const ListAWSDefaultServiceQuotasRequestSchema = v.object({
  ServiceCode: v.intersect([
    ServiceCodeSchema,
    v.pipe(v.any(), v.description('The service identifier.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
        ),
      ),
    ]),
  ),
})

export type ListAWSDefaultServiceQuotasRequestSchema = v.InferOutput<
  typeof ListAWSDefaultServiceQuotasRequestSchema
>

export const InvalidPaginationTokenExceptionSchema = v.any()

export type InvalidPaginationTokenExceptionSchema = v.InferOutput<
  typeof InvalidPaginationTokenExceptionSchema
>

export const RequestedServiceQuotaChangeHistoryListDefinitionSchema = v.array(
  RequestedServiceQuotaChangeSchema,
)

export type RequestedServiceQuotaChangeHistoryListDefinitionSchema = v.InferOutput<
  typeof RequestedServiceQuotaChangeHistoryListDefinitionSchema
>

export const ListRequestedServiceQuotaChangeHistoryResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
    RequestedQuotas: v.intersect([
      RequestedServiceQuotaChangeHistoryListDefinitionSchema,
      v.pipe(v.any(), v.description('Information about the quota increase requests.')),
    ]),
  }),
)

export type ListRequestedServiceQuotaChangeHistoryResponseSchema = v.InferOutput<
  typeof ListRequestedServiceQuotaChangeHistoryResponseSchema
>

export const ListRequestedServiceQuotaChangeHistoryRequestSchema = v.partial(
  v.object({
    ServiceCode: v.intersect([
      ServiceCodeSchema,
      v.pipe(v.any(), v.description('The service identifier.')),
    ]),
    Status: v.intersect([
      RequestStatusSchema,
      v.pipe(v.any(), v.description('The status of the quota increase request.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
        ),
      ),
    ]),
  }),
)

export type ListRequestedServiceQuotaChangeHistoryRequestSchema = v.InferOutput<
  typeof ListRequestedServiceQuotaChangeHistoryRequestSchema
>

export const ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
    RequestedQuotas: v.intersect([
      RequestedServiceQuotaChangeHistoryListDefinitionSchema,
      v.pipe(v.any(), v.description('Information about the quota increase requests.')),
    ]),
  }),
)

export type ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema = v.InferOutput<
  typeof ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema
>

export const ListRequestedServiceQuotaChangeHistoryByQuotaRequestSchema = v.object({
  ServiceCode: v.intersect([
    ServiceCodeSchema,
    v.pipe(v.any(), v.description('The service identifier.')),
  ]),
  QuotaCode: v.intersect([
    QuotaCodeSchema,
    v.pipe(v.any(), v.description('The quota identifier.')),
  ]),
  Status: v.optional(
    v.intersect([
      RequestStatusSchema,
      v.pipe(v.any(), v.description('The status value of the quota increase request.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
        ),
      ),
    ]),
  ),
})

export type ListRequestedServiceQuotaChangeHistoryByQuotaRequestSchema = v.InferOutput<
  typeof ListRequestedServiceQuotaChangeHistoryByQuotaRequestSchema
>

export const ServiceQuotaIncreaseRequestInTemplateListSchema = v.array(
  ServiceQuotaIncreaseRequestInTemplateSchema,
)

export type ServiceQuotaIncreaseRequestInTemplateListSchema = v.InferOutput<
  typeof ServiceQuotaIncreaseRequestInTemplateListSchema
>

export const ListServiceQuotaIncreaseRequestsInTemplateResponseSchema = v.partial(
  v.object({
    ServiceQuotaIncreaseRequestInTemplateList: v.intersect([
      ServiceQuotaIncreaseRequestInTemplateListSchema,
      v.pipe(v.any(), v.description('Information about the quota increase requests.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListServiceQuotaIncreaseRequestsInTemplateResponseSchema = v.InferOutput<
  typeof ListServiceQuotaIncreaseRequestsInTemplateResponseSchema
>

export const ListServiceQuotaIncreaseRequestsInTemplateRequestSchema = v.partial(
  v.object({
    ServiceCode: v.intersect([
      ServiceCodeSchema,
      v.pipe(v.any(), v.description('The service identifier.')),
    ]),
    AwsRegion: v.intersect([AwsRegionSchema, v.pipe(v.any(), v.description('The AWS Region.'))]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
        ),
      ),
    ]),
  }),
)

export type ListServiceQuotaIncreaseRequestsInTemplateRequestSchema = v.InferOutput<
  typeof ListServiceQuotaIncreaseRequestsInTemplateRequestSchema
>

export const ListServiceQuotasResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
    Quotas: v.intersect([
      ServiceQuotaListDefinitionSchema,
      v.pipe(v.any(), v.description('Information about the quotas.')),
    ]),
  }),
)

export type ListServiceQuotasResponseSchema = v.InferOutput<typeof ListServiceQuotasResponseSchema>

export const ListServiceQuotasRequestSchema = v.object({
  ServiceCode: v.intersect([
    ServiceCodeSchema,
    v.pipe(v.any(), v.description('The service identifier.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
        ),
      ),
    ]),
  ),
})

export type ListServiceQuotasRequestSchema = v.InferOutput<typeof ListServiceQuotasRequestSchema>

export const ServiceInfoSchema = v.pipe(
  v.partial(
    v.object({
      ServiceCode: v.intersect([
        ServiceCodeSchema,
        v.pipe(v.any(), v.description('The service identifier.')),
      ]),
      ServiceName: v.intersect([
        ServiceNameSchema,
        v.pipe(v.any(), v.description('The service name.')),
      ]),
    }),
  ),
  v.description('Information about a service.'),
)

export type ServiceInfoSchema = v.InferOutput<typeof ServiceInfoSchema>

export const ServiceInfoListDefinitionSchema = v.array(ServiceInfoSchema)

export type ServiceInfoListDefinitionSchema = v.InferOutput<typeof ServiceInfoListDefinitionSchema>

export const ListServicesResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
    Services: v.intersect([
      ServiceInfoListDefinitionSchema,
      v.pipe(v.any(), v.description('Information about the services.')),
    ]),
  }),
)

export type ListServicesResponseSchema = v.InferOutput<typeof ListServicesResponseSchema>

export const ListServicesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.',
        ),
      ),
    ]),
  }),
)

export type ListServicesRequestSchema = v.InferOutput<typeof ListServicesRequestSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'A string that contains a tag key. The string length should be between 1 and 128 characters. Valid characters include a-z, A-Z, 0-9, space, and the special characters _ - . : / = + @.',
        ),
      ),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string that contains an optional tag value. The string length should be between 0 and 256 characters. Valid characters include a-z, A-Z, 0-9, space, and the special characters _ - . : / = + @.',
        ),
      ),
    ]),
  }),
  v.description('A complex data type that contains a tag key and tag value.'),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const OutputTagsSchema = v.pipe(v.array(TagSchema), v.maxLength(200))

export type OutputTagsSchema = v.InferOutput<typeof OutputTagsSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      OutputTagsSchema,
      v.pipe(
        v.any(),
        v.description('A complex data type that contains zero or more tag elements.'),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponseSchema = v.InferOutput<
  typeof ListTagsForResourceResponseSchema
>

export const AmazonResourceNameSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-[\w]+)*:*:.+:[0-9]{12}:.+/),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type AmazonResourceNameSchema = v.InferOutput<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) for the applied quota for which you want to list tags. You can get this information by using the Service Quotas console, or by listing the quotas using the <a href="https://docs.aws.amazon.com/cli/latest/reference/service-quotas/list-service-quotas.html">list-service-quotas</a> AWS CLI command or the <a href="https://docs.aws.amazon.com/servicequotas/2019-06-24/apireference/API_ListServiceQuotas.html">ListServiceQuotas</a> AWS API operation.',
      ),
    ),
  ]),
})

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema = v.partial(
  v.object({
    ServiceQuotaIncreaseRequestInTemplate: v.intersect([
      ServiceQuotaIncreaseRequestInTemplateSchema,
      v.pipe(v.any(), v.description('Information about the quota increase request.')),
    ]),
  }),
)

export type PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema = v.InferOutput<
  typeof PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema
>

export const PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema = v.object({
  QuotaCode: v.intersect([
    QuotaCodeSchema,
    v.pipe(v.any(), v.description('The quota identifier.')),
  ]),
  ServiceCode: v.intersect([
    ServiceCodeSchema,
    v.pipe(v.any(), v.description('The service identifier.')),
  ]),
  AwsRegion: v.intersect([AwsRegionSchema, v.pipe(v.any(), v.description('The AWS Region.'))]),
  DesiredValue: v.intersect([
    QuotaValueSchema,
    v.pipe(v.any(), v.description('The new, increased value for the quota.')),
  ]),
})

export type PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema = v.InferOutput<
  typeof PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema
>

export const QuotaExceededExceptionSchema = v.any()

export type QuotaExceededExceptionSchema = v.InferOutput<typeof QuotaExceededExceptionSchema>

export const RequestServiceQuotaIncreaseResponseSchema = v.partial(
  v.object({
    RequestedQuota: v.intersect([
      RequestedServiceQuotaChangeSchema,
      v.pipe(v.any(), v.description('Information about the quota increase request.')),
    ]),
  }),
)

export type RequestServiceQuotaIncreaseResponseSchema = v.InferOutput<
  typeof RequestServiceQuotaIncreaseResponseSchema
>

export const RequestServiceQuotaIncreaseRequestSchema = v.object({
  ServiceCode: v.intersect([
    ServiceCodeSchema,
    v.pipe(v.any(), v.description('The service identifier.')),
  ]),
  QuotaCode: v.intersect([
    QuotaCodeSchema,
    v.pipe(v.any(), v.description('The quota identifier.')),
  ]),
  DesiredValue: v.intersect([
    QuotaValueSchema,
    v.pipe(v.any(), v.description('The new, increased value for the quota.')),
  ]),
})

export type RequestServiceQuotaIncreaseRequestSchema = v.InferOutput<
  typeof RequestServiceQuotaIncreaseRequestSchema
>

export const ResourceAlreadyExistsExceptionSchema = v.any()

export type ResourceAlreadyExistsExceptionSchema = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const InvalidResourceStateExceptionSchema = v.any()

export type InvalidResourceStateExceptionSchema = v.InferOutput<
  typeof InvalidResourceStateExceptionSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponseSchema = v.InferOutput<typeof TagResourceResponseSchema>

export const InputTagsSchema = v.pipe(v.array(TagSchema), v.minLength(1))

export type InputTagsSchema = v.InferOutput<typeof InputTagsSchema>

export const TagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) for the applied quota. You can get this information by using the Service Quotas console, or by listing the quotas using the <a href="https://docs.aws.amazon.com/cli/latest/reference/service-quotas/list-service-quotas.html">list-service-quotas</a> AWS CLI command or the <a href="https://docs.aws.amazon.com/servicequotas/2019-06-24/apireference/API_ListServiceQuotas.html">ListServiceQuotas</a> AWS API operation.',
      ),
    ),
  ]),
  Tags: v.intersect([
    InputTagsSchema,
    v.pipe(v.any(), v.description('The tags that you want to add to the resource.')),
  ]),
})

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const TooManyTagsExceptionSchema = v.any()

export type TooManyTagsExceptionSchema = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const TagPolicyViolationExceptionSchema = v.any()

export type TagPolicyViolationExceptionSchema = v.InferOutput<
  typeof TagPolicyViolationExceptionSchema
>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponseSchema = v.InferOutput<typeof UntagResourceResponseSchema>

export const InputTagKeysSchema = v.array(TagKeySchema)

export type InputTagKeysSchema = v.InferOutput<typeof InputTagKeysSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) for the applied quota that you want to untag. You can get this information by using the Service Quotas console, or by listing the quotas using the <a href="https://docs.aws.amazon.com/cli/latest/reference/service-quotas/list-service-quotas.html">list-service-quotas</a> AWS CLI command or the <a href="https://docs.aws.amazon.com/servicequotas/2019-06-24/apireference/API_ListServiceQuotas.html">ListServiceQuotas</a> AWS API operation.',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    InputTagKeysSchema,
    v.pipe(
      v.any(),
      v.description('The keys of the tags that you want to remove from the resource.'),
    ),
  ]),
})

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>

export const MetricDimensionNameSchema = v.string()

export type MetricDimensionNameSchema = v.InferOutput<typeof MetricDimensionNameSchema>
