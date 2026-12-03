import * as v from 'valibot'

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundExceptionSchema = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const TransferAlreadyCompletedExceptionSchema = v.any()

export type TransferAlreadyCompletedExceptionSchema = v.InferOutput<
  typeof TransferAlreadyCompletedExceptionSchema
>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestExceptionSchema = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingExceptionSchema = v.InferOutput<typeof ThrottlingExceptionSchema>

export const UnauthorizedExceptionSchema = v.any()

export type UnauthorizedExceptionSchema = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableExceptionSchema = v.InferOutput<
  typeof ServiceUnavailableExceptionSchema
>

export const InternalFailureExceptionSchema = v.any()

export type InternalFailureExceptionSchema = v.InferOutput<typeof InternalFailureExceptionSchema>

export const AddThingToBillingGroupResponseSchema = v.partial(v.object({}))

export type AddThingToBillingGroupResponseSchema = v.InferOutput<
  typeof AddThingToBillingGroupResponseSchema
>

export const AddThingToThingGroupResponseSchema = v.partial(v.object({}))

export type AddThingToThingGroupResponseSchema = v.InferOutput<
  typeof AddThingToThingGroupResponseSchema
>

export const JobArnSchema = v.string()

export type JobArnSchema = v.InferOutput<typeof JobArnSchema>

export const JobIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type JobIdSchema = v.InferOutput<typeof JobIdSchema>

export const JobDescriptionSchema = v.pipe(v.string(), v.regex(/[^\p{C}]+/u), v.maxCodePoints(2028))

export type JobDescriptionSchema = v.InferOutput<typeof JobDescriptionSchema>

export const AssociateTargetsWithJobResponseSchema = v.partial(
  v.object({
    jobArn: v.intersect([
      JobArnSchema,
      v.pipe(v.any(), v.description('An ARN identifying the job.')),
    ]),
    jobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier you assigned to this job when it was created.'),
      ),
    ]),
    description: v.intersect([
      JobDescriptionSchema,
      v.pipe(v.any(), v.description('A short text description of the job.')),
    ]),
  }),
)

export type AssociateTargetsWithJobResponseSchema = v.InferOutput<
  typeof AssociateTargetsWithJobResponseSchema
>

export const TargetArnSchema = v.pipe(v.string(), v.maxCodePoints(2048))

export type TargetArnSchema = v.InferOutput<typeof TargetArnSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededExceptionSchema = v.InferOutput<typeof LimitExceededExceptionSchema>

export const AttachSecurityProfileResponseSchema = v.partial(v.object({}))

export type AttachSecurityProfileResponseSchema = v.InferOutput<
  typeof AttachSecurityProfileResponseSchema
>

export const VersionConflictExceptionSchema = v.any()

export type VersionConflictExceptionSchema = v.InferOutput<typeof VersionConflictExceptionSchema>

export const AttachThingPrincipalResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The output from the AttachThingPrincipal operation.'),
)

export type AttachThingPrincipalResponseSchema = v.InferOutput<
  typeof AttachThingPrincipalResponseSchema
>

export const CancelAuditMitigationActionsTaskResponseSchema = v.partial(v.object({}))

export type CancelAuditMitigationActionsTaskResponseSchema = v.InferOutput<
  typeof CancelAuditMitigationActionsTaskResponseSchema
>

export const CancelAuditTaskResponseSchema = v.partial(v.object({}))

export type CancelAuditTaskResponseSchema = v.InferOutput<typeof CancelAuditTaskResponseSchema>

export const CancelDetectMitigationActionsTaskResponseSchema = v.partial(v.object({}))

export type CancelDetectMitigationActionsTaskResponseSchema = v.InferOutput<
  typeof CancelDetectMitigationActionsTaskResponseSchema
>

export const CancelJobResponseSchema = v.partial(
  v.object({
    jobArn: v.intersect([JobArnSchema, v.pipe(v.any(), v.description('The job ARN.'))]),
    jobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier you assigned to this job when it was created.'),
      ),
    ]),
    description: v.intersect([
      JobDescriptionSchema,
      v.pipe(v.any(), v.description('A short text description of the job.')),
    ]),
  }),
)

export type CancelJobResponseSchema = v.InferOutput<typeof CancelJobResponseSchema>

export const DetailsValueSchema = v.pipe(v.string(), v.regex(/[^\p{C}]+/u), v.minCodePoints(1))

export type DetailsValueSchema = v.InferOutput<typeof DetailsValueSchema>

export const InvalidStateTransitionExceptionSchema = v.any()

export type InvalidStateTransitionExceptionSchema = v.InferOutput<
  typeof InvalidStateTransitionExceptionSchema
>

export const ClearDefaultAuthorizerResponseSchema = v.partial(v.object({}))

export type ClearDefaultAuthorizerResponseSchema = v.InferOutput<
  typeof ClearDefaultAuthorizerResponseSchema
>

export const ConfirmTopicRuleDestinationResponseSchema = v.partial(v.object({}))

export type ConfirmTopicRuleDestinationResponseSchema = v.InferOutput<
  typeof ConfirmTopicRuleDestinationResponseSchema
>

export const InternalExceptionSchema = v.any()

export type InternalExceptionSchema = v.InferOutput<typeof InternalExceptionSchema>

export const ConflictingResourceUpdateExceptionSchema = v.any()

export type ConflictingResourceUpdateExceptionSchema = v.InferOutput<
  typeof ConflictingResourceUpdateExceptionSchema
>

export const CreateAuditSuppressionResponseSchema = v.partial(v.object({}))

export type CreateAuditSuppressionResponseSchema = v.InferOutput<
  typeof CreateAuditSuppressionResponseSchema
>

export const CertificateIdSchema = v.pipe(
  v.string(),
  v.regex(/(0x)?[a-fA-F0-9]+/),
  v.codePoints(64),
)

export type CertificateIdSchema = v.InferOutput<typeof CertificateIdSchema>

export const CognitoIdentityPoolIdSchema = v.string()

export type CognitoIdentityPoolIdSchema = v.InferOutput<typeof CognitoIdentityPoolIdSchema>

export const ClientIdSchema = v.string()

export type ClientIdSchema = v.InferOutput<typeof ClientIdSchema>

export const PolicyNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w+=,.@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type PolicyNameSchema = v.InferOutput<typeof PolicyNameSchema>

export const PolicyVersionIdSchema = v.pipe(v.string(), v.regex(/[0-9]+/))

export type PolicyVersionIdSchema = v.InferOutput<typeof PolicyVersionIdSchema>

export const PolicyVersionIdentifierSchema = v.pipe(
  v.partial(
    v.object({
      policyName: v.intersect([
        PolicyNameSchema,
        v.pipe(v.any(), v.description('The name of the policy.')),
      ]),
      policyVersionId: v.intersect([
        PolicyVersionIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the version of the policy associated with the resource.'),
        ),
      ]),
    }),
  ),
  v.description('Information about the version of the policy associated with the resource.'),
)

export type PolicyVersionIdentifierSchema = v.InferOutput<typeof PolicyVersionIdentifierSchema>

export const AwsAccountIdSchema = v.pipe(v.string(), v.regex(/[0-9]+/), v.codePoints(12))

export type AwsAccountIdSchema = v.InferOutput<typeof AwsAccountIdSchema>

export const RoleArnSchema = v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))

export type RoleArnSchema = v.InferOutput<typeof RoleArnSchema>

export const RoleAliasArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type RoleAliasArnSchema = v.InferOutput<typeof RoleAliasArnSchema>

export const IssuerCertificateSubjectSchema = v.pipe(
  v.string(),
  v.regex(/[\p{Graph}\x20]*/u),
  v.maxCodePoints(1000),
)

export type IssuerCertificateSubjectSchema = v.InferOutput<typeof IssuerCertificateSubjectSchema>

export const IssuerIdSchema = v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.maxCodePoints(64))

export type IssuerIdSchema = v.InferOutput<typeof IssuerIdSchema>

export const IssuerCertificateSerialNumberSchema = v.pipe(
  v.string(),
  v.regex(/[a-fA-F0-9:]+/),
  v.maxCodePoints(20),
)

export type IssuerCertificateSerialNumberSchema = v.InferOutput<
  typeof IssuerCertificateSerialNumberSchema
>

export const IssuerCertificateIdentifierSchema = v.pipe(
  v.partial(
    v.object({
      issuerCertificateSubject: v.intersect([
        IssuerCertificateSubjectSchema,
        v.pipe(v.any(), v.description('The subject of the issuer certificate.')),
      ]),
      issuerId: v.intersect([IssuerIdSchema, v.pipe(v.any(), v.description('The issuer ID.'))]),
      issuerCertificateSerialNumber: v.intersect([
        IssuerCertificateSerialNumberSchema,
        v.pipe(v.any(), v.description('The issuer certificate serial number.')),
      ]),
    }),
  ),
  v.description('The certificate issuer indentifier.'),
)

export type IssuerCertificateIdentifierSchema = v.InferOutput<
  typeof IssuerCertificateIdentifierSchema
>

export const CertificateArnSchema = v.string()

export type CertificateArnSchema = v.InferOutput<typeof CertificateArnSchema>

export const ResourceAlreadyExistsExceptionSchema = v.any()

export type ResourceAlreadyExistsExceptionSchema = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const AuthorizerNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w=,@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type AuthorizerNameSchema = v.InferOutput<typeof AuthorizerNameSchema>

export const AuthorizerArnSchema = v.pipe(v.string(), v.maxCodePoints(2048))

export type AuthorizerArnSchema = v.InferOutput<typeof AuthorizerArnSchema>

export const CreateAuthorizerResponseSchema = v.partial(
  v.object({
    authorizerName: v.intersect([
      AuthorizerNameSchema,
      v.pipe(v.any(), v.description("The authorizer's name.")),
    ]),
    authorizerArn: v.intersect([
      AuthorizerArnSchema,
      v.pipe(v.any(), v.description('The authorizer ARN.')),
    ]),
  }),
)

export type CreateAuthorizerResponseSchema = v.InferOutput<typeof CreateAuthorizerResponseSchema>

export const KeyValueSchema = v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(5120))

export type KeyValueSchema = v.InferOutput<typeof KeyValueSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description("The tag's key."))]),
    Value: v.optional(
      v.intersect([TagValueSchema, v.pipe(v.any(), v.description("The tag's value."))]),
    ),
  }),
  v.description('A set of key/value pairs that are used to manage the resource.'),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const BillingGroupNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type BillingGroupNameSchema = v.InferOutput<typeof BillingGroupNameSchema>

export const BillingGroupArnSchema = v.string()

export type BillingGroupArnSchema = v.InferOutput<typeof BillingGroupArnSchema>

export const BillingGroupIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9\-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type BillingGroupIdSchema = v.InferOutput<typeof BillingGroupIdSchema>

export const CreateBillingGroupResponseSchema = v.partial(
  v.object({
    billingGroupName: v.intersect([
      BillingGroupNameSchema,
      v.pipe(v.any(), v.description('The name you gave to the billing group.')),
    ]),
    billingGroupArn: v.intersect([
      BillingGroupArnSchema,
      v.pipe(v.any(), v.description('The ARN of the billing group.')),
    ]),
    billingGroupId: v.intersect([
      BillingGroupIdSchema,
      v.pipe(v.any(), v.description('The ID of the billing group.')),
    ]),
  }),
)

export type CreateBillingGroupResponseSchema = v.InferOutput<
  typeof CreateBillingGroupResponseSchema
>

export const BillingGroupDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\p{Graph}\x20]*/u),
  v.maxCodePoints(2028),
)

export type BillingGroupDescriptionSchema = v.InferOutput<typeof BillingGroupDescriptionSchema>

export const CertificatePemSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(65536)),
  v.description('The PEM of a certificate.'),
)

export type CertificatePemSchema = v.InferOutput<typeof CertificatePemSchema>

export const CreateCertificateFromCsrResponseSchema = v.pipe(
  v.partial(
    v.object({
      certificateArn: v.intersect([
        CertificateArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the certificate. You can use the ARN as a principal for policy operations.',
          ),
        ),
      ]),
      certificateId: v.intersect([
        CertificateIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the certificate. Certificate management operations only take a certificateId.',
          ),
        ),
      ]),
      certificatePem: v.intersect([
        CertificatePemSchema,
        v.pipe(v.any(), v.description('The certificate data, in PEM format.')),
      ]),
    }),
  ),
  v.description('The output from the CreateCertificateFromCsr operation.'),
)

export type CreateCertificateFromCsrResponseSchema = v.InferOutput<
  typeof CreateCertificateFromCsrResponseSchema
>

export const MetricNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type MetricNameSchema = v.InferOutput<typeof MetricNameSchema>

export const CustomMetricArnSchema = v.string()

export type CustomMetricArnSchema = v.InferOutput<typeof CustomMetricArnSchema>

export const CreateCustomMetricResponseSchema = v.partial(
  v.object({
    metricName: v.intersect([
      MetricNameSchema,
      v.pipe(
        v.any(),
        v.description(' The name of the custom metric to be used in the metric report. '),
      ),
    ]),
    metricArn: v.intersect([
      CustomMetricArnSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon Resource Number (ARN) of the custom metric. For example, <code>arn:<i>aws-partition</i>:iot:<i>region</i>:<i>accountId</i>:custommetric/<i>metricName</i> </code> ',
        ),
      ),
    ]),
  }),
)

export type CreateCustomMetricResponseSchema = v.InferOutput<
  typeof CreateCustomMetricResponseSchema
>

export const DimensionNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type DimensionNameSchema = v.InferOutput<typeof DimensionNameSchema>

export const DimensionArnSchema = v.string()

export type DimensionArnSchema = v.InferOutput<typeof DimensionArnSchema>

export const CreateDimensionResponseSchema = v.partial(
  v.object({
    name: v.intersect([
      DimensionNameSchema,
      v.pipe(v.any(), v.description('A unique identifier for the dimension.')),
    ]),
    arn: v.intersect([
      DimensionArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the created dimension.')),
    ]),
  }),
)

export type CreateDimensionResponseSchema = v.InferOutput<typeof CreateDimensionResponseSchema>

export const DimensionStringValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type DimensionStringValueSchema = v.InferOutput<typeof DimensionStringValueSchema>

export const DomainConfigurationNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w.-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type DomainConfigurationNameSchema = v.InferOutput<typeof DomainConfigurationNameSchema>

export const DomainConfigurationArnSchema = v.string()

export type DomainConfigurationArnSchema = v.InferOutput<typeof DomainConfigurationArnSchema>

export const CreateDomainConfigurationResponseSchema = v.partial(
  v.object({
    domainConfigurationName: v.intersect([
      DomainConfigurationNameSchema,
      v.pipe(v.any(), v.description('The name of the domain configuration.')),
    ]),
    domainConfigurationArn: v.intersect([
      DomainConfigurationArnSchema,
      v.pipe(v.any(), v.description('The ARN of the domain configuration.')),
    ]),
  }),
)

export type CreateDomainConfigurationResponseSchema = v.InferOutput<
  typeof CreateDomainConfigurationResponseSchema
>

export const AcmCertificateArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws(-cn|-us-gov|-iso-b|-iso)?:acm:[a-z]{2}-(gov-|iso-|isob-)?[a-z]{4,9}-\d{1}:\d{12}:certificate\/[a-zA-Z0-9\/-]+/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type AcmCertificateArnSchema = v.InferOutput<typeof AcmCertificateArnSchema>

export const AllowAuthorizerOverrideSchema = v.boolean()

export type AllowAuthorizerOverrideSchema = v.InferOutput<typeof AllowAuthorizerOverrideSchema>

export const CertificateValidationExceptionSchema = v.any()

export type CertificateValidationExceptionSchema = v.InferOutput<
  typeof CertificateValidationExceptionSchema
>

export const ThingGroupNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ThingGroupNameSchema = v.InferOutput<typeof ThingGroupNameSchema>

export const ThingGroupArnSchema = v.string()

export type ThingGroupArnSchema = v.InferOutput<typeof ThingGroupArnSchema>

export const ThingGroupIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9\-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ThingGroupIdSchema = v.InferOutput<typeof ThingGroupIdSchema>

export const IndexNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type IndexNameSchema = v.InferOutput<typeof IndexNameSchema>

export const QueryStringSchema = v.pipe(v.string(), v.minCodePoints(1))

export type QueryStringSchema = v.InferOutput<typeof QueryStringSchema>

export const QueryVersionSchema = v.string()

export type QueryVersionSchema = v.InferOutput<typeof QueryVersionSchema>

export const CreateDynamicThingGroupResponseSchema = v.partial(
  v.object({
    thingGroupName: v.intersect([
      ThingGroupNameSchema,
      v.pipe(v.any(), v.description('The dynamic thing group name.')),
    ]),
    thingGroupArn: v.intersect([
      ThingGroupArnSchema,
      v.pipe(v.any(), v.description('The dynamic thing group ARN.')),
    ]),
    thingGroupId: v.intersect([
      ThingGroupIdSchema,
      v.pipe(v.any(), v.description('The dynamic thing group ID.')),
    ]),
    indexName: v.intersect([
      IndexNameSchema,
      v.pipe(v.any(), v.description('The dynamic thing group index name.')),
    ]),
    queryString: v.intersect([
      QueryStringSchema,
      v.pipe(v.any(), v.description('The dynamic thing group search query string.')),
    ]),
    queryVersion: v.intersect([
      QueryVersionSchema,
      v.pipe(v.any(), v.description('The dynamic thing group query version.')),
    ]),
  }),
)

export type CreateDynamicThingGroupResponseSchema = v.InferOutput<
  typeof CreateDynamicThingGroupResponseSchema
>

export const ThingGroupDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\p{Graph}\x20]*/u),
  v.maxCodePoints(2028),
)

export type ThingGroupDescriptionSchema = v.InferOutput<typeof ThingGroupDescriptionSchema>

export const AttributeValueSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_.,@\/:#-]*/),
  v.maxCodePoints(800),
)

export type AttributeValueSchema = v.InferOutput<typeof AttributeValueSchema>

export const AttributesSchema = v.record(v.string(), AttributeValueSchema)

export type AttributesSchema = v.InferOutput<typeof AttributesSchema>

export const FlagSchema = v.boolean()

export type FlagSchema = v.InferOutput<typeof FlagSchema>

export const AttributePayloadSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.intersect([
        AttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A JSON string containing up to three key-value pair in JSON format. For example:</p> <p> <code>{\\"attributes\\":{\\"string1\\":\\"string2\\"}}</code> </p>',
          ),
        ),
      ]),
      merge: v.intersect([
        FlagSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether the list of attributes provided in the <code>AttributePayload</code> is merged with the attributes stored in the registry, instead of overwriting them.</p> <p>To remove an attribute, call <code>UpdateThing</code> with an empty attribute value.</p> <note> <p>The <code>merge</code> attribute is only valid when calling <code>UpdateThing</code> or <code>UpdateThingGroup</code>.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The attribute payload.'),
)

export type AttributePayloadSchema = v.InferOutput<typeof AttributePayloadSchema>

export const InvalidQueryExceptionSchema = v.any()

export type InvalidQueryExceptionSchema = v.InferOutput<typeof InvalidQueryExceptionSchema>

export const FleetMetricNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_\-\.]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type FleetMetricNameSchema = v.InferOutput<typeof FleetMetricNameSchema>

export const FleetMetricArnSchema = v.string()

export type FleetMetricArnSchema = v.InferOutput<typeof FleetMetricArnSchema>

export const CreateFleetMetricResponseSchema = v.partial(
  v.object({
    metricName: v.intersect([
      FleetMetricNameSchema,
      v.pipe(v.any(), v.description('The name of the fleet metric to create.')),
    ]),
    metricArn: v.intersect([
      FleetMetricArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the new fleet metric.')),
    ]),
  }),
)

export type CreateFleetMetricResponseSchema = v.InferOutput<typeof CreateFleetMetricResponseSchema>

export const AggregationTypeNameSchema = v.picklist(['Statistics', 'Percentiles', 'Cardinality'])

export type AggregationTypeNameSchema = v.InferOutput<typeof AggregationTypeNameSchema>

export const AggregationTypeValueSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(12),
)

export type AggregationTypeValueSchema = v.InferOutput<typeof AggregationTypeValueSchema>

export const AggregationTypeValuesSchema = v.array(AggregationTypeValueSchema)

export type AggregationTypeValuesSchema = v.InferOutput<typeof AggregationTypeValuesSchema>

export const InvalidAggregationExceptionSchema = v.any()

export type InvalidAggregationExceptionSchema = v.InferOutput<
  typeof InvalidAggregationExceptionSchema
>

export const IndexNotReadyExceptionSchema = v.any()

export type IndexNotReadyExceptionSchema = v.InferOutput<typeof IndexNotReadyExceptionSchema>

export const CreateJobResponseSchema = v.partial(
  v.object({
    jobArn: v.intersect([JobArnSchema, v.pipe(v.any(), v.description('The job ARN.'))]),
    jobId: v.intersect([
      JobIdSchema,
      v.pipe(v.any(), v.description('The unique identifier you assigned to this job.')),
    ]),
    description: v.intersect([
      JobDescriptionSchema,
      v.pipe(v.any(), v.description('The job description.')),
    ]),
  }),
)

export type CreateJobResponseSchema = v.InferOutput<typeof CreateJobResponseSchema>

export const ExpiresInSecSchema = v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(3600))

export type ExpiresInSecSchema = v.InferOutput<typeof ExpiresInSecSchema>

export const MaxJobExecutionsPerMinSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type MaxJobExecutionsPerMinSchema = v.InferOutput<typeof MaxJobExecutionsPerMinSchema>

export const RolloutRatePerMinuteSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1000),
)

export type RolloutRatePerMinuteSchema = v.InferOutput<typeof RolloutRatePerMinuteSchema>

export const IncrementFactorSchema = v.pipe(v.number(), v.minValue(1.1), v.maxValue(5))

export type IncrementFactorSchema = v.InferOutput<typeof IncrementFactorSchema>

export const NumberOfThingsSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type NumberOfThingsSchema = v.InferOutput<typeof NumberOfThingsSchema>

export const RateIncreaseCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      numberOfNotifiedThings: v.intersect([
        NumberOfThingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The threshold for number of notified things that will initiate the increase in rate of rollout.',
          ),
        ),
      ]),
      numberOfSucceededThings: v.intersect([
        NumberOfThingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The threshold for number of succeeded things that will initiate the increase in rate of rollout.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Allows you to define a criteria to initiate the increase in rate of rollout for a job.',
  ),
)

export type RateIncreaseCriteriaSchema = v.InferOutput<typeof RateIncreaseCriteriaSchema>

export const ExponentialRolloutRateSchema = v.pipe(
  v.object({
    baseRatePerMinute: v.intersect([
      RolloutRatePerMinuteSchema,
      v.pipe(
        v.any(),
        v.description(
          'The minimum number of things that will be notified of a pending job, per minute at the start of job rollout. This parameter allows you to define the initial rate of rollout.',
        ),
      ),
    ]),
    incrementFactor: v.intersect([
      IncrementFactorSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The exponential factor to increase the rate of rollout for a job.</p> <p>Amazon Web Services IoT Core supports up to one digit after the decimal (for example, 1.5, but not 1.55).</p>',
        ),
      ),
    ]),
    rateIncreaseCriteria: v.intersect([
      RateIncreaseCriteriaSchema,
      v.pipe(
        v.any(),
        v.description('The criteria to initiate the increase in rate of rollout for a job.'),
      ),
    ]),
  }),
  v.description('Allows you to create an exponential rate of rollout for a job.'),
)

export type ExponentialRolloutRateSchema = v.InferOutput<typeof ExponentialRolloutRateSchema>

export const JobExecutionFailureTypeSchema = v.picklist(['FAILED', 'REJECTED', 'TIMED_OUT', 'ALL'])

export type JobExecutionFailureTypeSchema = v.InferOutput<typeof JobExecutionFailureTypeSchema>

export const AbortActionSchema = v.literal('CANCEL')

export type AbortActionSchema = v.InferOutput<typeof AbortActionSchema>

export const AbortThresholdPercentageSchema = v.pipe(v.number(), v.maxValue(100))

export type AbortThresholdPercentageSchema = v.InferOutput<typeof AbortThresholdPercentageSchema>

export const MinimumNumberOfExecutedThingsSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type MinimumNumberOfExecutedThingsSchema = v.InferOutput<
  typeof MinimumNumberOfExecutedThingsSchema
>

export const AbortCriteriaSchema = v.pipe(
  v.object({
    failureType: v.intersect([
      JobExecutionFailureTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of job execution failures that can initiate a job abort.'),
      ),
    ]),
    action: v.intersect([
      AbortActionSchema,
      v.pipe(v.any(), v.description('The type of job action to take to initiate the job abort.')),
    ]),
    thresholdPercentage: v.intersect([
      AbortThresholdPercentageSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The minimum percentage of job execution failures that must occur to initiate the job abort.</p> <p>Amazon Web Services IoT Core supports up to two digits after the decimal (for example, 10.9 and 10.99, but not 10.999).</p>',
        ),
      ),
    ]),
    minNumberOfExecutedThings: v.intersect([
      MinimumNumberOfExecutedThingsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The minimum number of things which must receive job execution notifications before the job can be aborted.',
        ),
      ),
    ]),
  }),
  v.description('The criteria that determine when and how a job abort takes place.'),
)

export type AbortCriteriaSchema = v.InferOutput<typeof AbortCriteriaSchema>

export const AbortCriteriaListSchema = v.pipe(v.array(AbortCriteriaSchema), v.minLength(1))

export type AbortCriteriaListSchema = v.InferOutput<typeof AbortCriteriaListSchema>

export const InProgressTimeoutInMinutesSchema = v.pipe(v.number(), v.integer())

export type InProgressTimeoutInMinutesSchema = v.InferOutput<
  typeof InProgressTimeoutInMinutesSchema
>

export const RetryableFailureTypeSchema = v.picklist(['FAILED', 'TIMED_OUT', 'ALL'])

export type RetryableFailureTypeSchema = v.InferOutput<typeof RetryableFailureTypeSchema>

export const NumberOfRetriesSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10))

export type NumberOfRetriesSchema = v.InferOutput<typeof NumberOfRetriesSchema>

export const RetryCriteriaSchema = v.pipe(
  v.object({
    failureType: v.intersect([
      RetryableFailureTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of job execution failures that can initiate a job retry.'),
      ),
    ]),
    numberOfRetries: v.intersect([
      NumberOfRetriesSchema,
      v.pipe(
        v.any(),
        v.description('The number of retries allowed for a failure type for the job.'),
      ),
    ]),
  }),
  v.description(
    'The criteria that determines how many retries are allowed for each failure type for a job.',
  ),
)

export type RetryCriteriaSchema = v.InferOutput<typeof RetryCriteriaSchema>

export const RetryCriteriaListSchema = v.pipe(
  v.array(RetryCriteriaSchema),
  v.minLength(1),
  v.maxLength(2),
)

export type RetryCriteriaListSchema = v.InferOutput<typeof RetryCriteriaListSchema>

export const ParameterValueSchema = v.pipe(
  v.string(),
  v.regex(/[^\p{C}]+/u),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type ParameterValueSchema = v.InferOutput<typeof ParameterValueSchema>

export const StringDateTimeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type StringDateTimeSchema = v.InferOutput<typeof StringDateTimeSchema>

export const JobEndBehaviorSchema = v.picklist(['STOP_ROLLOUT', 'CANCEL', 'FORCE_CANCEL'])

export type JobEndBehaviorSchema = v.InferOutput<typeof JobEndBehaviorSchema>

export const CronExpressionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type CronExpressionSchema = v.InferOutput<typeof CronExpressionSchema>

export const DurationInMinutesSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(30),
  v.maxValue(1430),
)

export type DurationInMinutesSchema = v.InferOutput<typeof DurationInMinutesSchema>

export const MaintenanceWindowSchema = v.pipe(
  v.object({
    startTime: v.intersect([
      CronExpressionSchema,
      v.pipe(v.any(), v.description('Displays the start time of the next maintenance window.')),
    ]),
    durationInMinutes: v.intersect([
      DurationInMinutesSchema,
      v.pipe(v.any(), v.description('Displays the duration of the next maintenance window.')),
    ]),
  }),
  v.description(
    'An optional configuration within the <code>SchedulingConfig</code> to setup a recurring maintenance window with a predetermined start time and duration for the rollout of a job document to all devices in a target group for a job.',
  ),
)

export type MaintenanceWindowSchema = v.InferOutput<typeof MaintenanceWindowSchema>

export const MaintenanceWindowsSchema = v.array(MaintenanceWindowSchema)

export type MaintenanceWindowsSchema = v.InferOutput<typeof MaintenanceWindowsSchema>

export const JobTemplateArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:[!-~]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(1600),
)

export type JobTemplateArnSchema = v.InferOutput<typeof JobTemplateArnSchema>

export const JobTemplateIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type JobTemplateIdSchema = v.InferOutput<typeof JobTemplateIdSchema>

export const CreateJobTemplateResponseSchema = v.partial(
  v.object({
    jobTemplateArn: v.intersect([
      JobTemplateArnSchema,
      v.pipe(v.any(), v.description('The ARN of the job template.')),
    ]),
    jobTemplateId: v.intersect([
      JobTemplateIdSchema,
      v.pipe(v.any(), v.description('The unique identifier of the job template.')),
    ]),
  }),
)

export type CreateJobTemplateResponseSchema = v.InferOutput<typeof CreateJobTemplateResponseSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictExceptionSchema = v.InferOutput<typeof ConflictExceptionSchema>

export const PublicKeySchema = v.pipe(v.string(), v.minCodePoints(1))

export type PublicKeySchema = v.InferOutput<typeof PublicKeySchema>

export const PrivateKeySchema = v.pipe(v.string(), v.minCodePoints(1))

export type PrivateKeySchema = v.InferOutput<typeof PrivateKeySchema>

export const KeyPairSchema = v.pipe(
  v.partial(
    v.object({
      PublicKey: v.intersect([PublicKeySchema, v.pipe(v.any(), v.description('The public key.'))]),
      PrivateKey: v.intersect([
        PrivateKeySchema,
        v.pipe(v.any(), v.description('The private key.')),
      ]),
    }),
  ),
  v.description('Describes a key pair.'),
)

export type KeyPairSchema = v.InferOutput<typeof KeyPairSchema>

export const CreateKeysAndCertificateResponseSchema = v.pipe(
  v.partial(
    v.object({
      certificateArn: v.intersect([
        CertificateArnSchema,
        v.pipe(v.any(), v.description('The ARN of the certificate.')),
      ]),
      certificateId: v.intersect([
        CertificateIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the certificate. IoT issues a default subject name for the certificate (for example, IoT Certificate).',
          ),
        ),
      ]),
      certificatePem: v.intersect([
        CertificatePemSchema,
        v.pipe(v.any(), v.description('The certificate data, in PEM format.')),
      ]),
      keyPair: v.intersect([
        KeyPairSchema,
        v.pipe(v.any(), v.description('The generated key pair.')),
      ]),
    }),
  ),
  v.description('The output of the CreateKeysAndCertificate operation.'),
)

export type CreateKeysAndCertificateResponseSchema = v.InferOutput<
  typeof CreateKeysAndCertificateResponseSchema
>

export const MitigationActionArnSchema = v.string()

export type MitigationActionArnSchema = v.InferOutput<typeof MitigationActionArnSchema>

export const MitigationActionIdSchema = v.string()

export type MitigationActionIdSchema = v.InferOutput<typeof MitigationActionIdSchema>

export const CreateMitigationActionResponseSchema = v.partial(
  v.object({
    actionArn: v.intersect([
      MitigationActionArnSchema,
      v.pipe(v.any(), v.description('The ARN for the new mitigation action.')),
    ]),
    actionId: v.intersect([
      MitigationActionIdSchema,
      v.pipe(v.any(), v.description('A unique identifier for the new mitigation action.')),
    ]),
  }),
)

export type CreateMitigationActionResponseSchema = v.InferOutput<
  typeof CreateMitigationActionResponseSchema
>

export const DeviceCertificateUpdateActionSchema = v.literal('DEACTIVATE')

export type DeviceCertificateUpdateActionSchema = v.InferOutput<
  typeof DeviceCertificateUpdateActionSchema
>

export const UpdateDeviceCertificateParamsSchema = v.pipe(
  v.object({
    action: v.intersect([
      DeviceCertificateUpdateActionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The action that you want to apply to the device certificate. The only supported value is <code>DEACTIVATE</code>.',
        ),
      ),
    ]),
  }),
  v.description(
    'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
  ),
)

export type UpdateDeviceCertificateParamsSchema = v.InferOutput<
  typeof UpdateDeviceCertificateParamsSchema
>

export const CACertificateUpdateActionSchema = v.literal('DEACTIVATE')

export type CACertificateUpdateActionSchema = v.InferOutput<typeof CACertificateUpdateActionSchema>

export const UpdateCACertificateParamsSchema = v.pipe(
  v.object({
    action: v.intersect([
      CACertificateUpdateActionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The action that you want to apply to the CA certificate. The only supported value is <code>DEACTIVATE</code>.',
        ),
      ),
    ]),
  }),
  v.description(
    'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
  ),
)

export type UpdateCACertificateParamsSchema = v.InferOutput<typeof UpdateCACertificateParamsSchema>

export const ThingGroupNamesSchema = v.pipe(
  v.array(ThingGroupNameSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type ThingGroupNamesSchema = v.InferOutput<typeof ThingGroupNamesSchema>

export const NullableBooleanSchema = v.boolean()

export type NullableBooleanSchema = v.InferOutput<typeof NullableBooleanSchema>

export const AddThingsToThingGroupParamsSchema = v.pipe(
  v.object({
    thingGroupNames: v.intersect([
      ThingGroupNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          "The list of groups to which you want to add the things that triggered the mitigation action. You can add a thing to a maximum of 10 groups, but you can't add a thing to more than one group in the same hierarchy.",
        ),
      ),
    ]),
    overrideDynamicGroups: v.optional(
      v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies if this mitigation action can move the things that triggered the mitigation action even if they are part of one or more dynamic thing groups.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Parameters used when defining a mitigation action that move a set of things to a thing group.',
  ),
)

export type AddThingsToThingGroupParamsSchema = v.InferOutput<
  typeof AddThingsToThingGroupParamsSchema
>

export const PolicyTemplateNameSchema = v.literal('BLANK_POLICY')

export type PolicyTemplateNameSchema = v.InferOutput<typeof PolicyTemplateNameSchema>

export const ReplaceDefaultPolicyVersionParamsSchema = v.pipe(
  v.object({
    templateName: v.intersect([
      PolicyTemplateNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the template to be applied. The only supported value is <code>BLANK_POLICY</code>.',
        ),
      ),
    ]),
  }),
  v.description(
    'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
  ),
)

export type ReplaceDefaultPolicyVersionParamsSchema = v.InferOutput<
  typeof ReplaceDefaultPolicyVersionParamsSchema
>

export const LogLevelSchema = v.picklist(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED'])

export type LogLevelSchema = v.InferOutput<typeof LogLevelSchema>

export const EnableIoTLoggingParamsSchema = v.pipe(
  v.object({
    roleArnForLogging: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the IAM role used for logging.'),
      ),
    ]),
    logLevel: v.intersect([
      LogLevelSchema,
      v.pipe(v.any(), v.description('Specifies the type of information to be logged.')),
    ]),
  }),
  v.description(
    'Parameters used when defining a mitigation action that enable Amazon Web Services IoT Core logging.',
  ),
)

export type EnableIoTLoggingParamsSchema = v.InferOutput<typeof EnableIoTLoggingParamsSchema>

export const SnsTopicArnSchema = v.pipe(v.string(), v.maxCodePoints(350))

export type SnsTopicArnSchema = v.InferOutput<typeof SnsTopicArnSchema>

export const PublishFindingToSnsParamsSchema = v.pipe(
  v.object({
    topicArn: v.intersect([
      SnsTopicArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the topic to which you want to publish the findings.'),
      ),
    ]),
  }),
  v.description(
    'Parameters to define a mitigation action that publishes findings to Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
  ),
)

export type PublishFindingToSnsParamsSchema = v.InferOutput<typeof PublishFindingToSnsParamsSchema>

export const OTAUpdateIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type OTAUpdateIdSchema = v.InferOutput<typeof OTAUpdateIdSchema>

export const AwsIotJobIdSchema = v.string()

export type AwsIotJobIdSchema = v.InferOutput<typeof AwsIotJobIdSchema>

export const OTAUpdateArnSchema = v.string()

export type OTAUpdateArnSchema = v.InferOutput<typeof OTAUpdateArnSchema>

export const AwsIotJobArnSchema = v.string()

export type AwsIotJobArnSchema = v.InferOutput<typeof AwsIotJobArnSchema>

export const OTAUpdateStatusSchema = v.picklist([
  'CREATE_PENDING',
  'CREATE_IN_PROGRESS',
  'CREATE_COMPLETE',
  'CREATE_FAILED',
  'DELETE_IN_PROGRESS',
  'DELETE_FAILED',
])

export type OTAUpdateStatusSchema = v.InferOutput<typeof OTAUpdateStatusSchema>

export const CreateOTAUpdateResponseSchema = v.partial(
  v.object({
    otaUpdateId: v.intersect([
      OTAUpdateIdSchema,
      v.pipe(v.any(), v.description('The OTA update ID.')),
    ]),
    awsIotJobId: v.intersect([
      AwsIotJobIdSchema,
      v.pipe(v.any(), v.description('The IoT job ID associated with the OTA update.')),
    ]),
    otaUpdateArn: v.intersect([
      OTAUpdateArnSchema,
      v.pipe(v.any(), v.description('The OTA update ARN.')),
    ]),
    awsIotJobArn: v.intersect([
      AwsIotJobArnSchema,
      v.pipe(v.any(), v.description('The IoT job ARN associated with the OTA update.')),
    ]),
    otaUpdateStatus: v.intersect([
      OTAUpdateStatusSchema,
      v.pipe(v.any(), v.description('The OTA update status.')),
    ]),
  }),
)

export type CreateOTAUpdateResponseSchema = v.InferOutput<typeof CreateOTAUpdateResponseSchema>

export const TargetSchema = v.string()

export type TargetSchema = v.InferOutput<typeof TargetSchema>

export const ProtocolSchema = v.picklist(['MQTT', 'HTTP'])

export type ProtocolSchema = v.InferOutput<typeof ProtocolSchema>

export const MaximumPerMinuteSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1000),
)

export type MaximumPerMinuteSchema = v.InferOutput<typeof MaximumPerMinuteSchema>

export const AwsJobRolloutRatePerMinuteSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1000),
)

export type AwsJobRolloutRatePerMinuteSchema = v.InferOutput<
  typeof AwsJobRolloutRatePerMinuteSchema
>

export const AwsJobRolloutIncrementFactorSchema = v.number()

export type AwsJobRolloutIncrementFactorSchema = v.InferOutput<
  typeof AwsJobRolloutIncrementFactorSchema
>

export const AwsJobRateIncreaseCriteriaNumberOfThingsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
)

export type AwsJobRateIncreaseCriteriaNumberOfThingsSchema = v.InferOutput<
  typeof AwsJobRateIncreaseCriteriaNumberOfThingsSchema
>

export const AwsJobRateIncreaseCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      numberOfNotifiedThings: v.intersect([
        AwsJobRateIncreaseCriteriaNumberOfThingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'When this number of things have been notified, it will initiate an increase in the rollout rate.',
          ),
        ),
      ]),
      numberOfSucceededThings: v.intersect([
        AwsJobRateIncreaseCriteriaNumberOfThingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'When this number of things have succeeded in their job execution, it will initiate an increase in the rollout rate.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The criteria to initiate the increase in rate of rollout for a job.'),
)

export type AwsJobRateIncreaseCriteriaSchema = v.InferOutput<
  typeof AwsJobRateIncreaseCriteriaSchema
>

export const AwsJobExponentialRolloutRateSchema = v.pipe(
  v.object({
    baseRatePerMinute: v.intersect([
      AwsJobRolloutRatePerMinuteSchema,
      v.pipe(
        v.any(),
        v.description(
          'The minimum number of things that will be notified of a pending job, per minute, at the start of the job rollout. This is the initial rate of the rollout.',
        ),
      ),
    ]),
    incrementFactor: v.intersect([
      AwsJobRolloutIncrementFactorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The rate of increase for a job rollout. The number of things notified is multiplied by this factor.',
        ),
      ),
    ]),
    rateIncreaseCriteria: v.intersect([
      AwsJobRateIncreaseCriteriaSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The criteria to initiate the increase in rate of rollout for a job.</p> <p>Amazon Web Services IoT Core supports up to one digit after the decimal (for example, 1.5, but not 1.55).</p>',
        ),
      ),
    ]),
  }),
  v.description(
    'The rate of increase for a job rollout. This parameter allows you to define an exponential rate increase for a job rollout.',
  ),
)

export type AwsJobExponentialRolloutRateSchema = v.InferOutput<
  typeof AwsJobExponentialRolloutRateSchema
>

export const ExpiresInSecondsSchema = v.pipe(v.number(), v.integer())

export type ExpiresInSecondsSchema = v.InferOutput<typeof ExpiresInSecondsSchema>

export const AwsJobAbortCriteriaFailureTypeSchema = v.picklist([
  'FAILED',
  'REJECTED',
  'TIMED_OUT',
  'ALL',
])

export type AwsJobAbortCriteriaFailureTypeSchema = v.InferOutput<
  typeof AwsJobAbortCriteriaFailureTypeSchema
>

export const AwsJobAbortCriteriaAbortActionSchema = v.literal('CANCEL')

export type AwsJobAbortCriteriaAbortActionSchema = v.InferOutput<
  typeof AwsJobAbortCriteriaAbortActionSchema
>

export const AwsJobAbortCriteriaAbortThresholdPercentageSchema = v.pipe(v.number(), v.maxValue(100))

export type AwsJobAbortCriteriaAbortThresholdPercentageSchema = v.InferOutput<
  typeof AwsJobAbortCriteriaAbortThresholdPercentageSchema
>

export const AwsJobAbortCriteriaMinimumNumberOfExecutedThingsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
)

export type AwsJobAbortCriteriaMinimumNumberOfExecutedThingsSchema = v.InferOutput<
  typeof AwsJobAbortCriteriaMinimumNumberOfExecutedThingsSchema
>

export const AwsJobAbortCriteriaSchema = v.pipe(
  v.object({
    failureType: v.intersect([
      AwsJobAbortCriteriaFailureTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of job execution failures that can initiate a job abort.'),
      ),
    ]),
    action: v.intersect([
      AwsJobAbortCriteriaAbortActionSchema,
      v.pipe(v.any(), v.description('The type of job action to take to initiate the job abort.')),
    ]),
    thresholdPercentage: v.intersect([
      AwsJobAbortCriteriaAbortThresholdPercentageSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The minimum percentage of job execution failures that must occur to initiate the job abort.</p> <p>Amazon Web Services IoT Core supports up to two digits after the decimal (for example, 10.9 and 10.99, but not 10.999).</p>',
        ),
      ),
    ]),
    minNumberOfExecutedThings: v.intersect([
      AwsJobAbortCriteriaMinimumNumberOfExecutedThingsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The minimum number of things which must receive job execution notifications before the job can be aborted.',
        ),
      ),
    ]),
  }),
  v.description('The criteria that determine when and how a job abort takes place.'),
)

export type AwsJobAbortCriteriaSchema = v.InferOutput<typeof AwsJobAbortCriteriaSchema>

export const AwsJobAbortCriteriaListSchema = v.pipe(
  v.array(AwsJobAbortCriteriaSchema),
  v.minLength(1),
)

export type AwsJobAbortCriteriaListSchema = v.InferOutput<typeof AwsJobAbortCriteriaListSchema>

export const AwsJobTimeoutInProgressTimeoutInMinutesSchema = v.pipe(v.number(), v.integer())

export type AwsJobTimeoutInProgressTimeoutInMinutesSchema = v.InferOutput<
  typeof AwsJobTimeoutInProgressTimeoutInMinutesSchema
>

export const FileNameSchema = v.string()

export type FileNameSchema = v.InferOutput<typeof FileNameSchema>

export const FileTypeSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))

export type FileTypeSchema = v.InferOutput<typeof FileTypeSchema>

export const OTAUpdateFileVersionSchema = v.string()

export type OTAUpdateFileVersionSchema = v.InferOutput<typeof OTAUpdateFileVersionSchema>

export const StreamIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type StreamIdSchema = v.InferOutput<typeof StreamIdSchema>

export const FileIdSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))

export type FileIdSchema = v.InferOutput<typeof FileIdSchema>

export const StreamSchema = v.pipe(
  v.partial(
    v.object({
      streamId: v.intersect([StreamIdSchema, v.pipe(v.any(), v.description('The stream ID.'))]),
      fileId: v.intersect([
        FileIdSchema,
        v.pipe(v.any(), v.description('The ID of a file associated with a stream.')),
      ]),
    }),
  ),
  v.description('Describes a group of files that can be streamed.'),
)

export type StreamSchema = v.InferOutput<typeof StreamSchema>

export const S3BucketSchema = v.pipe(v.string(), v.minCodePoints(1))

export type S3BucketSchema = v.InferOutput<typeof S3BucketSchema>

export const S3KeySchema = v.pipe(v.string(), v.minCodePoints(1))

export type S3KeySchema = v.InferOutput<typeof S3KeySchema>

export const S3VersionSchema = v.string()

export type S3VersionSchema = v.InferOutput<typeof S3VersionSchema>

export const S3LocationSchema = v.pipe(
  v.partial(
    v.object({
      bucket: v.intersect([S3BucketSchema, v.pipe(v.any(), v.description('The S3 bucket.'))]),
      key: v.intersect([S3KeySchema, v.pipe(v.any(), v.description('The S3 key.'))]),
      version: v.intersect([
        S3VersionSchema,
        v.pipe(v.any(), v.description('The S3 bucket version.')),
      ]),
    }),
  ),
  v.description('The S3 location.'),
)

export type S3LocationSchema = v.InferOutput<typeof S3LocationSchema>

export const FileLocationSchema = v.pipe(
  v.partial(
    v.object({
      stream: v.intersect([
        StreamSchema,
        v.pipe(v.any(), v.description('The stream that contains the OTA update.')),
      ]),
      s3Location: v.intersect([
        S3LocationSchema,
        v.pipe(v.any(), v.description('The location of the updated firmware in S3.')),
      ]),
    }),
  ),
  v.description('The location of the OTA update.'),
)

export type FileLocationSchema = v.InferOutput<typeof FileLocationSchema>

export const SigningJobIdSchema = v.string()

export type SigningJobIdSchema = v.InferOutput<typeof SigningJobIdSchema>

export const PlatformSchema = v.string()

export type PlatformSchema = v.InferOutput<typeof PlatformSchema>

export const CertificatePathOnDeviceSchema = v.string()

export type CertificatePathOnDeviceSchema = v.InferOutput<typeof CertificatePathOnDeviceSchema>

export const SigningProfileParameterSchema = v.pipe(
  v.partial(
    v.object({
      certificateArn: v.intersect([
        CertificateArnSchema,
        v.pipe(v.any(), v.description('Certificate ARN.')),
      ]),
      platform: v.intersect([
        PlatformSchema,
        v.pipe(v.any(), v.description('The hardware platform of your device.')),
      ]),
      certificatePathOnDevice: v.intersect([
        CertificatePathOnDeviceSchema,
        v.pipe(
          v.any(),
          v.description('The location of the code-signing certificate on your device.'),
        ),
      ]),
    }),
  ),
  v.description('Describes the code-signing profile.'),
)

export type SigningProfileParameterSchema = v.InferOutput<typeof SigningProfileParameterSchema>

export const SigningProfileNameSchema = v.string()

export type SigningProfileNameSchema = v.InferOutput<typeof SigningProfileNameSchema>

export const PrefixSchema = v.string()

export type PrefixSchema = v.InferOutput<typeof PrefixSchema>

export const S3DestinationSchema = v.pipe(
  v.partial(
    v.object({
      bucket: v.intersect([
        S3BucketSchema,
        v.pipe(v.any(), v.description('The S3 bucket that contains the updated firmware.')),
      ]),
      prefix: v.intersect([PrefixSchema, v.pipe(v.any(), v.description('The S3 prefix.'))]),
    }),
  ),
  v.description('Describes the location of updated firmware in S3.'),
)

export type S3DestinationSchema = v.InferOutput<typeof S3DestinationSchema>

export const DestinationSchema = v.pipe(
  v.partial(
    v.object({
      s3Destination: v.intersect([
        S3DestinationSchema,
        v.pipe(v.any(), v.description('Describes the location in S3 of the updated firmware.')),
      ]),
    }),
  ),
  v.description('Describes the location of the updated firmware.'),
)

export type DestinationSchema = v.InferOutput<typeof DestinationSchema>

export const StartSigningJobParameterSchema = v.pipe(
  v.partial(
    v.object({
      signingProfileParameter: v.intersect([
        SigningProfileParameterSchema,
        v.pipe(v.any(), v.description('Describes the code-signing profile.')),
      ]),
      signingProfileName: v.intersect([
        SigningProfileNameSchema,
        v.pipe(v.any(), v.description('The code-signing profile name.')),
      ]),
      destination: v.intersect([
        DestinationSchema,
        v.pipe(v.any(), v.description('The location to write the code-signed file.')),
      ]),
    }),
  ),
  v.description('Information required to start a signing job.'),
)

export type StartSigningJobParameterSchema = v.InferOutput<typeof StartSigningJobParameterSchema>

export const SignatureSchema = v.string()

export type SignatureSchema = v.InferOutput<typeof SignatureSchema>

export const CodeSigningSignatureSchema = v.pipe(
  v.partial(
    v.object({
      inlineDocument: v.intersect([
        SignatureSchema,
        v.pipe(
          v.any(),
          v.description('A base64 encoded binary representation of the code signing signature.'),
        ),
      ]),
    }),
  ),
  v.description('Describes the signature for a file.'),
)

export type CodeSigningSignatureSchema = v.InferOutput<typeof CodeSigningSignatureSchema>

export const CertificateNameSchema = v.string()

export type CertificateNameSchema = v.InferOutput<typeof CertificateNameSchema>

export const InlineDocumentSchema = v.string()

export type InlineDocumentSchema = v.InferOutput<typeof InlineDocumentSchema>

export const CodeSigningCertificateChainSchema = v.pipe(
  v.partial(
    v.object({
      certificateName: v.intersect([
        CertificateNameSchema,
        v.pipe(v.any(), v.description('The name of the certificate.')),
      ]),
      inlineDocument: v.intersect([
        InlineDocumentSchema,
        v.pipe(
          v.any(),
          v.description(
            'A base64 encoded binary representation of the code signing certificate chain.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the certificate chain being used when code signing a file.'),
)

export type CodeSigningCertificateChainSchema = v.InferOutput<
  typeof CodeSigningCertificateChainSchema
>

export const HashAlgorithmSchema = v.string()

export type HashAlgorithmSchema = v.InferOutput<typeof HashAlgorithmSchema>

export const SignatureAlgorithmSchema = v.string()

export type SignatureAlgorithmSchema = v.InferOutput<typeof SignatureAlgorithmSchema>

export const CustomCodeSigningSchema = v.pipe(
  v.partial(
    v.object({
      signature: v.intersect([
        CodeSigningSignatureSchema,
        v.pipe(v.any(), v.description('The signature for the file.')),
      ]),
      certificateChain: v.intersect([
        CodeSigningCertificateChainSchema,
        v.pipe(v.any(), v.description('The certificate chain.')),
      ]),
      hashAlgorithm: v.intersect([
        HashAlgorithmSchema,
        v.pipe(
          v.any(),
          v.description(
            'The hash algorithm used to code sign the file. You can use a string as the algorithm name if the target over-the-air (OTA) update devices are able to verify the signature that was generated using the same signature algorithm. For example, FreeRTOS uses <code>SHA256</code> or <code>SHA1</code>, so you can pass either of them based on which was used for generating the signature.',
          ),
        ),
      ]),
      signatureAlgorithm: v.intersect([
        SignatureAlgorithmSchema,
        v.pipe(
          v.any(),
          v.description(
            'The signature algorithm used to code sign the file. You can use a string as the algorithm name if the target over-the-air (OTA) update devices are able to verify the signature that was generated using the same signature algorithm. For example, FreeRTOS uses <code>ECDSA</code> or <code>RSA</code>, so you can pass either of them based on which was used for generating the signature.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a custom method used to code sign a file.'),
)

export type CustomCodeSigningSchema = v.InferOutput<typeof CustomCodeSigningSchema>

export const CodeSigningSchema = v.pipe(
  v.partial(
    v.object({
      awsSignerJobId: v.intersect([
        SigningJobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the <code>AWSSignerJob</code> which was created to sign the file.',
          ),
        ),
      ]),
      startSigningJobParameter: v.intersect([
        StartSigningJobParameterSchema,
        v.pipe(v.any(), v.description('Describes the code-signing job.')),
      ]),
      customCodeSigning: v.intersect([
        CustomCodeSigningSchema,
        v.pipe(v.any(), v.description('A custom method for code signing a file.')),
      ]),
    }),
  ),
  v.description('Describes the method to use when code signing a file.'),
)

export type CodeSigningSchema = v.InferOutput<typeof CodeSigningSchema>

export const ValueSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(4096),
)

export type ValueSchema = v.InferOutput<typeof ValueSchema>

export const AttributesMapSchema = v.record(v.string(), ValueSchema)

export type AttributesMapSchema = v.InferOutput<typeof AttributesMapSchema>

export const OTAUpdateFileSchema = v.pipe(
  v.partial(
    v.object({
      fileName: v.intersect([
        FileNameSchema,
        v.pipe(v.any(), v.description('The name of the file.')),
      ]),
      fileType: v.intersect([
        FileTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'An integer value you can include in the job document to allow your devices to identify the type of file received from the cloud.',
          ),
        ),
      ]),
      fileVersion: v.intersect([
        OTAUpdateFileVersionSchema,
        v.pipe(v.any(), v.description('The file version.')),
      ]),
      fileLocation: v.intersect([
        FileLocationSchema,
        v.pipe(v.any(), v.description('The location of the updated firmware.')),
      ]),
      codeSigning: v.intersect([
        CodeSigningSchema,
        v.pipe(v.any(), v.description('The code signing method of the file.')),
      ]),
      attributes: v.intersect([
        AttributesMapSchema,
        v.pipe(v.any(), v.description('A list of name/attribute pairs.')),
      ]),
    }),
  ),
  v.description('Describes a file to be associated with an OTA update.'),
)

export type OTAUpdateFileSchema = v.InferOutput<typeof OTAUpdateFileSchema>

export const PolicyArnSchema = v.string()

export type PolicyArnSchema = v.InferOutput<typeof PolicyArnSchema>

export const PolicyDocumentSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(404600),
)

export type PolicyDocumentSchema = v.InferOutput<typeof PolicyDocumentSchema>

export const CreatePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      policyName: v.intersect([
        PolicyNameSchema,
        v.pipe(v.any(), v.description('The policy name.')),
      ]),
      policyArn: v.intersect([PolicyArnSchema, v.pipe(v.any(), v.description('The policy ARN.'))]),
      policyDocument: v.intersect([
        PolicyDocumentSchema,
        v.pipe(v.any(), v.description('The JSON document that describes the policy.')),
      ]),
      policyVersionId: v.intersect([
        PolicyVersionIdSchema,
        v.pipe(v.any(), v.description('The policy version ID.')),
      ]),
    }),
  ),
  v.description('The output from the CreatePolicy operation.'),
)

export type CreatePolicyResponseSchema = v.InferOutput<typeof CreatePolicyResponseSchema>

export const MalformedPolicyExceptionSchema = v.any()

export type MalformedPolicyExceptionSchema = v.InferOutput<typeof MalformedPolicyExceptionSchema>

export const IsDefaultVersionSchema = v.boolean()

export type IsDefaultVersionSchema = v.InferOutput<typeof IsDefaultVersionSchema>

export const CreatePolicyVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      policyArn: v.intersect([PolicyArnSchema, v.pipe(v.any(), v.description('The policy ARN.'))]),
      policyDocument: v.intersect([
        PolicyDocumentSchema,
        v.pipe(v.any(), v.description('The JSON document that describes the policy.')),
      ]),
      policyVersionId: v.intersect([
        PolicyVersionIdSchema,
        v.pipe(v.any(), v.description('The policy version ID.')),
      ]),
      isDefaultVersion: v.intersect([
        IsDefaultVersionSchema,
        v.pipe(v.any(), v.description('Specifies whether the policy version is the default.')),
      ]),
    }),
  ),
  v.description('The output of the CreatePolicyVersion operation.'),
)

export type CreatePolicyVersionResponseSchema = v.InferOutput<
  typeof CreatePolicyVersionResponseSchema
>

export const VersionsLimitExceededExceptionSchema = v.any()

export type VersionsLimitExceededExceptionSchema = v.InferOutput<
  typeof VersionsLimitExceededExceptionSchema
>

export const DateTypeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateTypeSchema = v.InferOutput<typeof DateTypeSchema>

export const CreateProvisioningClaimResponseSchema = v.partial(
  v.object({
    certificateId: v.intersect([
      CertificateIdSchema,
      v.pipe(v.any(), v.description('The ID of the certificate.')),
    ]),
    certificatePem: v.intersect([
      CertificatePemSchema,
      v.pipe(v.any(), v.description('The provisioning claim certificate.')),
    ]),
    keyPair: v.intersect([
      KeyPairSchema,
      v.pipe(v.any(), v.description('The provisioning claim key pair.')),
    ]),
    expiration: v.intersect([
      DateTypeSchema,
      v.pipe(v.any(), v.description('The provisioning claim expiration time.')),
    ]),
  }),
)

export type CreateProvisioningClaimResponseSchema = v.InferOutput<
  typeof CreateProvisioningClaimResponseSchema
>

export const TemplateArnSchema = v.string()

export type TemplateArnSchema = v.InferOutput<typeof TemplateArnSchema>

export const TemplateNameSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9A-Za-z_-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(36),
)

export type TemplateNameSchema = v.InferOutput<typeof TemplateNameSchema>

export const TemplateVersionIdSchema = v.pipe(v.number(), v.integer())

export type TemplateVersionIdSchema = v.InferOutput<typeof TemplateVersionIdSchema>

export const CreateProvisioningTemplateResponseSchema = v.partial(
  v.object({
    templateArn: v.intersect([
      TemplateArnSchema,
      v.pipe(v.any(), v.description('The ARN that identifies the provisioning template.')),
    ]),
    templateName: v.intersect([
      TemplateNameSchema,
      v.pipe(v.any(), v.description('The name of the provisioning template.')),
    ]),
    defaultVersionId: v.intersect([
      TemplateVersionIdSchema,
      v.pipe(v.any(), v.description('The default version of the provisioning template.')),
    ]),
  }),
)

export type CreateProvisioningTemplateResponseSchema = v.InferOutput<
  typeof CreateProvisioningTemplateResponseSchema
>

export const PayloadVersionSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9-]+$/),
  v.minCodePoints(10),
  v.maxCodePoints(32),
)

export type PayloadVersionSchema = v.InferOutput<typeof PayloadVersionSchema>

export const CreateProvisioningTemplateVersionResponseSchema = v.partial(
  v.object({
    templateArn: v.intersect([
      TemplateArnSchema,
      v.pipe(v.any(), v.description('The ARN that identifies the provisioning template.')),
    ]),
    templateName: v.intersect([
      TemplateNameSchema,
      v.pipe(v.any(), v.description('The name of the provisioning template.')),
    ]),
    versionId: v.intersect([
      TemplateVersionIdSchema,
      v.pipe(v.any(), v.description('The version of the provisioning template.')),
    ]),
    isDefaultVersion: v.intersect([
      IsDefaultVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'True if the provisioning template version is the default version, otherwise false.',
        ),
      ),
    ]),
  }),
)

export type CreateProvisioningTemplateVersionResponseSchema = v.InferOutput<
  typeof CreateProvisioningTemplateVersionResponseSchema
>

export const RoleAliasSchema = v.pipe(
  v.string(),
  v.regex(/[\w=,@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type RoleAliasSchema = v.InferOutput<typeof RoleAliasSchema>

export const CreateRoleAliasResponseSchema = v.partial(
  v.object({
    roleAlias: v.intersect([RoleAliasSchema, v.pipe(v.any(), v.description('The role alias.'))]),
    roleAliasArn: v.intersect([
      RoleAliasArnSchema,
      v.pipe(v.any(), v.description('The role alias ARN.')),
    ]),
  }),
)

export type CreateRoleAliasResponseSchema = v.InferOutput<typeof CreateRoleAliasResponseSchema>

export const ScheduledAuditArnSchema = v.string()

export type ScheduledAuditArnSchema = v.InferOutput<typeof ScheduledAuditArnSchema>

export const CreateScheduledAuditResponseSchema = v.partial(
  v.object({
    scheduledAuditArn: v.intersect([
      ScheduledAuditArnSchema,
      v.pipe(v.any(), v.description('The ARN of the scheduled audit.')),
    ]),
  }),
)

export type CreateScheduledAuditResponseSchema = v.InferOutput<
  typeof CreateScheduledAuditResponseSchema
>

export const AuditCheckNameSchema = v.pipe(
  v.string(),
  v.description(
    'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
  ),
)

export type AuditCheckNameSchema = v.InferOutput<typeof AuditCheckNameSchema>

export const SecurityProfileNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type SecurityProfileNameSchema = v.InferOutput<typeof SecurityProfileNameSchema>

export const SecurityProfileArnSchema = v.string()

export type SecurityProfileArnSchema = v.InferOutput<typeof SecurityProfileArnSchema>

export const CreateSecurityProfileResponseSchema = v.partial(
  v.object({
    securityProfileName: v.intersect([
      SecurityProfileNameSchema,
      v.pipe(v.any(), v.description('The name you gave to the security profile.')),
    ]),
    securityProfileArn: v.intersect([
      SecurityProfileArnSchema,
      v.pipe(v.any(), v.description('The ARN of the security profile.')),
    ]),
  }),
)

export type CreateSecurityProfileResponseSchema = v.InferOutput<
  typeof CreateSecurityProfileResponseSchema
>

export const BehaviorNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type BehaviorNameSchema = v.InferOutput<typeof BehaviorNameSchema>

export const BehaviorMetricSchema = v.string()

export type BehaviorMetricSchema = v.InferOutput<typeof BehaviorMetricSchema>

export const DimensionValueOperatorSchema = v.picklist(['IN', 'NOT_IN'])

export type DimensionValueOperatorSchema = v.InferOutput<typeof DimensionValueOperatorSchema>

export const MetricDimensionSchema = v.pipe(
  v.object({
    dimensionName: v.intersect([
      DimensionNameSchema,
      v.pipe(v.any(), v.description('A unique identifier for the dimension.')),
    ]),
    operator: v.optional(
      v.intersect([
        DimensionValueOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            "Defines how the <code>dimensionValues</code> of a dimension are interpreted. For example, for dimension type TOPIC_FILTER, the <code>IN</code> operator, a message will be counted only if its topic matches one of the topic filters. With <code>NOT_IN</code> operator, a message will be counted only if it doesn't match any of the topic filters. The operator is optional: if it's not provided (is <code>null</code>), it will be interpreted as <code>IN</code>.",
          ),
        ),
      ]),
    ),
  }),
  v.description('The dimension of a metric.'),
)

export type MetricDimensionSchema = v.InferOutput<typeof MetricDimensionSchema>

export const ComparisonOperatorSchema = v.picklist([
  'less-than',
  'less-than-equals',
  'greater-than',
  'greater-than-equals',
  'in-cidr-set',
  'not-in-cidr-set',
  'in-port-set',
  'not-in-port-set',
  'in-set',
  'not-in-set',
])

export type ComparisonOperatorSchema = v.InferOutput<typeof ComparisonOperatorSchema>

export const UnsignedLongSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type UnsignedLongSchema = v.InferOutput<typeof UnsignedLongSchema>

export const CidrSchema = v.pipe(
  v.string(),
  v.regex(/[a-fA-F0-9:\.\/]+/),
  v.minCodePoints(2),
  v.maxCodePoints(43),
)

export type CidrSchema = v.InferOutput<typeof CidrSchema>

export const CidrsSchema = v.array(CidrSchema)

export type CidrsSchema = v.InferOutput<typeof CidrsSchema>

export const PortSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535))

export type PortSchema = v.InferOutput<typeof PortSchema>

export const PortsSchema = v.array(PortSchema)

export type PortsSchema = v.InferOutput<typeof PortsSchema>

export const NumberSchema = v.number()

export type NumberSchema = v.InferOutput<typeof NumberSchema>

export const NumberListSchema = v.array(NumberSchema)

export type NumberListSchema = v.InferOutput<typeof NumberListSchema>

export const StringValueSchema = v.string()

export type StringValueSchema = v.InferOutput<typeof StringValueSchema>

export const StringListSchema = v.array(StringValueSchema)

export type StringListSchema = v.InferOutput<typeof StringListSchema>

export const MetricValueSchema = v.pipe(
  v.partial(
    v.object({
      count: v.intersect([
        UnsignedLongSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the <code>comparisonOperator</code> calls for a numeric value, use this to specify that numeric value to be compared with the <code>metric</code>.',
          ),
        ),
      ]),
      cidrs: v.intersect([
        CidrsSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the <code>comparisonOperator</code> calls for a set of CIDRs, use this to specify that set to be compared with the <code>metric</code>.',
          ),
        ),
      ]),
      ports: v.intersect([
        PortsSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the <code>comparisonOperator</code> calls for a set of ports, use this to specify that set to be compared with the <code>metric</code>.',
          ),
        ),
      ]),
      number: v.intersect([
        NumberSchema,
        v.pipe(v.any(), v.description(' The numeral value of a metric. ')),
      ]),
      numbers: v.intersect([
        NumberListSchema,
        v.pipe(v.any(), v.description(' The numeral values of a metric. ')),
      ]),
      strings: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description(' The string values of a metric. ')),
      ]),
    }),
  ),
  v.description('The value to be compared with the <code>metric</code>.'),
)

export type MetricValueSchema = v.InferOutput<typeof MetricValueSchema>

export const DurationSecondsSchema = v.pipe(v.number(), v.integer())

export type DurationSecondsSchema = v.InferOutput<typeof DurationSecondsSchema>

export const ConsecutiveDatapointsToAlarmSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(10),
)

export type ConsecutiveDatapointsToAlarmSchema = v.InferOutput<
  typeof ConsecutiveDatapointsToAlarmSchema
>

export const ConsecutiveDatapointsToClearSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(10),
)

export type ConsecutiveDatapointsToClearSchema = v.InferOutput<
  typeof ConsecutiveDatapointsToClearSchema
>

export const EvaluationStatisticSchema = v.pipe(
  v.string(),
  v.regex(/(p0|p0\.1|p0\.01|p1|p10|p50|p90|p99|p99\.9|p99\.99|p100)/),
)

export type EvaluationStatisticSchema = v.InferOutput<typeof EvaluationStatisticSchema>

export const StatisticalThresholdSchema = v.pipe(
  v.partial(
    v.object({
      statistic: v.intersect([
        EvaluationStatisticSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentile that resolves to a threshold value by which compliance with a behavior is determined. Metrics are collected over the specified period (<code>durationSeconds</code>) from all reporting devices in your account and statistical ranks are calculated. Then, the measurements from a device are collected over the same period. If the accumulated measurements from the device fall above or below (<code>comparisonOperator</code>) the value associated with the percentile specified, then the device is considered to be in compliance with the behavior, otherwise a violation occurs.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A statistical ranking (percentile) that indicates a threshold value by which a behavior is determined to be in compliance or in violation of the behavior.',
  ),
)

export type StatisticalThresholdSchema = v.InferOutput<typeof StatisticalThresholdSchema>

export const ConfidenceLevelSchema = v.picklist(['LOW', 'MEDIUM', 'HIGH'])

export type ConfidenceLevelSchema = v.InferOutput<typeof ConfidenceLevelSchema>

export const MachineLearningDetectionConfigSchema = v.pipe(
  v.object({
    confidenceLevel: v.intersect([
      ConfidenceLevelSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The sensitivity of anomalous behavior evaluation. Can be <code>Low</code>, <code>Medium</code>, or <code>High</code>. ',
        ),
      ),
    ]),
  }),
  v.description(' The configuration of an ML Detect Security Profile. '),
)

export type MachineLearningDetectionConfigSchema = v.InferOutput<
  typeof MachineLearningDetectionConfigSchema
>

export const BehaviorCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      comparisonOperator: v.intersect([
        ComparisonOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The operator that relates the thing measured (<code>metric</code>) to the criteria (containing a <code>value</code> or <code>statisticalThreshold</code>). Valid operators include:</p> <ul> <li> <p> <code>string-list</code>: <code>in-set</code> and <code>not-in-set</code> </p> </li> <li> <p> <code>number-list</code>: <code>in-set</code> and <code>not-in-set</code> </p> </li> <li> <p> <code>ip-address-list</code>: <code>in-cidr-set</code> and <code>not-in-cidr-set</code> </p> </li> <li> <p> <code>number</code>: <code>less-than</code>, <code>less-than-equals</code>, <code>greater-than</code>, and <code>greater-than-equals</code> </p> </li> </ul>',
          ),
        ),
      ]),
      value: v.intersect([
        MetricValueSchema,
        v.pipe(v.any(), v.description('The value to be compared with the <code>metric</code>.')),
      ]),
      durationSeconds: v.intersect([
        DurationSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use this to specify the time duration over which the behavior is evaluated, for those criteria that have a time dimension (for example, <code>NUM_MESSAGES_SENT</code>). For a <code>statisticalThreshhold</code> metric comparison, measurements from all devices are accumulated over this time duration before being used to calculate percentiles, and later, measurements from an individual device are also accumulated over this time duration before being given a percentile rank. Cannot be used with list-based metric datatypes.',
          ),
        ),
      ]),
      consecutiveDatapointsToAlarm: v.intersect([
        ConsecutiveDatapointsToAlarmSchema,
        v.pipe(
          v.any(),
          v.description(
            'If a device is in violation of the behavior for the specified number of consecutive datapoints, an alarm occurs. If not specified, the default is 1.',
          ),
        ),
      ]),
      consecutiveDatapointsToClear: v.intersect([
        ConsecutiveDatapointsToClearSchema,
        v.pipe(
          v.any(),
          v.description(
            'If an alarm has occurred and the offending device is no longer in violation of the behavior for the specified number of consecutive datapoints, the alarm is cleared. If not specified, the default is 1.',
          ),
        ),
      ]),
      statisticalThreshold: v.intersect([
        StatisticalThresholdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A statistical ranking (percentile)that indicates a threshold value by which a behavior is determined to be in compliance or in violation of the behavior.',
          ),
        ),
      ]),
      mlDetectionConfig: v.intersect([
        MachineLearningDetectionConfigSchema,
        v.pipe(v.any(), v.description(' The configuration of an ML Detect ')),
      ]),
    }),
  ),
  v.description('The criteria by which the behavior is determined to be normal.'),
)

export type BehaviorCriteriaSchema = v.InferOutput<typeof BehaviorCriteriaSchema>

export const SuppressAlertsSchema = v.boolean()

export type SuppressAlertsSchema = v.InferOutput<typeof SuppressAlertsSchema>

export const BehaviorSchema = v.pipe(
  v.object({
    name: v.intersect([
      BehaviorNameSchema,
      v.pipe(v.any(), v.description("The name you've given to the behavior.")),
    ]),
    metric: v.optional(
      v.intersect([
        BehaviorMetricSchema,
        v.pipe(v.any(), v.description('What is measured by the behavior.')),
      ]),
    ),
    metricDimension: v.optional(
      v.intersect([
        MetricDimensionSchema,
        v.pipe(
          v.any(),
          v.description(
            "The dimension for a metric in your behavior. For example, using a <code>TOPIC_FILTER</code> dimension, you can narrow down the scope of the metric to only MQTT topics where the name matches the pattern specified in the dimension. This can't be used with custom metrics.",
          ),
        ),
      ]),
    ),
    criteria: v.optional(
      v.intersect([
        BehaviorCriteriaSchema,
        v.pipe(
          v.any(),
          v.description(
            'The criteria that determine if a device is behaving normally in regard to the <code>metric</code>.',
          ),
        ),
      ]),
    ),
    suppressAlerts: v.optional(
      v.intersect([SuppressAlertsSchema, v.pipe(v.any(), v.description(' Suppresses alerts. '))]),
    ),
  }),
  v.description('A Device Defender security profile behavior.'),
)

export type BehaviorSchema = v.InferOutput<typeof BehaviorSchema>

export const AlertTargetArnSchema = v.string()

export type AlertTargetArnSchema = v.InferOutput<typeof AlertTargetArnSchema>

export const AlertTargetSchema = v.pipe(
  v.object({
    alertTargetArn: v.intersect([
      AlertTargetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the notification target to which alerts are sent.',
        ),
      ),
    ]),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the role that grants permission to send alerts to the notification target.',
        ),
      ),
    ]),
  }),
  v.description('A structure containing the alert target ARN and the role ARN.'),
)

export type AlertTargetSchema = v.InferOutput<typeof AlertTargetSchema>

export const MetricToRetainSchema = v.pipe(
  v.object({
    metric: v.intersect([
      BehaviorMetricSchema,
      v.pipe(v.any(), v.description('What is measured by the behavior.')),
    ]),
    metricDimension: v.optional(
      v.intersect([
        MetricDimensionSchema,
        v.pipe(
          v.any(),
          v.description("The dimension of a metric. This can't be used with custom metrics."),
        ),
      ]),
    ),
  }),
  v.description('The metric you want to retain. Dimensions are optional.'),
)

export type MetricToRetainSchema = v.InferOutput<typeof MetricToRetainSchema>

export const StreamArnSchema = v.string()

export type StreamArnSchema = v.InferOutput<typeof StreamArnSchema>

export const StreamDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[^\p{C}]+/u),
  v.maxCodePoints(2028),
)

export type StreamDescriptionSchema = v.InferOutput<typeof StreamDescriptionSchema>

export const StreamVersionSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535))

export type StreamVersionSchema = v.InferOutput<typeof StreamVersionSchema>

export const CreateStreamResponseSchema = v.partial(
  v.object({
    streamId: v.intersect([StreamIdSchema, v.pipe(v.any(), v.description('The stream ID.'))]),
    streamArn: v.intersect([StreamArnSchema, v.pipe(v.any(), v.description('The stream ARN.'))]),
    description: v.intersect([
      StreamDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the stream.')),
    ]),
    streamVersion: v.intersect([
      StreamVersionSchema,
      v.pipe(v.any(), v.description('The version of the stream.')),
    ]),
  }),
)

export type CreateStreamResponseSchema = v.InferOutput<typeof CreateStreamResponseSchema>

export const StreamFileSchema = v.pipe(
  v.partial(
    v.object({
      fileId: v.intersect([FileIdSchema, v.pipe(v.any(), v.description('The file ID.'))]),
      s3Location: v.intersect([
        S3LocationSchema,
        v.pipe(v.any(), v.description('The location of the file in S3.')),
      ]),
    }),
  ),
  v.description('Represents a file to stream.'),
)

export type StreamFileSchema = v.InferOutput<typeof StreamFileSchema>

export const ThingNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ThingNameSchema = v.InferOutput<typeof ThingNameSchema>

export const ThingArnSchema = v.string()

export type ThingArnSchema = v.InferOutput<typeof ThingArnSchema>

export const ThingIdSchema = v.string()

export type ThingIdSchema = v.InferOutput<typeof ThingIdSchema>

export const CreateThingResponseSchema = v.pipe(
  v.partial(
    v.object({
      thingName: v.intersect([
        ThingNameSchema,
        v.pipe(v.any(), v.description('The name of the new thing.')),
      ]),
      thingArn: v.intersect([
        ThingArnSchema,
        v.pipe(v.any(), v.description('The ARN of the new thing.')),
      ]),
      thingId: v.intersect([ThingIdSchema, v.pipe(v.any(), v.description('The thing ID.'))]),
    }),
  ),
  v.description('The output of the CreateThing operation.'),
)

export type CreateThingResponseSchema = v.InferOutput<typeof CreateThingResponseSchema>

export const CreateThingGroupResponseSchema = v.partial(
  v.object({
    thingGroupName: v.intersect([
      ThingGroupNameSchema,
      v.pipe(v.any(), v.description('The thing group name.')),
    ]),
    thingGroupArn: v.intersect([
      ThingGroupArnSchema,
      v.pipe(v.any(), v.description('The thing group ARN.')),
    ]),
    thingGroupId: v.intersect([
      ThingGroupIdSchema,
      v.pipe(v.any(), v.description('The thing group ID.')),
    ]),
  }),
)

export type CreateThingGroupResponseSchema = v.InferOutput<typeof CreateThingGroupResponseSchema>

export const ThingTypeNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ThingTypeNameSchema = v.InferOutput<typeof ThingTypeNameSchema>

export const ThingTypeArnSchema = v.string()

export type ThingTypeArnSchema = v.InferOutput<typeof ThingTypeArnSchema>

export const ThingTypeIdSchema = v.string()

export type ThingTypeIdSchema = v.InferOutput<typeof ThingTypeIdSchema>

export const CreateThingTypeResponseSchema = v.pipe(
  v.partial(
    v.object({
      thingTypeName: v.intersect([
        ThingTypeNameSchema,
        v.pipe(v.any(), v.description('The name of the thing type.')),
      ]),
      thingTypeArn: v.intersect([
        ThingTypeArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the thing type.')),
      ]),
      thingTypeId: v.intersect([
        ThingTypeIdSchema,
        v.pipe(v.any(), v.description('The thing type ID.')),
      ]),
    }),
  ),
  v.description('The output of the CreateThingType operation.'),
)

export type CreateThingTypeResponseSchema = v.InferOutput<typeof CreateThingTypeResponseSchema>

export const ThingTypeDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\p{Graph}\x20]*/u),
  v.maxCodePoints(2028),
)

export type ThingTypeDescriptionSchema = v.InferOutput<typeof ThingTypeDescriptionSchema>

export const AttributeNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_.,@\/:#-]+/),
  v.maxCodePoints(128),
)

export type AttributeNameSchema = v.InferOutput<typeof AttributeNameSchema>

export const SearchableAttributesSchema = v.array(AttributeNameSchema)

export type SearchableAttributesSchema = v.InferOutput<typeof SearchableAttributesSchema>

export const SQLSchema = v.string()

export type SQLSchema = v.InferOutput<typeof SQLSchema>

export const DescriptionSchema = v.string()

export type DescriptionSchema = v.InferOutput<typeof DescriptionSchema>

export const TableNameSchema = v.string()

export type TableNameSchema = v.InferOutput<typeof TableNameSchema>

export const AwsArnSchema = v.string()

export type AwsArnSchema = v.InferOutput<typeof AwsArnSchema>

export const DynamoOperationSchema = v.string()

export type DynamoOperationSchema = v.InferOutput<typeof DynamoOperationSchema>

export const HashKeyFieldSchema = v.string()

export type HashKeyFieldSchema = v.InferOutput<typeof HashKeyFieldSchema>

export const HashKeyValueSchema = v.string()

export type HashKeyValueSchema = v.InferOutput<typeof HashKeyValueSchema>

export const DynamoKeyTypeSchema = v.picklist(['STRING', 'NUMBER'])

export type DynamoKeyTypeSchema = v.InferOutput<typeof DynamoKeyTypeSchema>

export const RangeKeyFieldSchema = v.string()

export type RangeKeyFieldSchema = v.InferOutput<typeof RangeKeyFieldSchema>

export const RangeKeyValueSchema = v.string()

export type RangeKeyValueSchema = v.InferOutput<typeof RangeKeyValueSchema>

export const PayloadFieldSchema = v.string()

export type PayloadFieldSchema = v.InferOutput<typeof PayloadFieldSchema>

export const DynamoDBActionSchema = v.pipe(
  v.object({
    tableName: v.intersect([
      TableNameSchema,
      v.pipe(v.any(), v.description('The name of the DynamoDB table.')),
    ]),
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the IAM role that grants access to the DynamoDB table.'),
      ),
    ]),
    operation: v.optional(
      v.intersect([
        DynamoOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of operation to be performed. This follows the substitution template, so it can be <code>${operation}</code>, but the substitution must result in one of the following: <code>INSERT</code>, <code>UPDATE</code>, or <code>DELETE</code>.',
          ),
        ),
      ]),
    ),
    hashKeyField: v.intersect([
      HashKeyFieldSchema,
      v.pipe(v.any(), v.description('The hash key name.')),
    ]),
    hashKeyValue: v.intersect([
      HashKeyValueSchema,
      v.pipe(v.any(), v.description('The hash key value.')),
    ]),
    hashKeyType: v.optional(
      v.intersect([
        DynamoKeyTypeSchema,
        v.pipe(v.any(), v.description('The hash key type. Valid values are "STRING" or "NUMBER"')),
      ]),
    ),
    rangeKeyField: v.optional(
      v.intersect([RangeKeyFieldSchema, v.pipe(v.any(), v.description('The range key name.'))]),
    ),
    rangeKeyValue: v.optional(
      v.intersect([RangeKeyValueSchema, v.pipe(v.any(), v.description('The range key value.'))]),
    ),
    rangeKeyType: v.optional(
      v.intersect([
        DynamoKeyTypeSchema,
        v.pipe(v.any(), v.description('The range key type. Valid values are "STRING" or "NUMBER"')),
      ]),
    ),
    payloadField: v.optional(
      v.intersect([
        PayloadFieldSchema,
        v.pipe(v.any(), v.description('The action payload. This name can be customized.')),
      ]),
    ),
  }),
  v.description(
    '<p>Describes an action to write to a DynamoDB table.</p> <p>The <code>tableName</code>, <code>hashKeyField</code>, and <code>rangeKeyField</code> values must match the values used when you created the table.</p> <p>The <code>hashKeyValue</code> and <code>rangeKeyvalue</code> fields use a substitution template syntax. These templates provide data at runtime. The syntax is as follows: ${<i>sql-expression</i>}.</p> <p>You can specify any valid expression in a WHERE or SELECT clause, including JSON properties, comparisons, calculations, and functions. For example, the following field uses the third level of the topic:</p> <p> <code>"hashKeyValue": "${topic(3)}"</code> </p> <p>The following field uses the timestamp:</p> <p> <code>"rangeKeyValue": "${timestamp()}"</code> </p>',
  ),
)

export type DynamoDBActionSchema = v.InferOutput<typeof DynamoDBActionSchema>

export const PutItemInputSchema = v.pipe(
  v.object({
    tableName: v.intersect([
      TableNameSchema,
      v.pipe(v.any(), v.description('The table where the message data will be written.')),
    ]),
  }),
  v.description(
    'The input for the DynamoActionVS action that specifies the DynamoDB table to which the message data will be written.',
  ),
)

export type PutItemInputSchema = v.InferOutput<typeof PutItemInputSchema>

export const DynamoDBv2ActionSchema = v.pipe(
  v.object({
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the IAM role that grants access to the DynamoDB table.'),
      ),
    ]),
    putItem: v.intersect([
      PutItemInputSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the DynamoDB table to which the message data will be written. For example:</p> <p> <code>{ "dynamoDBv2": { "roleArn": "aws:iam:12341251:my-role" "putItem": { "tableName": "my-table" } } }</code> </p> <p>Each attribute in the message payload will be written to a separate column in the DynamoDB database.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    "<p>Describes an action to write to a DynamoDB table.</p> <p>This DynamoDB action writes each attribute in the message payload into it's own column in the DynamoDB table.</p>",
  ),
)

export type DynamoDBv2ActionSchema = v.InferOutput<typeof DynamoDBv2ActionSchema>

export const FunctionArnSchema = v.string()

export type FunctionArnSchema = v.InferOutput<typeof FunctionArnSchema>

export const LambdaActionSchema = v.pipe(
  v.object({
    functionArn: v.intersect([
      FunctionArnSchema,
      v.pipe(v.any(), v.description('The ARN of the Lambda function.')),
    ]),
  }),
  v.description('Describes an action to invoke a Lambda function.'),
)

export type LambdaActionSchema = v.InferOutput<typeof LambdaActionSchema>

export const MessageFormatSchema = v.picklist(['RAW', 'JSON'])

export type MessageFormatSchema = v.InferOutput<typeof MessageFormatSchema>

export const SnsActionSchema = v.pipe(
  v.object({
    targetArn: v.intersect([
      AwsArnSchema,
      v.pipe(v.any(), v.description('The ARN of the SNS topic.')),
    ]),
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(v.any(), v.description('The ARN of the IAM role that grants access.')),
    ]),
    messageFormat: v.optional(
      v.intersect([
        MessageFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Optional) The message format of the message to publish. Accepted values are "JSON" and "RAW". The default value of the attribute is "RAW". SNS uses this setting to determine if the payload should be parsed and relevant platform-specific bits of the payload should be extracted. To read more about SNS message formats, see <a href="https://docs.aws.amazon.com/sns/latest/dg/json-formats.html">https://docs.aws.amazon.com/sns/latest/dg/json-formats.html</a> refer to their official documentation.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Describes an action to publish to an Amazon SNS topic.'),
)

export type SnsActionSchema = v.InferOutput<typeof SnsActionSchema>

export const QueueUrlSchema = v.string()

export type QueueUrlSchema = v.InferOutput<typeof QueueUrlSchema>

export const UseBase64Schema = v.boolean()

export type UseBase64Schema = v.InferOutput<typeof UseBase64Schema>

export const SqsActionSchema = v.pipe(
  v.object({
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(v.any(), v.description('The ARN of the IAM role that grants access.')),
    ]),
    queueUrl: v.intersect([
      QueueUrlSchema,
      v.pipe(v.any(), v.description('The URL of the Amazon SQS queue.')),
    ]),
    useBase64: v.optional(
      v.intersect([
        UseBase64Schema,
        v.pipe(v.any(), v.description('Specifies whether to use Base64 encoding.')),
      ]),
    ),
  }),
  v.description('Describes an action to publish data to an Amazon SQS queue.'),
)

export type SqsActionSchema = v.InferOutput<typeof SqsActionSchema>

export const StreamNameSchema = v.string()

export type StreamNameSchema = v.InferOutput<typeof StreamNameSchema>

export const PartitionKeySchema = v.string()

export type PartitionKeySchema = v.InferOutput<typeof PartitionKeySchema>

export const KinesisActionSchema = v.pipe(
  v.object({
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the IAM role that grants access to the Amazon Kinesis stream.'),
      ),
    ]),
    streamName: v.intersect([
      StreamNameSchema,
      v.pipe(v.any(), v.description('The name of the Amazon Kinesis stream.')),
    ]),
    partitionKey: v.optional(
      v.intersect([PartitionKeySchema, v.pipe(v.any(), v.description('The partition key.'))]),
    ),
  }),
  v.description('Describes an action to write data to an Amazon Kinesis stream.'),
)

export type KinesisActionSchema = v.InferOutput<typeof KinesisActionSchema>

export const TopicPatternSchema = v.string()

export type TopicPatternSchema = v.InferOutput<typeof TopicPatternSchema>

export const QosSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1))

export type QosSchema = v.InferOutput<typeof QosSchema>

export const PayloadFormatIndicatorSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(1024),
)

export type PayloadFormatIndicatorSchema = v.InferOutput<typeof PayloadFormatIndicatorSchema>

export const ContentTypeSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))

export type ContentTypeSchema = v.InferOutput<typeof ContentTypeSchema>

export const ResponseTopicSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))

export type ResponseTopicSchema = v.InferOutput<typeof ResponseTopicSchema>

export const CorrelationDataSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))

export type CorrelationDataSchema = v.InferOutput<typeof CorrelationDataSchema>

export const MessageExpirySchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))

export type MessageExpirySchema = v.InferOutput<typeof MessageExpirySchema>

export const UserPropertyKeySchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))

export type UserPropertyKeySchema = v.InferOutput<typeof UserPropertyKeySchema>

export const UserPropertyValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))

export type UserPropertyValueSchema = v.InferOutput<typeof UserPropertyValueSchema>

export const UserPropertySchema = v.pipe(
  v.object({
    key: v.intersect([
      UserPropertyKeySchema,
      v.pipe(v.any(), v.description('A key to be specified in <code>UserProperty</code>.')),
    ]),
    value: v.intersect([
      UserPropertyValueSchema,
      v.pipe(v.any(), v.description('A value to be specified in <code>UserProperty</code>.')),
    ]),
  }),
  v.description(
    'A key-value pair that you define in the header. Both the key and the value are either literal strings or valid <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.',
  ),
)

export type UserPropertySchema = v.InferOutput<typeof UserPropertySchema>

export const UserPropertiesSchema = v.pipe(
  v.array(UserPropertySchema),
  v.minLength(1),
  v.maxLength(100),
)

export type UserPropertiesSchema = v.InferOutput<typeof UserPropertiesSchema>

export const MqttHeadersSchema = v.pipe(
  v.partial(
    v.object({
      payloadFormatIndicator: v.intersect([
        PayloadFormatIndicatorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An <code>Enum</code> string value that indicates whether the payload is formatted as UTF-8.</p> <p>Valid values are <code>UNSPECIFIED_BYTES</code> and <code>UTF8_DATA</code>.</p> <p>For more information, see <a href="https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html#_Toc3901111"> Payload Format Indicator</a> from the MQTT Version 5.0 specification.</p> <p>Supports <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.</p>',
          ),
        ),
      ]),
      contentType: v.intersect([
        ContentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A UTF-8 encoded string that describes the content of the publishing message.</p> <p>For more information, see <a href="https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html#_Toc3901118"> Content Type</a> from the MQTT Version 5.0 specification.</p> <p>Supports <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.</p>',
          ),
        ),
      ]),
      responseTopic: v.intersect([
        ResponseTopicSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A UTF-8 encoded string that\'s used as the topic name for a response message. The response topic is used to describe the topic which the receiver should publish to as part of the request-response flow. The topic must not contain wildcard characters.</p> <p>For more information, see <a href="https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html#_Toc3901114"> Response Topic</a> from the MQTT Version 5.0 specification.</p> <p>Supports <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.</p>',
          ),
        ),
      ]),
      correlationData: v.intersect([
        CorrelationDataSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The base64-encoded binary data used by the sender of the request message to identify which request the response message is for when it\'s received.</p> <p>For more information, see <a href="https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html#_Toc3901115"> Correlation Data</a> from the MQTT Version 5.0 specification.</p> <note> <p> This binary data must be based64-encoded. </p> </note> <p>Supports <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.</p>',
          ),
        ),
      ]),
      messageExpiry: v.intersect([
        MessageExpirySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A user-defined integer value that will persist a message at the message broker for a specified amount of time to ensure that the message will expire if it\'s no longer relevant to the subscriber. The value of <code>messageExpiry</code> represents the number of seconds before it expires. For more information about the limits of <code>messageExpiry</code>, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html">Amazon Web Services IoT Core message broker and protocol limits and quotas </a> from the Amazon Web Services Reference Guide.</p> <p>Supports <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.</p>',
          ),
        ),
      ]),
      userProperties: v.intersect([
        UserPropertiesSchema,
        v.pipe(
          v.any(),
          v.description('An array of key-value pairs that you define in the MQTT5 header.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies MQTT Version 5.0 headers information. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html"> MQTT</a> from Amazon Web Services IoT Core Developer Guide.',
  ),
)

export type MqttHeadersSchema = v.InferOutput<typeof MqttHeadersSchema>

export const RepublishActionSchema = v.pipe(
  v.object({
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(v.any(), v.description('The ARN of the IAM role that grants access.')),
    ]),
    topic: v.intersect([
      TopicPatternSchema,
      v.pipe(v.any(), v.description('The name of the MQTT topic.')),
    ]),
    qos: v.optional(
      v.intersect([
        QosSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Quality of Service (QoS) level to use when republishing messages. The default value is 0.',
          ),
        ),
      ]),
    ),
    headers: v.optional(
      v.intersect([
        MqttHeadersSchema,
        v.pipe(
          v.any(),
          v.description(
            'MQTT Version 5.0 headers information. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html"> MQTT</a> from the Amazon Web Services IoT Core Developer Guide.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Describes an action to republish to another topic.'),
)

export type RepublishActionSchema = v.InferOutput<typeof RepublishActionSchema>

export const BucketNameSchema = v.string()

export type BucketNameSchema = v.InferOutput<typeof BucketNameSchema>

export const KeySchema = v.string()

export type KeySchema = v.InferOutput<typeof KeySchema>

export const CannedAccessControlListSchema = v.picklist([
  'private',
  'public-read',
  'public-read-write',
  'aws-exec-read',
  'authenticated-read',
  'bucket-owner-read',
  'bucket-owner-full-control',
  'log-delivery-write',
])

export type CannedAccessControlListSchema = v.InferOutput<typeof CannedAccessControlListSchema>

export const S3ActionSchema = v.pipe(
  v.object({
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(v.any(), v.description('The ARN of the IAM role that grants access.')),
    ]),
    bucketName: v.intersect([
      BucketNameSchema,
      v.pipe(v.any(), v.description('The Amazon S3 bucket.')),
    ]),
    key: v.intersect([
      KeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The object key. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/list_amazons3.html">Actions, resources, and condition keys for Amazon S3</a>.',
        ),
      ),
    ]),
    cannedAcl: v.optional(
      v.intersect([
        CannedAccessControlListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 canned ACL that controls access to the object identified by the object key. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#canned-acl">S3 canned ACLs</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Describes an action to write data to an Amazon S3 bucket.'),
)

export type S3ActionSchema = v.InferOutput<typeof S3ActionSchema>

export const DeliveryStreamNameSchema = v.string()

export type DeliveryStreamNameSchema = v.InferOutput<typeof DeliveryStreamNameSchema>

export const FirehoseSeparatorSchema = v.pipe(v.string(), v.regex(/([\n\t])|(\r\n)|(,)/))

export type FirehoseSeparatorSchema = v.InferOutput<typeof FirehoseSeparatorSchema>

export const BatchModeSchema = v.boolean()

export type BatchModeSchema = v.InferOutput<typeof BatchModeSchema>

export const FirehoseActionSchema = v.pipe(
  v.object({
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(
        v.any(),
        v.description('The IAM role that grants access to the Amazon Kinesis Firehose stream.'),
      ),
    ]),
    deliveryStreamName: v.intersect([
      DeliveryStreamNameSchema,
      v.pipe(v.any(), v.description('The delivery stream name.')),
    ]),
    separator: v.optional(
      v.intersect([
        FirehoseSeparatorSchema,
        v.pipe(
          v.any(),
          v.description(
            "A character separator that will be used to separate records written to the Firehose stream. Valid values are: '\\n' (newline), '\\t' (tab), '\\r\\n' (Windows newline), ',' (comma).",
          ),
        ),
      ]),
    ),
    batchMode: v.optional(
      v.intersect([
        BatchModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether to deliver the Kinesis Data Firehose stream as a batch by using <a href="https://docs.aws.amazon.com/firehose/latest/APIReference/API_PutRecordBatch.html"> <code>PutRecordBatch</code> </a>. The default value is <code>false</code>.</p> <p>When <code>batchMode</code> is <code>true</code> and the rule\'s SQL statement evaluates to an Array, each Array element forms one record in the <a href="https://docs.aws.amazon.com/firehose/latest/APIReference/API_PutRecordBatch.html"> <code>PutRecordBatch</code> </a> request. The resulting array can\'t have more than 500 records.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Describes an action that writes data to an Amazon Kinesis Firehose stream.'),
)

export type FirehoseActionSchema = v.InferOutput<typeof FirehoseActionSchema>

export const StringSchema = v.string()

export type StringSchema = v.InferOutput<typeof StringSchema>

export const CloudwatchMetricActionSchema = v.pipe(
  v.object({
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(v.any(), v.description('The IAM role that allows access to the CloudWatch metric.')),
    ]),
    metricNamespace: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The CloudWatch metric namespace name.')),
    ]),
    metricName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The CloudWatch metric name.')),
    ]),
    metricValue: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The CloudWatch metric value.')),
    ]),
    metricUnit: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/DeveloperGuide/cloudwatch_concepts.html#Unit">metric unit</a> supported by CloudWatch.',
        ),
      ),
    ]),
    metricTimestamp: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/DeveloperGuide/cloudwatch_concepts.html#about_timestamp">Unix timestamp</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Describes an action that captures a CloudWatch metric.'),
)

export type CloudwatchMetricActionSchema = v.InferOutput<typeof CloudwatchMetricActionSchema>

export const AlarmNameSchema = v.string()

export type AlarmNameSchema = v.InferOutput<typeof AlarmNameSchema>

export const StateReasonSchema = v.string()

export type StateReasonSchema = v.InferOutput<typeof StateReasonSchema>

export const StateValueSchema = v.string()

export type StateValueSchema = v.InferOutput<typeof StateValueSchema>

export const CloudwatchAlarmActionSchema = v.pipe(
  v.object({
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(v.any(), v.description('The IAM role that allows access to the CloudWatch alarm.')),
    ]),
    alarmName: v.intersect([
      AlarmNameSchema,
      v.pipe(v.any(), v.description('The CloudWatch alarm name.')),
    ]),
    stateReason: v.intersect([
      StateReasonSchema,
      v.pipe(v.any(), v.description('The reason for the alarm change.')),
    ]),
    stateValue: v.intersect([
      StateValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value of the alarm state. Acceptable values are: OK, ALARM, INSUFFICIENT_DATA.',
        ),
      ),
    ]),
  }),
  v.description('Describes an action that updates a CloudWatch alarm.'),
)

export type CloudwatchAlarmActionSchema = v.InferOutput<typeof CloudwatchAlarmActionSchema>

export const LogGroupNameSchema = v.string()

export type LogGroupNameSchema = v.InferOutput<typeof LogGroupNameSchema>

export const CloudwatchLogsActionSchema = v.pipe(
  v.object({
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(v.any(), v.description('The IAM role that allows access to the CloudWatch log.')),
    ]),
    logGroupName: v.intersect([
      LogGroupNameSchema,
      v.pipe(v.any(), v.description('The CloudWatch log group to which the action sends data.')),
    ]),
    batchMode: v.optional(
      v.intersect([
        BatchModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether batches of log records will be extracted and uploaded into CloudWatch. Values include <code>true</code> or <code>false</code> <i>(default)</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Describes an action that sends data to CloudWatch Logs.'),
)

export type CloudwatchLogsActionSchema = v.InferOutput<typeof CloudwatchLogsActionSchema>

export const ElasticsearchEndpointSchema = v.pipe(v.string(), v.regex(/https?:\/\/.*/))

export type ElasticsearchEndpointSchema = v.InferOutput<typeof ElasticsearchEndpointSchema>

export const ElasticsearchIndexSchema = v.string()

export type ElasticsearchIndexSchema = v.InferOutput<typeof ElasticsearchIndexSchema>

export const ElasticsearchTypeSchema = v.string()

export type ElasticsearchTypeSchema = v.InferOutput<typeof ElasticsearchTypeSchema>

export const ElasticsearchIdSchema = v.string()

export type ElasticsearchIdSchema = v.InferOutput<typeof ElasticsearchIdSchema>

export const ElasticsearchActionSchema = v.pipe(
  v.object({
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(v.any(), v.description('The IAM role ARN that has access to OpenSearch.')),
    ]),
    endpoint: v.intersect([
      ElasticsearchEndpointSchema,
      v.pipe(v.any(), v.description('The endpoint of your OpenSearch domain.')),
    ]),
    index: v.intersect([
      ElasticsearchIndexSchema,
      v.pipe(v.any(), v.description('The index where you want to store your data.')),
    ]),
    type: v.intersect([
      ElasticsearchTypeSchema,
      v.pipe(v.any(), v.description('The type of document you are storing.')),
    ]),
    id: v.intersect([
      ElasticsearchIdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the document you are storing.')),
    ]),
  }),
  v.description(
    '<p>Describes an action that writes data to an Amazon OpenSearch Service domain.</p> <note> <p>The <code>Elasticsearch</code> action can only be used by existing rule actions. To create a new rule action or to update an existing rule action, use the <code>OpenSearch</code> rule action instead. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_OpenSearchAction.html">OpenSearchAction</a>.</p> </note>',
  ),
)

export type ElasticsearchActionSchema = v.InferOutput<typeof ElasticsearchActionSchema>

export const SalesforceTokenSchema = v.pipe(v.string(), v.minCodePoints(40))

export type SalesforceTokenSchema = v.InferOutput<typeof SalesforceTokenSchema>

export const SalesforceEndpointSchema = v.pipe(
  v.string(),
  v.regex(
    /https:\/\/ingestion-[a-zA-Z0-9]{1,12}\.[a-zA-Z0-9]+\.((sfdc-matrix\.net)|(sfdcnow\.com))\/streams\/\w{1,20}\/\w{1,20}\/event/,
  ),
  v.maxCodePoints(2000),
)

export type SalesforceEndpointSchema = v.InferOutput<typeof SalesforceEndpointSchema>

export const SalesforceActionSchema = v.pipe(
  v.object({
    token: v.intersect([
      SalesforceTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token used to authenticate access to the Salesforce IoT Cloud Input Stream. The token is available from the Salesforce IoT Cloud platform after creation of the Input Stream.',
        ),
      ),
    ]),
    url: v.intersect([
      SalesforceEndpointSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL exposed by the Salesforce IoT Cloud Input Stream. The URL is available from the Salesforce IoT Cloud platform after creation of the Input Stream.',
        ),
      ),
    ]),
  }),
  v.description('Describes an action to write a message to a Salesforce IoT Cloud Input Stream.'),
)

export type SalesforceActionSchema = v.InferOutput<typeof SalesforceActionSchema>

export const ChannelNameSchema = v.string()

export type ChannelNameSchema = v.InferOutput<typeof ChannelNameSchema>

export const IotAnalyticsActionSchema = v.pipe(
  v.partial(
    v.object({
      channelArn: v.intersect([
        AwsArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '(deprecated) The ARN of the IoT Analytics channel to which message data will be sent.',
          ),
        ),
      ]),
      channelName: v.intersect([
        ChannelNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the IoT Analytics channel to which message data will be sent.',
          ),
        ),
      ]),
      batchMode: v.intersect([
        BatchModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether to process the action as a batch. The default value is <code>false</code>.</p> <p>When <code>batchMode</code> is <code>true</code> and the rule SQL statement evaluates to an Array, each Array element is delivered as a separate message when passed by <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_BatchPutMessage.html"> <code>BatchPutMessage</code> </a> to the IoT Analytics channel. The resulting array can\'t have more than 100 messages.</p>',
          ),
        ),
      ]),
      roleArn: v.intersect([
        AwsArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the role which has a policy that grants IoT Analytics permission to send message data via IoT Analytics (iotanalytics:BatchPutMessage).',
          ),
        ),
      ]),
    }),
  ),
  v.description('Sends message data to an IoT Analytics channel.'),
)

export type IotAnalyticsActionSchema = v.InferOutput<typeof IotAnalyticsActionSchema>

export const InputNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type InputNameSchema = v.InferOutput<typeof InputNameSchema>

export const MessageIdSchema = v.pipe(v.string(), v.maxCodePoints(128))

export type MessageIdSchema = v.InferOutput<typeof MessageIdSchema>

export const IotEventsActionSchema = v.pipe(
  v.object({
    inputName: v.intersect([
      InputNameSchema,
      v.pipe(v.any(), v.description('The name of the IoT Events input.')),
    ]),
    messageId: v.optional(
      v.intersect([
        MessageIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ID of the message. The default <code>messageId</code> is a new UUID value.</p> <p>When <code>batchMode</code> is <code>true</code>, you can't specify a <code>messageId</code>--a new UUID value will be assigned.</p> <p>Assign a value to this property to ensure that only one input (message) with a given <code>messageId</code> will be processed by an IoT Events detector.</p>",
          ),
        ),
      ]),
    ),
    batchMode: v.optional(
      v.intersect([
        BatchModeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Whether to process the event actions as a batch. The default value is <code>false</code>.</p> <p>When <code>batchMode</code> is <code>true</code>, you can't specify a <code>messageId</code>. </p> <p>When <code>batchMode</code> is <code>true</code> and the rule SQL statement evaluates to an Array, each Array element is treated as a separate message when it's sent to IoT Events by calling <a href=\"https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchPutMessage.html\"> <code>BatchPutMessage</code> </a>. The resulting array can't have more than 10 messages.</p>",
          ),
        ),
      ]),
    ),
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the role that grants IoT permission to send an input to an IoT Events detector. ("Action":"iotevents:BatchPutMessage").',
        ),
      ),
    ]),
  }),
  v.description('Sends an input to an IoT Events detector.'),
)

export type IotEventsActionSchema = v.InferOutput<typeof IotEventsActionSchema>

export const AssetPropertyEntryIdSchema = v.string()

export type AssetPropertyEntryIdSchema = v.InferOutput<typeof AssetPropertyEntryIdSchema>

export const AssetIdSchema = v.string()

export type AssetIdSchema = v.InferOutput<typeof AssetIdSchema>

export const AssetPropertyIdSchema = v.string()

export type AssetPropertyIdSchema = v.InferOutput<typeof AssetPropertyIdSchema>

export const AssetPropertyAliasSchema = v.pipe(v.string(), v.minCodePoints(1))

export type AssetPropertyAliasSchema = v.InferOutput<typeof AssetPropertyAliasSchema>

export const AssetPropertyStringValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type AssetPropertyStringValueSchema = v.InferOutput<typeof AssetPropertyStringValueSchema>

export const AssetPropertyIntegerValueSchema = v.string()

export type AssetPropertyIntegerValueSchema = v.InferOutput<typeof AssetPropertyIntegerValueSchema>

export const AssetPropertyDoubleValueSchema = v.string()

export type AssetPropertyDoubleValueSchema = v.InferOutput<typeof AssetPropertyDoubleValueSchema>

export const AssetPropertyBooleanValueSchema = v.string()

export type AssetPropertyBooleanValueSchema = v.InferOutput<typeof AssetPropertyBooleanValueSchema>

export const AssetPropertyVariantSchema = v.pipe(
  v.partial(
    v.object({
      stringValue: v.intersect([
        AssetPropertyStringValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. The string value of the value entry. Accepts substitution templates.',
          ),
        ),
      ]),
      integerValue: v.intersect([
        AssetPropertyIntegerValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. A string that contains the integer value of the value entry. Accepts substitution templates.',
          ),
        ),
      ]),
      doubleValue: v.intersect([
        AssetPropertyDoubleValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. A string that contains the double value of the value entry. Accepts substitution templates.',
          ),
        ),
      ]),
      booleanValue: v.intersect([
        AssetPropertyBooleanValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. A string that contains the boolean value (<code>true</code> or <code>false</code>) of the value entry. Accepts substitution templates.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains an asset property value (of a single type).'),
)

export type AssetPropertyVariantSchema = v.InferOutput<typeof AssetPropertyVariantSchema>

export const AssetPropertyTimeInSecondsSchema = v.string()

export type AssetPropertyTimeInSecondsSchema = v.InferOutput<
  typeof AssetPropertyTimeInSecondsSchema
>

export const AssetPropertyOffsetInNanosSchema = v.string()

export type AssetPropertyOffsetInNanosSchema = v.InferOutput<
  typeof AssetPropertyOffsetInNanosSchema
>

export const AssetPropertyTimestampSchema = v.pipe(
  v.object({
    timeInSeconds: v.intersect([
      AssetPropertyTimeInSecondsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string that contains the time in seconds since epoch. Accepts substitution templates.',
        ),
      ),
    ]),
    offsetInNanos: v.optional(
      v.intersect([
        AssetPropertyOffsetInNanosSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. A string that contains the nanosecond time offset. Accepts substitution templates.',
          ),
        ),
      ]),
    ),
  }),
  v.description('An asset property timestamp entry containing the following information.'),
)

export type AssetPropertyTimestampSchema = v.InferOutput<typeof AssetPropertyTimestampSchema>

export const AssetPropertyQualitySchema = v.string()

export type AssetPropertyQualitySchema = v.InferOutput<typeof AssetPropertyQualitySchema>

export const AssetPropertyValueSchema = v.pipe(
  v.object({
    value: v.intersect([
      AssetPropertyVariantSchema,
      v.pipe(v.any(), v.description('The value of the asset property.')),
    ]),
    timestamp: v.intersect([
      AssetPropertyTimestampSchema,
      v.pipe(v.any(), v.description('The asset property value timestamp.')),
    ]),
    quality: v.optional(
      v.intersect([
        AssetPropertyQualitySchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. A string that describes the quality of the value. Accepts substitution templates. Must be <code>GOOD</code>, <code>BAD</code>, or <code>UNCERTAIN</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('An asset property value entry containing the following information.'),
)

export type AssetPropertyValueSchema = v.InferOutput<typeof AssetPropertyValueSchema>

export const AssetPropertyValueListSchema = v.pipe(
  v.array(AssetPropertyValueSchema),
  v.minLength(1),
)

export type AssetPropertyValueListSchema = v.InferOutput<typeof AssetPropertyValueListSchema>

export const PutAssetPropertyValueEntrySchema = v.pipe(
  v.object({
    entryId: v.optional(
      v.intersect([
        AssetPropertyEntryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. A unique identifier for this entry that you can define to better track which message caused an error in case of failure. Accepts substitution templates. Defaults to a new UUID.',
          ),
        ),
      ]),
    ),
    assetId: v.optional(
      v.intersect([
        AssetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the IoT SiteWise asset. You must specify either a <code>propertyAlias</code> or both an <code>aliasId</code> and a <code>propertyId</code>. Accepts substitution templates.',
          ),
        ),
      ]),
    ),
    propertyId: v.optional(
      v.intersect([
        AssetPropertyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ID of the asset's property. You must specify either a <code>propertyAlias</code> or both an <code>aliasId</code> and a <code>propertyId</code>. Accepts substitution templates.",
          ),
        ),
      ]),
    ),
    propertyAlias: v.optional(
      v.intersect([
        AssetPropertyAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the property alias associated with your asset property. You must specify either a <code>propertyAlias</code> or both an <code>aliasId</code> and a <code>propertyId</code>. Accepts substitution templates.',
          ),
        ),
      ]),
    ),
    propertyValues: v.intersect([
      AssetPropertyValueListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of property values to insert that each contain timestamp, quality, and value (TQV) information.',
        ),
      ),
    ]),
  }),
  v.description('An asset property value entry containing the following information.'),
)

export type PutAssetPropertyValueEntrySchema = v.InferOutput<
  typeof PutAssetPropertyValueEntrySchema
>

export const PutAssetPropertyValueEntryListSchema = v.pipe(
  v.array(PutAssetPropertyValueEntrySchema),
  v.minLength(1),
)

export type PutAssetPropertyValueEntryListSchema = v.InferOutput<
  typeof PutAssetPropertyValueEntryListSchema
>

export const IotSiteWiseActionSchema = v.pipe(
  v.object({
    putAssetPropertyValueEntries: v.intersect([
      PutAssetPropertyValueEntryListSchema,
      v.pipe(v.any(), v.description('A list of asset property value entries.')),
    ]),
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the role that grants IoT permission to send an asset property value to IoT SiteWise. (<code>"Action": "iotsitewise:BatchPutAssetPropertyValue"</code>). The trust policy can restrict access to specific asset hierarchy paths.',
        ),
      ),
    ]),
  }),
  v.description(
    'Describes an action to send data from an MQTT message that triggered the rule to IoT SiteWise asset properties.',
  ),
)

export type IotSiteWiseActionSchema = v.InferOutput<typeof IotSiteWiseActionSchema>

export const ExecutionNamePrefixSchema = v.string()

export type ExecutionNamePrefixSchema = v.InferOutput<typeof ExecutionNamePrefixSchema>

export const StateMachineNameSchema = v.string()

export type StateMachineNameSchema = v.InferOutput<typeof StateMachineNameSchema>

export const StepFunctionsActionSchema = v.pipe(
  v.object({
    executionNamePrefix: v.optional(
      v.intersect([
        ExecutionNamePrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Optional) A name will be given to the state machine execution consisting of this prefix followed by a UUID. Step Functions automatically creates a unique name for each state machine execution if one is not provided.',
          ),
        ),
      ]),
    ),
    stateMachineName: v.intersect([
      StateMachineNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the Step Functions state machine whose execution will be started.',
        ),
      ),
    ]),
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the role that grants IoT permission to start execution of a state machine ("Action":"states:StartExecution").',
        ),
      ),
    ]),
  }),
  v.description('Starts execution of a Step Functions state machine.'),
)

export type StepFunctionsActionSchema = v.InferOutput<typeof StepFunctionsActionSchema>

export const TimestreamDatabaseNameSchema = v.string()

export type TimestreamDatabaseNameSchema = v.InferOutput<typeof TimestreamDatabaseNameSchema>

export const TimestreamTableNameSchema = v.string()

export type TimestreamTableNameSchema = v.InferOutput<typeof TimestreamTableNameSchema>

export const TimestreamDimensionNameSchema = v.string()

export type TimestreamDimensionNameSchema = v.InferOutput<typeof TimestreamDimensionNameSchema>

export const TimestreamDimensionValueSchema = v.string()

export type TimestreamDimensionValueSchema = v.InferOutput<typeof TimestreamDimensionValueSchema>

export const TimestreamDimensionSchema = v.pipe(
  v.object({
    name: v.intersect([
      TimestreamDimensionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The metadata dimension name. This is the name of the column in the Amazon Timestream database table record.</p> <p>Dimensions cannot be named: <code>measure_name</code>, <code>measure_value</code>, or <code>time</code>. These names are reserved. Dimension names cannot start with <code>ts_</code> or <code>measure_value</code> and they cannot contain the colon (<code>:</code>) character.</p>',
        ),
      ),
    ]),
    value: v.intersect([
      TimestreamDimensionValueSchema,
      v.pipe(v.any(), v.description('The value to write in this column of the database record.')),
    ]),
  }),
  v.description('Metadata attributes of the time series that are written in each measure record.'),
)

export type TimestreamDimensionSchema = v.InferOutput<typeof TimestreamDimensionSchema>

export const TimestreamDimensionListSchema = v.pipe(
  v.array(TimestreamDimensionSchema),
  v.minLength(1),
  v.maxLength(128),
)

export type TimestreamDimensionListSchema = v.InferOutput<typeof TimestreamDimensionListSchema>

export const TimestreamTimestampValueSchema = v.string()

export type TimestreamTimestampValueSchema = v.InferOutput<typeof TimestreamTimestampValueSchema>

export const TimestreamTimestampUnitSchema = v.string()

export type TimestreamTimestampUnitSchema = v.InferOutput<typeof TimestreamTimestampUnitSchema>

export const TimestreamTimestampSchema = v.pipe(
  v.object({
    value: v.intersect([
      TimestreamTimestampValueSchema,
      v.pipe(v.any(), v.description('An expression that returns a long epoch time value.')),
    ]),
    unit: v.intersect([
      TimestreamTimestampUnitSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The precision of the timestamp value that results from the expression described in <code>value</code>.</p> <p>Valid values: <code>SECONDS</code> | <code>MILLISECONDS</code> | <code>MICROSECONDS</code> | <code>NANOSECONDS</code>. The default is <code>MILLISECONDS</code>.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    'Describes how to interpret an application-defined timestamp value from an MQTT message payload and the precision of that value.',
  ),
)

export type TimestreamTimestampSchema = v.InferOutput<typeof TimestreamTimestampSchema>

export const TimestreamActionSchema = v.pipe(
  v.object({
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the role that grants permission to write to the Amazon Timestream database table.',
        ),
      ),
    ]),
    databaseName: v.intersect([
      TimestreamDatabaseNameSchema,
      v.pipe(v.any(), v.description('The name of an Amazon Timestream database.')),
    ]),
    tableName: v.intersect([
      TimestreamTableNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the database table into which to write the measure records.'),
      ),
    ]),
    dimensions: v.intersect([
      TimestreamDimensionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Metadata attributes of the time series that are written in each measure record.',
        ),
      ),
    ]),
    timestamp: v.optional(
      v.intersect([
        TimestreamTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies an application-defined value to replace the default value assigned to the Timestream record's timestamp in the <code>time</code> column.</p> <p>You can use this property to specify the value and the precision of the Timestream record's timestamp. You can specify a value from the message payload or a value computed by a substitution template.</p> <p>If omitted, the topic rule action assigns the timestamp, in milliseconds, at the time it processed the rule. </p>",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The Timestream rule action writes attributes (measures) from an MQTT message into an Amazon Timestream table. For more information, see the <a href="https://docs.aws.amazon.com/iot/latest/developerguide/timestream-rule-action.html">Timestream</a> topic rule action documentation.',
  ),
)

export type TimestreamActionSchema = v.InferOutput<typeof TimestreamActionSchema>

export const UrlSchema = v.pipe(v.string(), v.maxCodePoints(2000))

export type UrlSchema = v.InferOutput<typeof UrlSchema>

export const HeaderKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type HeaderKeySchema = v.InferOutput<typeof HeaderKeySchema>

export const HeaderValueSchema = v.string()

export type HeaderValueSchema = v.InferOutput<typeof HeaderValueSchema>

export const HttpActionHeaderSchema = v.pipe(
  v.object({
    key: v.intersect([HeaderKeySchema, v.pipe(v.any(), v.description('The HTTP header key.'))]),
    value: v.intersect([
      HeaderValueSchema,
      v.pipe(
        v.any(),
        v.description('The HTTP header value. Substitution templates are supported.'),
      ),
    ]),
  }),
  v.description('The HTTP action header.'),
)

export type HttpActionHeaderSchema = v.InferOutput<typeof HttpActionHeaderSchema>

export const HeaderListSchema = v.pipe(
  v.array(HttpActionHeaderSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type HeaderListSchema = v.InferOutput<typeof HeaderListSchema>

export const SigningRegionSchema = v.string()

export type SigningRegionSchema = v.InferOutput<typeof SigningRegionSchema>

export const ServiceNameSchema = v.string()

export type ServiceNameSchema = v.InferOutput<typeof ServiceNameSchema>

export const SigV4AuthorizationSchema = v.pipe(
  v.object({
    signingRegion: v.intersect([
      SigningRegionSchema,
      v.pipe(v.any(), v.description('The signing region.')),
    ]),
    serviceName: v.intersect([
      ServiceNameSchema,
      v.pipe(v.any(), v.description('The service name to use while signing with Sig V4.')),
    ]),
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(v.any(), v.description('The ARN of the signing role.')),
    ]),
  }),
  v.description(
    'For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4 signing process</a>.',
  ),
)

export type SigV4AuthorizationSchema = v.InferOutput<typeof SigV4AuthorizationSchema>

export const HttpAuthorizationSchema = v.pipe(
  v.partial(
    v.object({
      sigv4: v.intersect([
        SigV4AuthorizationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use Sig V4 authorization. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4 Signing Process</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The authorization method used to send messages.'),
)

export type HttpAuthorizationSchema = v.InferOutput<typeof HttpAuthorizationSchema>

export const HttpActionSchema = v.pipe(
  v.object({
    url: v.intersect([
      UrlSchema,
      v.pipe(
        v.any(),
        v.description(
          'The endpoint URL. If substitution templates are used in the URL, you must also specify a <code>confirmationUrl</code>. If this is a new destination, a new <code>TopicRuleDestination</code> is created if possible.',
        ),
      ),
    ]),
    confirmationUrl: v.optional(
      v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL to which IoT sends a confirmation message. The value of the confirmation URL must be a prefix of the endpoint URL. If you do not specify a confirmation URL IoT uses the endpoint URL as the confirmation URL. If you use substitution templates in the confirmationUrl, you must create and enable topic rule destinations that match each possible value of the substitution template before traffic is allowed to your endpoint URL.',
          ),
        ),
      ]),
    ),
    headers: v.optional(
      v.intersect([
        HeaderListSchema,
        v.pipe(v.any(), v.description('The HTTP headers to send with the message data.')),
      ]),
    ),
    auth: v.optional(
      v.intersect([
        HttpAuthorizationSchema,
        v.pipe(
          v.any(),
          v.description('The authentication method to use when sending data to an HTTPS endpoint.'),
        ),
      ]),
    ),
  }),
  v.description('Send data to an HTTPS endpoint.'),
)

export type HttpActionSchema = v.InferOutput<typeof HttpActionSchema>

export const ClientPropertiesSchema = v.record(v.string(), StringSchema)

export type ClientPropertiesSchema = v.InferOutput<typeof ClientPropertiesSchema>

export const KafkaActionSchema = v.pipe(
  v.object({
    destinationArn: v.intersect([
      AwsArnSchema,
      v.pipe(
        v.any(),
        v.description("The ARN of Kafka action's VPC <code>TopicRuleDestination</code>."),
      ),
    ]),
    topic: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Kafka topic for messages to be sent to the Kafka broker.'),
      ),
    ]),
    key: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The Kafka message key.'))]),
    ),
    partition: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The Kafka message partition.'))]),
    ),
    clientProperties: v.intersect([
      ClientPropertiesSchema,
      v.pipe(v.any(), v.description('Properties of the Apache Kafka producer client.')),
    ]),
  }),
  v.description(
    'Send messages to an Amazon Managed Streaming for Apache Kafka (Amazon MSK) or self-managed Apache Kafka cluster.',
  ),
)

export type KafkaActionSchema = v.InferOutput<typeof KafkaActionSchema>

export const OpenSearchActionSchema = v.pipe(
  v.object({
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(v.any(), v.description('The IAM role ARN that has access to OpenSearch.')),
    ]),
    endpoint: v.intersect([
      ElasticsearchEndpointSchema,
      v.pipe(v.any(), v.description('The endpoint of your OpenSearch domain.')),
    ]),
    index: v.intersect([
      ElasticsearchIndexSchema,
      v.pipe(v.any(), v.description('The OpenSearch index where you want to store your data.')),
    ]),
    type: v.intersect([
      ElasticsearchTypeSchema,
      v.pipe(v.any(), v.description('The type of document you are storing.')),
    ]),
    id: v.intersect([
      ElasticsearchIdSchema,
      v.pipe(v.any(), v.description('The unique identifier for the document you are storing.')),
    ]),
  }),
  v.description('Describes an action that writes data to an Amazon OpenSearch Service domain.'),
)

export type OpenSearchActionSchema = v.InferOutput<typeof OpenSearchActionSchema>

export const LocationTimestampSchema = v.pipe(
  v.object({
    value: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('An expression that returns a long epoch time value.')),
    ]),
    unit: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The precision of the timestamp value that results from the expression described in <code>value</code>.</p> <p>Valid values: <code>SECONDS</code> | <code>MILLISECONDS</code> | <code>MICROSECONDS</code> | <code>NANOSECONDS</code>. The default is <code>MILLISECONDS</code>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Describes how to interpret an application-defined timestamp value from an MQTT message payload and the precision of that value.',
  ),
)

export type LocationTimestampSchema = v.InferOutput<typeof LocationTimestampSchema>

export const LocationActionSchema = v.pipe(
  v.object({
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IAM role that grants permission to write to the Amazon Location resource.',
        ),
      ),
    ]),
    trackerName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the tracker resource in Amazon Location in which the location is updated.',
        ),
      ),
    ]),
    deviceId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique ID of the device providing the location data.')),
    ]),
    timestamp: v.optional(
      v.intersect([
        LocationTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the location data was sampled. The default value is the time the MQTT message was processed.',
          ),
        ),
      ]),
    ),
    latitude: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A string that evaluates to a double value that represents the latitude of the device's location.",
        ),
      ),
    ]),
    longitude: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A string that evaluates to a double value that represents the longitude of the device's location.",
        ),
      ),
    ]),
  }),
  v.description(
    'The Amazon Location rule action sends device location updates from an MQTT message to an Amazon Location tracker resource.',
  ),
)

export type LocationActionSchema = v.InferOutput<typeof LocationActionSchema>

export const ActionSchema = v.pipe(
  v.partial(
    v.object({
      dynamoDB: v.intersect([
        DynamoDBActionSchema,
        v.pipe(v.any(), v.description('Write to a DynamoDB table.')),
      ]),
      dynamoDBv2: v.intersect([
        DynamoDBv2ActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Write to a DynamoDB table. This is a new version of the DynamoDB action. It allows you to write each attribute in an MQTT message payload into a separate DynamoDB column.',
          ),
        ),
      ]),
      lambda: v.intersect([
        LambdaActionSchema,
        v.pipe(v.any(), v.description('Invoke a Lambda function.')),
      ]),
      sns: v.intersect([
        SnsActionSchema,
        v.pipe(v.any(), v.description('Publish to an Amazon SNS topic.')),
      ]),
      sqs: v.intersect([
        SqsActionSchema,
        v.pipe(v.any(), v.description('Publish to an Amazon SQS queue.')),
      ]),
      kinesis: v.intersect([
        KinesisActionSchema,
        v.pipe(v.any(), v.description('Write data to an Amazon Kinesis stream.')),
      ]),
      republish: v.intersect([
        RepublishActionSchema,
        v.pipe(v.any(), v.description('Publish to another MQTT topic.')),
      ]),
      s3: v.intersect([
        S3ActionSchema,
        v.pipe(v.any(), v.description('Write to an Amazon S3 bucket.')),
      ]),
      firehose: v.intersect([
        FirehoseActionSchema,
        v.pipe(v.any(), v.description('Write to an Amazon Kinesis Firehose stream.')),
      ]),
      cloudwatchMetric: v.intersect([
        CloudwatchMetricActionSchema,
        v.pipe(v.any(), v.description('Capture a CloudWatch metric.')),
      ]),
      cloudwatchAlarm: v.intersect([
        CloudwatchAlarmActionSchema,
        v.pipe(v.any(), v.description('Change the state of a CloudWatch alarm.')),
      ]),
      cloudwatchLogs: v.intersect([
        CloudwatchLogsActionSchema,
        v.pipe(v.any(), v.description('Send data to CloudWatch Logs.')),
      ]),
      elasticsearch: v.intersect([
        ElasticsearchActionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Write data to an Amazon OpenSearch Service domain.</p> <note> <p>The <code>Elasticsearch</code> action can only be used by existing rule actions. To create a new rule action or to update an existing rule action, use the <code>OpenSearch</code> rule action instead. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_OpenSearchAction.html">OpenSearchAction</a>.</p> </note>',
          ),
        ),
      ]),
      salesforce: v.intersect([
        SalesforceActionSchema,
        v.pipe(v.any(), v.description('Send a message to a Salesforce IoT Cloud Input Stream.')),
      ]),
      iotAnalytics: v.intersect([
        IotAnalyticsActionSchema,
        v.pipe(v.any(), v.description('Sends message data to an IoT Analytics channel.')),
      ]),
      iotEvents: v.intersect([
        IotEventsActionSchema,
        v.pipe(v.any(), v.description('Sends an input to an IoT Events detector.')),
      ]),
      iotSiteWise: v.intersect([
        IotSiteWiseActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sends data from the MQTT message that triggered the rule to IoT SiteWise asset properties.',
          ),
        ),
      ]),
      stepFunctions: v.intersect([
        StepFunctionsActionSchema,
        v.pipe(v.any(), v.description('Starts execution of a Step Functions state machine.')),
      ]),
      timestream: v.intersect([
        TimestreamActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Timestream rule action writes attributes (measures) from an MQTT message into an Amazon Timestream table. For more information, see the <a href="https://docs.aws.amazon.com/iot/latest/developerguide/timestream-rule-action.html">Timestream</a> topic rule action documentation.',
          ),
        ),
      ]),
      http: v.intersect([
        HttpActionSchema,
        v.pipe(v.any(), v.description('Send data to an HTTPS endpoint.')),
      ]),
      kafka: v.intersect([
        KafkaActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Send messages to an Amazon Managed Streaming for Apache Kafka (Amazon MSK) or self-managed Apache Kafka cluster.',
          ),
        ),
      ]),
      openSearch: v.intersect([
        OpenSearchActionSchema,
        v.pipe(v.any(), v.description('Write data to an Amazon OpenSearch Service domain.')),
      ]),
      location: v.intersect([
        LocationActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Location Service rule action sends device location updates from an MQTT message to an Amazon Location tracker resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the actions associated with a rule.'),
)

export type ActionSchema = v.InferOutput<typeof ActionSchema>

export const ActionListSchema = v.pipe(v.array(ActionSchema), v.minLength(0), v.maxLength(10))

export type ActionListSchema = v.InferOutput<typeof ActionListSchema>

export const IsDisabledSchema = v.boolean()

export type IsDisabledSchema = v.InferOutput<typeof IsDisabledSchema>

export const AwsIotSqlVersionSchema = v.string()

export type AwsIotSqlVersionSchema = v.InferOutput<typeof AwsIotSqlVersionSchema>

export const SqlParseExceptionSchema = v.any()

export type SqlParseExceptionSchema = v.InferOutput<typeof SqlParseExceptionSchema>

export const TopicRuleDestinationStatusSchema = v.picklist([
  'ENABLED',
  'IN_PROGRESS',
  'DISABLED',
  'ERROR',
  'DELETING',
])

export type TopicRuleDestinationStatusSchema = v.InferOutput<
  typeof TopicRuleDestinationStatusSchema
>

export const CreatedAtDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CreatedAtDateSchema = v.InferOutput<typeof CreatedAtDateSchema>

export const LastUpdatedAtDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastUpdatedAtDateSchema = v.InferOutput<typeof LastUpdatedAtDateSchema>

export const HttpUrlDestinationPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      confirmationUrl: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description('The URL used to confirm the HTTP topic rule destination URL.'),
        ),
      ]),
    }),
  ),
  v.description('HTTP URL destination properties.'),
)

export type HttpUrlDestinationPropertiesSchema = v.InferOutput<
  typeof HttpUrlDestinationPropertiesSchema
>

export const SubnetIdSchema = v.string()

export type SubnetIdSchema = v.InferOutput<typeof SubnetIdSchema>

export const SubnetIdListSchema = v.array(SubnetIdSchema)

export type SubnetIdListSchema = v.InferOutput<typeof SubnetIdListSchema>

export const SecurityGroupIdSchema = v.string()

export type SecurityGroupIdSchema = v.InferOutput<typeof SecurityGroupIdSchema>

export const SecurityGroupListSchema = v.array(SecurityGroupIdSchema)

export type SecurityGroupListSchema = v.InferOutput<typeof SecurityGroupListSchema>

export const VpcIdSchema = v.string()

export type VpcIdSchema = v.InferOutput<typeof VpcIdSchema>

export const VpcDestinationPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      subnetIds: v.intersect([
        SubnetIdListSchema,
        v.pipe(v.any(), v.description('The subnet IDs of the VPC destination.')),
      ]),
      securityGroups: v.intersect([
        SecurityGroupListSchema,
        v.pipe(v.any(), v.description('The security groups of the VPC destination.')),
      ]),
      vpcId: v.intersect([VpcIdSchema, v.pipe(v.any(), v.description('The ID of the VPC.'))]),
      roleArn: v.intersect([
        AwsArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of a role that has permission to create and attach to elastic network interfaces (ENIs).',
          ),
        ),
      ]),
    }),
  ),
  v.description('The properties of a virtual private cloud (VPC) destination.'),
)

export type VpcDestinationPropertiesSchema = v.InferOutput<typeof VpcDestinationPropertiesSchema>

export const TopicRuleDestinationSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        AwsArnSchema,
        v.pipe(v.any(), v.description('The topic rule destination URL.')),
      ]),
      status: v.intersect([
        TopicRuleDestinationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the topic rule destination. Valid values are:</p> <dl> <dt>IN_PROGRESS</dt> <dd> <p>A topic rule destination was created but has not been confirmed. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> <dt>ENABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is allowed. You can set <code>status</code> to <code>DISABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>DISABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is not allowed. You can set <code>status</code> to <code>ENABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>ERROR</dt> <dd> <p>Confirmation could not be completed, for example if the confirmation timed out. You can call <code>GetTopicRuleDestination</code> for details about the error. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> </dl>',
          ),
        ),
      ]),
      createdAt: v.intersect([
        CreatedAtDateSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the topic rule destination was created.'),
        ),
      ]),
      lastUpdatedAt: v.intersect([
        LastUpdatedAtDateSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the topic rule destination was last updated.'),
        ),
      ]),
      statusReason: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional details or reason why the topic rule destination is in the current status.',
          ),
        ),
      ]),
      httpUrlProperties: v.intersect([
        HttpUrlDestinationPropertiesSchema,
        v.pipe(v.any(), v.description('Properties of the HTTP URL.')),
      ]),
      vpcProperties: v.intersect([
        VpcDestinationPropertiesSchema,
        v.pipe(v.any(), v.description('Properties of the virtual private cloud (VPC) connection.')),
      ]),
    }),
  ),
  v.description('A topic rule destination.'),
)

export type TopicRuleDestinationSchema = v.InferOutput<typeof TopicRuleDestinationSchema>

export const CreateTopicRuleDestinationResponseSchema = v.partial(
  v.object({
    topicRuleDestination: v.intersect([
      TopicRuleDestinationSchema,
      v.pipe(v.any(), v.description('The topic rule destination.')),
    ]),
  }),
)

export type CreateTopicRuleDestinationResponseSchema = v.InferOutput<
  typeof CreateTopicRuleDestinationResponseSchema
>

export const HttpUrlDestinationConfigurationSchema = v.pipe(
  v.object({
    confirmationUrl: v.intersect([
      UrlSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL IoT uses to confirm ownership of or access to the topic rule destination URL.',
        ),
      ),
    ]),
  }),
  v.description("HTTP URL destination configuration used by the topic rule's HTTP action."),
)

export type HttpUrlDestinationConfigurationSchema = v.InferOutput<
  typeof HttpUrlDestinationConfigurationSchema
>

export const VpcDestinationConfigurationSchema = v.pipe(
  v.object({
    subnetIds: v.intersect([
      SubnetIdListSchema,
      v.pipe(v.any(), v.description('The subnet IDs of the VPC destination.')),
    ]),
    securityGroups: v.optional(
      v.intersect([
        SecurityGroupListSchema,
        v.pipe(v.any(), v.description('The security groups of the VPC destination.')),
      ]),
    ),
    vpcId: v.intersect([VpcIdSchema, v.pipe(v.any(), v.description('The ID of the VPC.'))]),
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of a role that has permission to create and attach to elastic network interfaces (ENIs).',
        ),
      ),
    ]),
  }),
  v.description('The configuration information for a virtual private cloud (VPC) destination.'),
)

export type VpcDestinationConfigurationSchema = v.InferOutput<
  typeof VpcDestinationConfigurationSchema
>

export const DeleteAccountAuditConfigurationResponseSchema = v.partial(v.object({}))

export type DeleteAccountAuditConfigurationResponseSchema = v.InferOutput<
  typeof DeleteAccountAuditConfigurationResponseSchema
>

export const DeleteAuditSuppressionResponseSchema = v.partial(v.object({}))

export type DeleteAuditSuppressionResponseSchema = v.InferOutput<
  typeof DeleteAuditSuppressionResponseSchema
>

export const DeleteAuthorizerResponseSchema = v.partial(v.object({}))

export type DeleteAuthorizerResponseSchema = v.InferOutput<typeof DeleteAuthorizerResponseSchema>

export const DeleteConflictExceptionSchema = v.any()

export type DeleteConflictExceptionSchema = v.InferOutput<typeof DeleteConflictExceptionSchema>

export const DeleteBillingGroupResponseSchema = v.partial(v.object({}))

export type DeleteBillingGroupResponseSchema = v.InferOutput<
  typeof DeleteBillingGroupResponseSchema
>

export const DeleteCACertificateResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The output for the DeleteCACertificate operation.'),
)

export type DeleteCACertificateResponseSchema = v.InferOutput<
  typeof DeleteCACertificateResponseSchema
>

export const CertificateStateExceptionSchema = v.any()

export type CertificateStateExceptionSchema = v.InferOutput<typeof CertificateStateExceptionSchema>

export const DeleteCustomMetricResponseSchema = v.partial(v.object({}))

export type DeleteCustomMetricResponseSchema = v.InferOutput<
  typeof DeleteCustomMetricResponseSchema
>

export const DeleteDimensionResponseSchema = v.partial(v.object({}))

export type DeleteDimensionResponseSchema = v.InferOutput<typeof DeleteDimensionResponseSchema>

export const DeleteDomainConfigurationResponseSchema = v.partial(v.object({}))

export type DeleteDomainConfigurationResponseSchema = v.InferOutput<
  typeof DeleteDomainConfigurationResponseSchema
>

export const DeleteDynamicThingGroupResponseSchema = v.partial(v.object({}))

export type DeleteDynamicThingGroupResponseSchema = v.InferOutput<
  typeof DeleteDynamicThingGroupResponseSchema
>

export const DeleteMitigationActionResponseSchema = v.partial(v.object({}))

export type DeleteMitigationActionResponseSchema = v.InferOutput<
  typeof DeleteMitigationActionResponseSchema
>

export const DeleteOTAUpdateResponseSchema = v.partial(v.object({}))

export type DeleteOTAUpdateResponseSchema = v.InferOutput<typeof DeleteOTAUpdateResponseSchema>

export const DeleteProvisioningTemplateResponseSchema = v.partial(v.object({}))

export type DeleteProvisioningTemplateResponseSchema = v.InferOutput<
  typeof DeleteProvisioningTemplateResponseSchema
>

export const DeleteProvisioningTemplateVersionResponseSchema = v.partial(v.object({}))

export type DeleteProvisioningTemplateVersionResponseSchema = v.InferOutput<
  typeof DeleteProvisioningTemplateVersionResponseSchema
>

export const DeleteRegistrationCodeResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The output for the DeleteRegistrationCode operation.'),
)

export type DeleteRegistrationCodeResponseSchema = v.InferOutput<
  typeof DeleteRegistrationCodeResponseSchema
>

export const DeleteRoleAliasResponseSchema = v.partial(v.object({}))

export type DeleteRoleAliasResponseSchema = v.InferOutput<typeof DeleteRoleAliasResponseSchema>

export const DeleteScheduledAuditResponseSchema = v.partial(v.object({}))

export type DeleteScheduledAuditResponseSchema = v.InferOutput<
  typeof DeleteScheduledAuditResponseSchema
>

export const DeleteSecurityProfileResponseSchema = v.partial(v.object({}))

export type DeleteSecurityProfileResponseSchema = v.InferOutput<
  typeof DeleteSecurityProfileResponseSchema
>

export const DeleteStreamResponseSchema = v.partial(v.object({}))

export type DeleteStreamResponseSchema = v.InferOutput<typeof DeleteStreamResponseSchema>

export const DeleteThingResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The output of the DeleteThing operation.'),
)

export type DeleteThingResponseSchema = v.InferOutput<typeof DeleteThingResponseSchema>

export const DeleteThingGroupResponseSchema = v.partial(v.object({}))

export type DeleteThingGroupResponseSchema = v.InferOutput<typeof DeleteThingGroupResponseSchema>

export const DeleteThingTypeResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The output for the DeleteThingType operation.'),
)

export type DeleteThingTypeResponseSchema = v.InferOutput<typeof DeleteThingTypeResponseSchema>

export const DeleteTopicRuleDestinationResponseSchema = v.partial(v.object({}))

export type DeleteTopicRuleDestinationResponseSchema = v.InferOutput<
  typeof DeleteTopicRuleDestinationResponseSchema
>

export const DeprecateThingTypeResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The output for the DeprecateThingType operation.'),
)

export type DeprecateThingTypeResponseSchema = v.InferOutput<
  typeof DeprecateThingTypeResponseSchema
>

export const EnabledSchema = v.boolean()

export type EnabledSchema = v.InferOutput<typeof EnabledSchema>

export const AuditNotificationTargetSchema = v.pipe(
  v.partial(
    v.object({
      targetArn: v.intersect([
        TargetArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the target (SNS topic) to which audit notifications are sent.'),
        ),
      ]),
      roleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the role that grants permission to send notifications to the target.',
          ),
        ),
      ]),
      enabled: v.intersect([
        EnabledSchema,
        v.pipe(v.any(), v.description('True if notifications to the target are enabled.')),
      ]),
    }),
  ),
  v.description('Information about the targets to which audit notifications are sent.'),
)

export type AuditNotificationTargetSchema = v.InferOutput<typeof AuditNotificationTargetSchema>

export const AuditNotificationTargetConfigurationsSchema = v.record(
  v.string(),
  AuditNotificationTargetSchema,
)

export type AuditNotificationTargetConfigurationsSchema = v.InferOutput<
  typeof AuditNotificationTargetConfigurationsSchema
>

export const AuditCheckConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.intersect([
        EnabledSchema,
        v.pipe(v.any(), v.description('True if this audit check is enabled for this account.')),
      ]),
    }),
  ),
  v.description('Which audit checks are enabled and disabled for this account.'),
)

export type AuditCheckConfigurationSchema = v.InferOutput<typeof AuditCheckConfigurationSchema>

export const AuditCheckConfigurationsSchema = v.record(v.string(), AuditCheckConfigurationSchema)

export type AuditCheckConfigurationsSchema = v.InferOutput<typeof AuditCheckConfigurationsSchema>

export const DescribeAccountAuditConfigurationResponseSchema = v.partial(
  v.object({
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN of the role that grants permission to IoT to access information about your devices, policies, certificates, and other items as required when performing an audit.</p> <p>On the first call to <code>UpdateAccountAuditConfiguration</code>, this parameter is required.</p>',
        ),
      ),
    ]),
    auditNotificationTargetConfigurations: v.intersect([
      AuditNotificationTargetConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the targets to which audit notifications are sent for this account.',
        ),
      ),
    ]),
    auditCheckConfigurations: v.intersect([
      AuditCheckConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description('Which audit checks are enabled and disabled for this account.'),
      ),
    ]),
  }),
)

export type DescribeAccountAuditConfigurationResponseSchema = v.InferOutput<
  typeof DescribeAccountAuditConfigurationResponseSchema
>

export const FindingIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type FindingIdSchema = v.InferOutput<typeof FindingIdSchema>

export const AuditTaskIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9\-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(40),
)

export type AuditTaskIdSchema = v.InferOutput<typeof AuditTaskIdSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampSchema = v.InferOutput<typeof TimestampSchema>

export const AuditFindingSeveritySchema = v.picklist(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'])

export type AuditFindingSeveritySchema = v.InferOutput<typeof AuditFindingSeveritySchema>

export const ResourceTypeSchema = v.picklist([
  'DEVICE_CERTIFICATE',
  'CA_CERTIFICATE',
  'IOT_POLICY',
  'COGNITO_IDENTITY_POOL',
  'CLIENT_ID',
  'ACCOUNT_SETTINGS',
  'ROLE_ALIAS',
  'IAM_ROLE',
  'ISSUER_CERTIFICATE',
])

export type ResourceTypeSchema = v.InferOutput<typeof ResourceTypeSchema>

export const ResourceIdentifierSchema = v.pipe(
  v.partial(
    v.object({
      deviceCertificateId: v.intersect([
        CertificateIdSchema,
        v.pipe(v.any(), v.description('The ID of the certificate attached to the resource.')),
      ]),
      caCertificateId: v.intersect([
        CertificateIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the CA certificate used to authorize the certificate.'),
        ),
      ]),
      cognitoIdentityPoolId: v.intersect([
        CognitoIdentityPoolIdSchema,
        v.pipe(v.any(), v.description('The ID of the Amazon Cognito identity pool.')),
      ]),
      clientId: v.intersect([ClientIdSchema, v.pipe(v.any(), v.description('The client ID.'))]),
      policyVersionIdentifier: v.intersect([
        PolicyVersionIdentifierSchema,
        v.pipe(v.any(), v.description('The version of the policy associated with the resource.')),
      ]),
      account: v.intersect([
        AwsAccountIdSchema,
        v.pipe(v.any(), v.description('The account with which the resource is associated.')),
      ]),
      iamRoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the IAM role that has overly permissive actions.'),
        ),
      ]),
      roleAliasArn: v.intersect([
        RoleAliasArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the role alias that has overly permissive actions.'),
        ),
      ]),
      issuerCertificateIdentifier: v.intersect([
        IssuerCertificateIdentifierSchema,
        v.pipe(v.any(), v.description('The issuer certificate identifier.')),
      ]),
      deviceCertificateArn: v.intersect([
        CertificateArnSchema,
        v.pipe(v.any(), v.description('The ARN of the identified device certificate.')),
      ]),
    }),
  ),
  v.description('Information that identifies the noncompliant resource.'),
)

export type ResourceIdentifierSchema = v.InferOutput<typeof ResourceIdentifierSchema>

export const StringMapSchema = v.record(v.string(), StringSchema)

export type StringMapSchema = v.InferOutput<typeof StringMapSchema>

export const NonCompliantResourceSchema = v.pipe(
  v.partial(
    v.object({
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('The type of the noncompliant resource.')),
      ]),
      resourceIdentifier: v.intersect([
        ResourceIdentifierSchema,
        v.pipe(v.any(), v.description('Information that identifies the noncompliant resource.')),
      ]),
      additionalInfo: v.intersect([
        StringMapSchema,
        v.pipe(v.any(), v.description('Other information about the noncompliant resource.')),
      ]),
    }),
  ),
  v.description('Information about the resource that was noncompliant with the audit check.'),
)

export type NonCompliantResourceSchema = v.InferOutput<typeof NonCompliantResourceSchema>

export const RelatedResourceSchema = v.pipe(
  v.partial(
    v.object({
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('The type of resource.')),
      ]),
      resourceIdentifier: v.intersect([
        ResourceIdentifierSchema,
        v.pipe(v.any(), v.description('Information that identifies the resource.')),
      ]),
      additionalInfo: v.intersect([
        StringMapSchema,
        v.pipe(v.any(), v.description('Other information about the resource.')),
      ]),
    }),
  ),
  v.description('Information about a related resource.'),
)

export type RelatedResourceSchema = v.InferOutput<typeof RelatedResourceSchema>

export const RelatedResourcesSchema = v.array(RelatedResourceSchema)

export type RelatedResourcesSchema = v.InferOutput<typeof RelatedResourcesSchema>

export const ReasonForNonComplianceSchema = v.string()

export type ReasonForNonComplianceSchema = v.InferOutput<typeof ReasonForNonComplianceSchema>

export const ReasonForNonComplianceCodeSchema = v.string()

export type ReasonForNonComplianceCodeSchema = v.InferOutput<
  typeof ReasonForNonComplianceCodeSchema
>

export const IsSuppressedSchema = v.boolean()

export type IsSuppressedSchema = v.InferOutput<typeof IsSuppressedSchema>

export const AuditFindingSchema = v.pipe(
  v.partial(
    v.object({
      findingId: v.intersect([
        FindingIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for this set of audit findings. This identifier is used to apply mitigation tasks to one or more sets of findings.',
          ),
        ),
      ]),
      taskId: v.intersect([
        AuditTaskIdSchema,
        v.pipe(v.any(), v.description('The ID of the audit that generated this result (finding).')),
      ]),
      checkName: v.intersect([
        AuditCheckNameSchema,
        v.pipe(v.any(), v.description('The audit check that generated this result.')),
      ]),
      taskStartTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the audit started.')),
      ]),
      findingTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the result (finding) was discovered.')),
      ]),
      severity: v.intersect([
        AuditFindingSeveritySchema,
        v.pipe(v.any(), v.description('The severity of the result (finding).')),
      ]),
      nonCompliantResource: v.intersect([
        NonCompliantResourceSchema,
        v.pipe(
          v.any(),
          v.description('The resource that was found to be noncompliant with the audit check.'),
        ),
      ]),
      relatedResources: v.intersect([
        RelatedResourcesSchema,
        v.pipe(v.any(), v.description('The list of related resources.')),
      ]),
      reasonForNonCompliance: v.intersect([
        ReasonForNonComplianceSchema,
        v.pipe(v.any(), v.description('The reason the resource was noncompliant.')),
      ]),
      reasonForNonComplianceCode: v.intersect([
        ReasonForNonComplianceCodeSchema,
        v.pipe(
          v.any(),
          v.description('A code that indicates the reason that the resource was noncompliant.'),
        ),
      ]),
      isSuppressed: v.intersect([
        IsSuppressedSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Indicates whether the audit finding was suppressed or not during reporting. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('The findings (results) of the audit.'),
)

export type AuditFindingSchema = v.InferOutput<typeof AuditFindingSchema>

export const DescribeAuditFindingResponseSchema = v.partial(
  v.object({ finding: AuditFindingSchema }),
)

export type DescribeAuditFindingResponseSchema = v.InferOutput<
  typeof DescribeAuditFindingResponseSchema
>

export const AuditMitigationActionsTaskStatusSchema = v.picklist([
  'IN_PROGRESS',
  'COMPLETED',
  'FAILED',
  'CANCELED',
])

export type AuditMitigationActionsTaskStatusSchema = v.InferOutput<
  typeof AuditMitigationActionsTaskStatusSchema
>

export const TotalFindingsCountSchema = v.pipe(v.number(), v.integer())

export type TotalFindingsCountSchema = v.InferOutput<typeof TotalFindingsCountSchema>

export const FailedFindingsCountSchema = v.pipe(v.number(), v.integer())

export type FailedFindingsCountSchema = v.InferOutput<typeof FailedFindingsCountSchema>

export const SucceededFindingsCountSchema = v.pipe(v.number(), v.integer())

export type SucceededFindingsCountSchema = v.InferOutput<typeof SucceededFindingsCountSchema>

export const SkippedFindingsCountSchema = v.pipe(v.number(), v.integer())

export type SkippedFindingsCountSchema = v.InferOutput<typeof SkippedFindingsCountSchema>

export const CanceledFindingsCountSchema = v.pipe(v.number(), v.integer())

export type CanceledFindingsCountSchema = v.InferOutput<typeof CanceledFindingsCountSchema>

export const TaskStatisticsForAuditCheckSchema = v.pipe(
  v.partial(
    v.object({
      totalFindingsCount: v.intersect([
        TotalFindingsCountSchema,
        v.pipe(
          v.any(),
          v.description('The total number of findings to which a task is being applied.'),
        ),
      ]),
      failedFindingsCount: v.intersect([
        FailedFindingsCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of findings for which at least one of the actions failed when applied.',
          ),
        ),
      ]),
      succeededFindingsCount: v.intersect([
        SucceededFindingsCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of findings for which all mitigation actions succeeded when applied.',
          ),
        ),
      ]),
      skippedFindingsCount: v.intersect([
        SkippedFindingsCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of findings skipped because of filter conditions provided in the parameters to the command.',
          ),
        ),
      ]),
      canceledFindingsCount: v.intersect([
        CanceledFindingsCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of findings to which the mitigation action task was canceled when applied.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides summary counts of how many tasks for findings are in a particular state. This information is included in the response from DescribeAuditMitigationActionsTask.',
  ),
)

export type TaskStatisticsForAuditCheckSchema = v.InferOutput<
  typeof TaskStatisticsForAuditCheckSchema
>

export const AuditMitigationActionsTaskStatisticsSchema = v.record(
  v.string(),
  TaskStatisticsForAuditCheckSchema,
)

export type AuditMitigationActionsTaskStatisticsSchema = v.InferOutput<
  typeof AuditMitigationActionsTaskStatisticsSchema
>

export const FindingIdsSchema = v.pipe(v.array(FindingIdSchema), v.minLength(1), v.maxLength(25))

export type FindingIdsSchema = v.InferOutput<typeof FindingIdsSchema>

export const ReasonForNonComplianceCodesSchema = v.pipe(
  v.array(ReasonForNonComplianceCodeSchema),
  v.minLength(1),
  v.maxLength(25),
)

export type ReasonForNonComplianceCodesSchema = v.InferOutput<
  typeof ReasonForNonComplianceCodesSchema
>

export const AuditCheckToReasonCodeFilterSchema = v.record(
  v.string(),
  ReasonForNonComplianceCodesSchema,
)

export type AuditCheckToReasonCodeFilterSchema = v.InferOutput<
  typeof AuditCheckToReasonCodeFilterSchema
>

export const AuditMitigationActionsTaskTargetSchema = v.pipe(
  v.partial(
    v.object({
      auditTaskId: v.intersect([
        AuditTaskIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the task will apply a mitigation action to findings from a specific audit, this value uniquely identifies the audit.',
          ),
        ),
      ]),
      findingIds: v.intersect([
        FindingIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the task will apply a mitigation action to one or more listed findings, this value uniquely identifies those findings.',
          ),
        ),
      ]),
      auditCheckToReasonCodeFilter: v.intersect([
        AuditCheckToReasonCodeFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies a filter in the form of an audit check and set of reason codes that identify the findings from the audit to which the audit mitigation actions task apply.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Used in MitigationActionParams, this information identifies the target findings to which the mitigation actions are applied. Only one entry appears.',
  ),
)

export type AuditMitigationActionsTaskTargetSchema = v.InferOutput<
  typeof AuditMitigationActionsTaskTargetSchema
>

export const MitigationActionNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_-]+/),
  v.maxCodePoints(128),
)

export type MitigationActionNameSchema = v.InferOutput<typeof MitigationActionNameSchema>

export const MitigationActionNameListSchema = v.pipe(
  v.array(MitigationActionNameSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type MitigationActionNameListSchema = v.InferOutput<typeof MitigationActionNameListSchema>

export const AuditCheckToActionsMappingSchema = v.record(v.string(), MitigationActionNameListSchema)

export type AuditCheckToActionsMappingSchema = v.InferOutput<
  typeof AuditCheckToActionsMappingSchema
>

export const MitigationActionParamsSchema = v.pipe(
  v.partial(
    v.object({
      updateDeviceCertificateParams: v.intersect([
        UpdateDeviceCertificateParamsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
          ),
        ),
      ]),
      updateCACertificateParams: v.intersect([
        UpdateCACertificateParamsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
          ),
        ),
      ]),
      addThingsToThingGroupParams: v.intersect([
        AddThingsToThingGroupParamsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
          ),
        ),
      ]),
      replaceDefaultPolicyVersionParams: v.intersect([
        ReplaceDefaultPolicyVersionParamsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
          ),
        ),
      ]),
      enableIoTLoggingParams: v.intersect([
        EnableIoTLoggingParamsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
          ),
        ),
      ]),
      publishFindingToSnsParams: v.intersect([
        PublishFindingToSnsParamsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
  ),
)

export type MitigationActionParamsSchema = v.InferOutput<typeof MitigationActionParamsSchema>

export const MitigationActionSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        MitigationActionNameSchema,
        v.pipe(v.any(), v.description('A user-friendly name for the mitigation action.')),
      ]),
      id: v.intersect([
        MitigationActionIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the mitigation action.')),
      ]),
      roleArn: v.intersect([
        RoleArnSchema,
        v.pipe(v.any(), v.description('The IAM role ARN used to apply this mitigation action.')),
      ]),
      actionParams: v.intersect([
        MitigationActionParamsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The set of parameters for this mitigation action. The parameters vary, depending on the kind of action you apply.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes which changes should be applied as part of a mitigation action.'),
)

export type MitigationActionSchema = v.InferOutput<typeof MitigationActionSchema>

export const MitigationActionListSchema = v.array(MitigationActionSchema)

export type MitigationActionListSchema = v.InferOutput<typeof MitigationActionListSchema>

export const DescribeAuditMitigationActionsTaskResponseSchema = v.partial(
  v.object({
    taskStatus: v.intersect([
      AuditMitigationActionsTaskStatusSchema,
      v.pipe(v.any(), v.description('The current status of the task.')),
    ]),
    startTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date and time when the task was started.')),
    ]),
    endTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date and time when the task was completed or canceled.')),
    ]),
    taskStatistics: v.intersect([
      AuditMitigationActionsTaskStatisticsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Aggregate counts of the results when the mitigation tasks were applied to the findings for this audit mitigation actions task.',
        ),
      ),
    ]),
    target: v.intersect([
      AuditMitigationActionsTaskTargetSchema,
      v.pipe(
        v.any(),
        v.description(
          'Identifies the findings to which the mitigation actions are applied. This can be by audit checks, by audit task, or a set of findings.',
        ),
      ),
    ]),
    auditCheckToActionsMapping: v.intersect([
      AuditCheckToActionsMappingSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the mitigation actions that should be applied to specific audit checks.',
        ),
      ),
    ]),
    actionsDefinition: v.intersect([
      MitigationActionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the mitigation actions and their parameters that are applied as part of this task.',
        ),
      ),
    ]),
  }),
)

export type DescribeAuditMitigationActionsTaskResponseSchema = v.InferOutput<
  typeof DescribeAuditMitigationActionsTaskResponseSchema
>

export const SuppressIndefinitelySchema = v.boolean()

export type SuppressIndefinitelySchema = v.InferOutput<typeof SuppressIndefinitelySchema>

export const AuditDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\p{Graph}\x20]*/u),
  v.maxCodePoints(1000),
)

export type AuditDescriptionSchema = v.InferOutput<typeof AuditDescriptionSchema>

export const DescribeAuditSuppressionResponseSchema = v.partial(
  v.object({
    checkName: AuditCheckNameSchema,
    resourceIdentifier: ResourceIdentifierSchema,
    expirationDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(' The epoch timestamp in seconds at which this suppression expires. '),
      ),
    ]),
    suppressIndefinitely: v.intersect([
      SuppressIndefinitelySchema,
      v.pipe(
        v.any(),
        v.description(' Indicates whether a suppression should exist indefinitely or not. '),
      ),
    ]),
    description: v.intersect([
      AuditDescriptionSchema,
      v.pipe(v.any(), v.description(' The description of the audit suppression. ')),
    ]),
  }),
)

export type DescribeAuditSuppressionResponseSchema = v.InferOutput<
  typeof DescribeAuditSuppressionResponseSchema
>

export const AuditTaskStatusSchema = v.picklist(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED'])

export type AuditTaskStatusSchema = v.InferOutput<typeof AuditTaskStatusSchema>

export const AuditTaskTypeSchema = v.picklist(['ON_DEMAND_AUDIT_TASK', 'SCHEDULED_AUDIT_TASK'])

export type AuditTaskTypeSchema = v.InferOutput<typeof AuditTaskTypeSchema>

export const TotalChecksCountSchema = v.pipe(v.number(), v.integer())

export type TotalChecksCountSchema = v.InferOutput<typeof TotalChecksCountSchema>

export const InProgressChecksCountSchema = v.pipe(v.number(), v.integer())

export type InProgressChecksCountSchema = v.InferOutput<typeof InProgressChecksCountSchema>

export const WaitingForDataCollectionChecksCountSchema = v.pipe(v.number(), v.integer())

export type WaitingForDataCollectionChecksCountSchema = v.InferOutput<
  typeof WaitingForDataCollectionChecksCountSchema
>

export const CompliantChecksCountSchema = v.pipe(v.number(), v.integer())

export type CompliantChecksCountSchema = v.InferOutput<typeof CompliantChecksCountSchema>

export const NonCompliantChecksCountSchema = v.pipe(v.number(), v.integer())

export type NonCompliantChecksCountSchema = v.InferOutput<typeof NonCompliantChecksCountSchema>

export const FailedChecksCountSchema = v.pipe(v.number(), v.integer())

export type FailedChecksCountSchema = v.InferOutput<typeof FailedChecksCountSchema>

export const CanceledChecksCountSchema = v.pipe(v.number(), v.integer())

export type CanceledChecksCountSchema = v.InferOutput<typeof CanceledChecksCountSchema>

export const TaskStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      totalChecks: v.intersect([
        TotalChecksCountSchema,
        v.pipe(v.any(), v.description('The number of checks in this audit.')),
      ]),
      inProgressChecks: v.intersect([
        InProgressChecksCountSchema,
        v.pipe(v.any(), v.description('The number of checks in progress.')),
      ]),
      waitingForDataCollectionChecks: v.intersect([
        WaitingForDataCollectionChecksCountSchema,
        v.pipe(v.any(), v.description('The number of checks waiting for data collection.')),
      ]),
      compliantChecks: v.intersect([
        CompliantChecksCountSchema,
        v.pipe(v.any(), v.description('The number of checks that found compliant resources.')),
      ]),
      nonCompliantChecks: v.intersect([
        NonCompliantChecksCountSchema,
        v.pipe(v.any(), v.description('The number of checks that found noncompliant resources.')),
      ]),
      failedChecks: v.intersect([
        FailedChecksCountSchema,
        v.pipe(v.any(), v.description('The number of checks.')),
      ]),
      canceledChecks: v.intersect([
        CanceledChecksCountSchema,
        v.pipe(
          v.any(),
          v.description('The number of checks that did not run because the audit was canceled.'),
        ),
      ]),
    }),
  ),
  v.description('Statistics for the checks performed during the audit.'),
)

export type TaskStatisticsSchema = v.InferOutput<typeof TaskStatisticsSchema>

export const ScheduledAuditNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ScheduledAuditNameSchema = v.InferOutput<typeof ScheduledAuditNameSchema>

export const AuditCheckRunStatusSchema = v.picklist([
  'IN_PROGRESS',
  'WAITING_FOR_DATA_COLLECTION',
  'CANCELED',
  'COMPLETED_COMPLIANT',
  'COMPLETED_NON_COMPLIANT',
  'FAILED',
])

export type AuditCheckRunStatusSchema = v.InferOutput<typeof AuditCheckRunStatusSchema>

export const CheckCompliantSchema = v.boolean()

export type CheckCompliantSchema = v.InferOutput<typeof CheckCompliantSchema>

export const TotalResourcesCountSchema = v.pipe(v.number(), v.integer())

export type TotalResourcesCountSchema = v.InferOutput<typeof TotalResourcesCountSchema>

export const NonCompliantResourcesCountSchema = v.pipe(v.number(), v.integer())

export type NonCompliantResourcesCountSchema = v.InferOutput<
  typeof NonCompliantResourcesCountSchema
>

export const SuppressedNonCompliantResourcesCountSchema = v.pipe(v.number(), v.integer())

export type SuppressedNonCompliantResourcesCountSchema = v.InferOutput<
  typeof SuppressedNonCompliantResourcesCountSchema
>

export const ErrorCodeSchema = v.string()

export type ErrorCodeSchema = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorMessageSchema = v.pipe(v.string(), v.maxCodePoints(2048))

export type ErrorMessageSchema = v.InferOutput<typeof ErrorMessageSchema>

export const AuditCheckDetailsSchema = v.pipe(
  v.partial(
    v.object({
      checkRunStatus: v.intersect([
        AuditCheckRunStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The completion status of this check. One of "IN_PROGRESS", "WAITING_FOR_DATA_COLLECTION", "CANCELED", "COMPLETED_COMPLIANT", "COMPLETED_NON_COMPLIANT", or "FAILED".',
          ),
        ),
      ]),
      checkCompliant: v.intersect([
        CheckCompliantSchema,
        v.pipe(
          v.any(),
          v.description('True if the check is complete and found all resources compliant.'),
        ),
      ]),
      totalResourcesCount: v.intersect([
        TotalResourcesCountSchema,
        v.pipe(v.any(), v.description('The number of resources on which the check was performed.')),
      ]),
      nonCompliantResourcesCount: v.intersect([
        NonCompliantResourcesCountSchema,
        v.pipe(
          v.any(),
          v.description('The number of resources that were found noncompliant during the check.'),
        ),
      ]),
      suppressedNonCompliantResourcesCount: v.intersect([
        SuppressedNonCompliantResourcesCountSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Describes how many of the non-compliant resources created during the evaluation of an audit check were marked as suppressed. ',
          ),
        ),
      ]),
      errorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code of any error encountered when this check is performed during this audit. One of "INSUFFICIENT_PERMISSIONS" or "AUDIT_CHECK_DISABLED".',
          ),
        ),
      ]),
      message: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The message associated with any error encountered when this check is performed during this audit.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the audit check.'),
)

export type AuditCheckDetailsSchema = v.InferOutput<typeof AuditCheckDetailsSchema>

export const AuditDetailsSchema = v.record(v.string(), AuditCheckDetailsSchema)

export type AuditDetailsSchema = v.InferOutput<typeof AuditDetailsSchema>

export const DescribeAuditTaskResponseSchema = v.partial(
  v.object({
    taskStatus: v.intersect([
      AuditTaskStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the audit: one of "IN_PROGRESS", "COMPLETED", "FAILED", or "CANCELED".',
        ),
      ),
    ]),
    taskType: v.intersect([
      AuditTaskTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of audit: "ON_DEMAND_AUDIT_TASK" or "SCHEDULED_AUDIT_TASK".'),
      ),
    ]),
    taskStartTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time the audit started.')),
    ]),
    taskStatistics: v.intersect([
      TaskStatisticsSchema,
      v.pipe(v.any(), v.description('Statistical information about the audit.')),
    ]),
    scheduledAuditName: v.intersect([
      ScheduledAuditNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the scheduled audit (only if the audit was a scheduled audit).'),
      ),
    ]),
    auditDetails: v.intersect([
      AuditDetailsSchema,
      v.pipe(
        v.any(),
        v.description('Detailed information about each check performed during this audit.'),
      ),
    ]),
  }),
)

export type DescribeAuditTaskResponseSchema = v.InferOutput<typeof DescribeAuditTaskResponseSchema>

export const AuthorizerFunctionArnSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.maxCodePoints(2048),
)

export type AuthorizerFunctionArnSchema = v.InferOutput<typeof AuthorizerFunctionArnSchema>

export const TokenKeyNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TokenKeyNameSchema = v.InferOutput<typeof TokenKeyNameSchema>

export const PublicKeyMapSchema = v.record(v.string(), KeyValueSchema)

export type PublicKeyMapSchema = v.InferOutput<typeof PublicKeyMapSchema>

export const AuthorizerStatusSchema = v.picklist(['ACTIVE', 'INACTIVE'])

export type AuthorizerStatusSchema = v.InferOutput<typeof AuthorizerStatusSchema>

export const BooleanKeySchema = v.boolean()

export type BooleanKeySchema = v.InferOutput<typeof BooleanKeySchema>

export const EnableCachingForHttpSchema = v.boolean()

export type EnableCachingForHttpSchema = v.InferOutput<typeof EnableCachingForHttpSchema>

export const AuthorizerDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      authorizerName: v.intersect([
        AuthorizerNameSchema,
        v.pipe(v.any(), v.description('The authorizer name.')),
      ]),
      authorizerArn: v.intersect([
        AuthorizerArnSchema,
        v.pipe(v.any(), v.description('The authorizer ARN.')),
      ]),
      authorizerFunctionArn: v.intersect([
        AuthorizerFunctionArnSchema,
        v.pipe(v.any(), v.description("The authorizer's Lambda function ARN.")),
      ]),
      tokenKeyName: v.intersect([
        TokenKeyNameSchema,
        v.pipe(v.any(), v.description('The key used to extract the token from the HTTP headers.')),
      ]),
      tokenSigningPublicKeys: v.intersect([
        PublicKeyMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The public keys used to validate the token signature returned by your custom authentication service.',
          ),
        ),
      ]),
      status: v.intersect([
        AuthorizerStatusSchema,
        v.pipe(v.any(), v.description('The status of the authorizer.')),
      ]),
      creationDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The UNIX timestamp of when the authorizer was created.')),
      ]),
      lastModifiedDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description('The UNIX timestamp of when the authorizer was last updated.'),
        ),
      ]),
      signingDisabled: v.intersect([
        BooleanKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether IoT validates the token signature in an authorization request.',
          ),
        ),
      ]),
      enableCachingForHttp: v.intersect([
        EnableCachingForHttpSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>true</code>, the result from the authorizer’s Lambda function is cached for the time specified in <code>refreshAfterInSeconds</code>. The cached result is used while the device reuses the same HTTP connection.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The authorizer description.'),
)

export type AuthorizerDescriptionSchema = v.InferOutput<typeof AuthorizerDescriptionSchema>

export const DescribeAuthorizerResponseSchema = v.partial(
  v.object({
    authorizerDescription: v.intersect([
      AuthorizerDescriptionSchema,
      v.pipe(v.any(), v.description('The authorizer description.')),
    ]),
  }),
)

export type DescribeAuthorizerResponseSchema = v.InferOutput<
  typeof DescribeAuthorizerResponseSchema
>

export const VersionSchema = v.pipe(v.number(), v.integer())

export type VersionSchema = v.InferOutput<typeof VersionSchema>

export const BillingGroupPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      billingGroupDescription: v.intersect([
        BillingGroupDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the billing group.')),
      ]),
    }),
  ),
  v.description('The properties of a billing group.'),
)

export type BillingGroupPropertiesSchema = v.InferOutput<typeof BillingGroupPropertiesSchema>

export const CreationDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CreationDateSchema = v.InferOutput<typeof CreationDateSchema>

export const BillingGroupMetadataSchema = v.pipe(
  v.partial(
    v.object({
      creationDate: v.intersect([
        CreationDateSchema,
        v.pipe(v.any(), v.description('The date the billing group was created.')),
      ]),
    }),
  ),
  v.description('Additional information about the billing group.'),
)

export type BillingGroupMetadataSchema = v.InferOutput<typeof BillingGroupMetadataSchema>

export const DescribeBillingGroupResponseSchema = v.partial(
  v.object({
    billingGroupName: v.intersect([
      BillingGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the billing group.')),
    ]),
    billingGroupId: v.intersect([
      BillingGroupIdSchema,
      v.pipe(v.any(), v.description('The ID of the billing group.')),
    ]),
    billingGroupArn: v.intersect([
      BillingGroupArnSchema,
      v.pipe(v.any(), v.description('The ARN of the billing group.')),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the billing group.')),
    ]),
    billingGroupProperties: v.intersect([
      BillingGroupPropertiesSchema,
      v.pipe(v.any(), v.description('The properties of the billing group.')),
    ]),
    billingGroupMetadata: v.intersect([
      BillingGroupMetadataSchema,
      v.pipe(v.any(), v.description('Additional information about the billing group.')),
    ]),
  }),
)

export type DescribeBillingGroupResponseSchema = v.InferOutput<
  typeof DescribeBillingGroupResponseSchema
>

export const CACertificateStatusSchema = v.picklist(['ACTIVE', 'INACTIVE'])

export type CACertificateStatusSchema = v.InferOutput<typeof CACertificateStatusSchema>

export const AutoRegistrationStatusSchema = v.picklist(['ENABLE', 'DISABLE'])

export type AutoRegistrationStatusSchema = v.InferOutput<typeof AutoRegistrationStatusSchema>

export const CustomerVersionSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type CustomerVersionSchema = v.InferOutput<typeof CustomerVersionSchema>

export const GenerationIdSchema = v.string()

export type GenerationIdSchema = v.InferOutput<typeof GenerationIdSchema>

export const CertificateValiditySchema = v.pipe(
  v.partial(
    v.object({
      notBefore: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The certificate is not valid before this date.')),
      ]),
      notAfter: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The certificate is not valid after this date.')),
      ]),
    }),
  ),
  v.description('When the certificate is valid.'),
)

export type CertificateValiditySchema = v.InferOutput<typeof CertificateValiditySchema>

export const CertificateModeSchema = v.picklist(['DEFAULT', 'SNI_ONLY'])

export type CertificateModeSchema = v.InferOutput<typeof CertificateModeSchema>

export const CACertificateDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      certificateArn: v.intersect([
        CertificateArnSchema,
        v.pipe(v.any(), v.description('The CA certificate ARN.')),
      ]),
      certificateId: v.intersect([
        CertificateIdSchema,
        v.pipe(v.any(), v.description('The CA certificate ID.')),
      ]),
      status: v.intersect([
        CACertificateStatusSchema,
        v.pipe(v.any(), v.description('The status of a CA certificate.')),
      ]),
      certificatePem: v.intersect([
        CertificatePemSchema,
        v.pipe(v.any(), v.description('The CA certificate data, in PEM format.')),
      ]),
      ownedBy: v.intersect([
        AwsAccountIdSchema,
        v.pipe(v.any(), v.description('The owner of the CA certificate.')),
      ]),
      creationDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date the CA certificate was created.')),
      ]),
      autoRegistrationStatus: v.intersect([
        AutoRegistrationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether the CA certificate configured for auto registration of device certificates. Valid values are "ENABLE" and "DISABLE"',
          ),
        ),
      ]),
      lastModifiedDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date the CA certificate was last modified.')),
      ]),
      customerVersion: v.intersect([
        CustomerVersionSchema,
        v.pipe(v.any(), v.description('The customer version of the CA certificate.')),
      ]),
      generationId: v.intersect([
        GenerationIdSchema,
        v.pipe(v.any(), v.description('The generation ID of the CA certificate.')),
      ]),
      validity: v.intersect([
        CertificateValiditySchema,
        v.pipe(v.any(), v.description('When the CA certificate is valid.')),
      ]),
      certificateMode: v.intersect([
        CertificateModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The mode of the CA. </p> <p>All the device certificates that are registered using this CA will be registered in the same mode as the CA. For more information about certificate mode for device certificates, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode">certificate mode</a>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a CA certificate.'),
)

export type CACertificateDescriptionSchema = v.InferOutput<typeof CACertificateDescriptionSchema>

export const TemplateBodySchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(10240),
)

export type TemplateBodySchema = v.InferOutput<typeof TemplateBodySchema>

export const RegistrationConfigSchema = v.pipe(
  v.partial(
    v.object({
      templateBody: v.intersect([
        TemplateBodySchema,
        v.pipe(v.any(), v.description('The template body.')),
      ]),
      roleArn: v.intersect([RoleArnSchema, v.pipe(v.any(), v.description('The ARN of the role.'))]),
      templateName: v.intersect([
        TemplateNameSchema,
        v.pipe(v.any(), v.description('The name of the provisioning template.')),
      ]),
    }),
  ),
  v.description('The registration configuration.'),
)

export type RegistrationConfigSchema = v.InferOutput<typeof RegistrationConfigSchema>

export const DescribeCACertificateResponseSchema = v.pipe(
  v.partial(
    v.object({
      certificateDescription: v.intersect([
        CACertificateDescriptionSchema,
        v.pipe(v.any(), v.description('The CA certificate description.')),
      ]),
      registrationConfig: v.intersect([
        RegistrationConfigSchema,
        v.pipe(v.any(), v.description('Information about the registration configuration.')),
      ]),
    }),
  ),
  v.description('The output from the DescribeCACertificate operation.'),
)

export type DescribeCACertificateResponseSchema = v.InferOutput<
  typeof DescribeCACertificateResponseSchema
>

export const CertificateStatusSchema = v.picklist([
  'ACTIVE',
  'INACTIVE',
  'REVOKED',
  'PENDING_TRANSFER',
  'REGISTER_INACTIVE',
  'PENDING_ACTIVATION',
])

export type CertificateStatusSchema = v.InferOutput<typeof CertificateStatusSchema>

export const MessageSchema = v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(128))

export type MessageSchema = v.InferOutput<typeof MessageSchema>

export const TransferDataSchema = v.pipe(
  v.partial(
    v.object({
      transferMessage: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description('The transfer message.')),
      ]),
      rejectReason: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description('The reason why the transfer was rejected.')),
      ]),
      transferDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date the transfer took place.')),
      ]),
      acceptDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date the transfer was accepted.')),
      ]),
      rejectDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date the transfer was rejected.')),
      ]),
    }),
  ),
  v.description('Data used to transfer a certificate to an Amazon Web Services account.'),
)

export type TransferDataSchema = v.InferOutput<typeof TransferDataSchema>

export const CertificateDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      certificateArn: v.intersect([
        CertificateArnSchema,
        v.pipe(v.any(), v.description('The ARN of the certificate.')),
      ]),
      certificateId: v.intersect([
        CertificateIdSchema,
        v.pipe(v.any(), v.description('The ID of the certificate.')),
      ]),
      caCertificateId: v.intersect([
        CertificateIdSchema,
        v.pipe(
          v.any(),
          v.description('The certificate ID of the CA certificate used to sign this certificate.'),
        ),
      ]),
      status: v.intersect([
        CertificateStatusSchema,
        v.pipe(v.any(), v.description('The status of the certificate.')),
      ]),
      certificatePem: v.intersect([
        CertificatePemSchema,
        v.pipe(v.any(), v.description('The certificate data, in PEM format.')),
      ]),
      ownedBy: v.intersect([
        AwsAccountIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Amazon Web Services account that owns the certificate.'),
        ),
      ]),
      previousOwnedBy: v.intersect([
        AwsAccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Amazon Web Services account of the previous owner of the certificate.',
          ),
        ),
      ]),
      creationDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date and time the certificate was created.')),
      ]),
      lastModifiedDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date and time the certificate was last modified.')),
      ]),
      customerVersion: v.intersect([
        CustomerVersionSchema,
        v.pipe(v.any(), v.description('The customer version of the certificate.')),
      ]),
      transferData: v.intersect([
        TransferDataSchema,
        v.pipe(v.any(), v.description('The transfer data.')),
      ]),
      generationId: v.intersect([
        GenerationIdSchema,
        v.pipe(v.any(), v.description('The generation ID of the certificate.')),
      ]),
      validity: v.intersect([
        CertificateValiditySchema,
        v.pipe(v.any(), v.description('When the certificate is valid.')),
      ]),
      certificateMode: v.intersect([
        CertificateModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The mode of the certificate.</p> <p> <code>DEFAULT</code>: A certificate in <code>DEFAULT</code> mode is either generated by Amazon Web Services IoT Core or registered with an issuer certificate authority (CA) in <code>DEFAULT</code> mode. Devices with certificates in <code>DEFAULT</code> mode aren\'t required to send the Server Name Indication (SNI) extension when connecting to Amazon Web Services IoT Core. However, to use features such as custom domains and VPC endpoints, we recommend that you use the SNI extension when connecting to Amazon Web Services IoT Core.</p> <p> <code>SNI_ONLY</code>: A certificate in <code>SNI_ONLY</code> mode is registered without an issuer CA. Devices with certificates in <code>SNI_ONLY</code> mode must send the SNI extension when connecting to Amazon Web Services IoT Core. </p> <p>For more information about the value for SNI extension, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/transport-security.html">Transport security in IoT</a>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a certificate.'),
)

export type CertificateDescriptionSchema = v.InferOutput<typeof CertificateDescriptionSchema>

export const DescribeCertificateResponseSchema = v.pipe(
  v.partial(
    v.object({
      certificateDescription: v.intersect([
        CertificateDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the certificate.')),
      ]),
    }),
  ),
  v.description('The output of the DescribeCertificate operation.'),
)

export type DescribeCertificateResponseSchema = v.InferOutput<
  typeof DescribeCertificateResponseSchema
>

export const CustomMetricTypeSchema = v.picklist([
  'string-list',
  'ip-address-list',
  'number-list',
  'number',
])

export type CustomMetricTypeSchema = v.InferOutput<typeof CustomMetricTypeSchema>

export const CustomMetricDisplayNameSchema = v.pipe(
  v.string(),
  v.regex(/[\p{Graph}\x20]*/u),
  v.maxCodePoints(128),
)

export type CustomMetricDisplayNameSchema = v.InferOutput<typeof CustomMetricDisplayNameSchema>

export const DescribeCustomMetricResponseSchema = v.partial(
  v.object({
    metricName: v.intersect([
      MetricNameSchema,
      v.pipe(v.any(), v.description(' The name of the custom metric. ')),
    ]),
    metricArn: v.intersect([
      CustomMetricArnSchema,
      v.pipe(v.any(), v.description(' The Amazon Resource Number (ARN) of the custom metric. ')),
    ]),
    metricType: v.intersect([
      CustomMetricTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a single metric value as an input, but while submitting the metrics value in the DeviceMetrics report, it must be passed as an array with a single value.</p> </important>',
        ),
      ),
    ]),
    displayName: v.intersect([
      CustomMetricDisplayNameSchema,
      v.pipe(
        v.any(),
        v.description(
          " Field represents a friendly name in the console for the custom metric; doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. Can be updated. ",
        ),
      ),
    ]),
    creationDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(' The creation date of the custom metric in milliseconds since epoch. '),
      ),
    ]),
    lastModifiedDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The time the custom metric was last modified in milliseconds since epoch. ',
        ),
      ),
    ]),
  }),
)

export type DescribeCustomMetricResponseSchema = v.InferOutput<
  typeof DescribeCustomMetricResponseSchema
>

export const DescribeDefaultAuthorizerResponseSchema = v.partial(
  v.object({
    authorizerDescription: v.intersect([
      AuthorizerDescriptionSchema,
      v.pipe(v.any(), v.description("The default authorizer's description.")),
    ]),
  }),
)

export type DescribeDefaultAuthorizerResponseSchema = v.InferOutput<
  typeof DescribeDefaultAuthorizerResponseSchema
>

export const MitigationActionsTaskIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type MitigationActionsTaskIdSchema = v.InferOutput<typeof MitigationActionsTaskIdSchema>

export const DetectMitigationActionsTaskStatusSchema = v.picklist([
  'IN_PROGRESS',
  'SUCCESSFUL',
  'FAILED',
  'CANCELED',
])

export type DetectMitigationActionsTaskStatusSchema = v.InferOutput<
  typeof DetectMitigationActionsTaskStatusSchema
>

export const ViolationIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9\-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ViolationIdSchema = v.InferOutput<typeof ViolationIdSchema>

export const TargetViolationIdsForDetectMitigationActionsSchema = v.pipe(
  v.array(ViolationIdSchema),
  v.minLength(1),
  v.maxLength(25),
)

export type TargetViolationIdsForDetectMitigationActionsSchema = v.InferOutput<
  typeof TargetViolationIdsForDetectMitigationActionsSchema
>

export const DetectMitigationActionsTaskTargetSchema = v.pipe(
  v.partial(
    v.object({
      violationIds: v.intersect([
        TargetViolationIdsForDetectMitigationActionsSchema,
        v.pipe(v.any(), v.description(' The unique identifiers of the violations. ')),
      ]),
      securityProfileName: v.intersect([
        SecurityProfileNameSchema,
        v.pipe(v.any(), v.description(' The name of the security profile. ')),
      ]),
      behaviorName: v.intersect([
        BehaviorNameSchema,
        v.pipe(v.any(), v.description(' The name of the behavior. ')),
      ]),
    }),
  ),
  v.description(' The target of a mitigation action task. '),
)

export type DetectMitigationActionsTaskTargetSchema = v.InferOutput<
  typeof DetectMitigationActionsTaskTargetSchema
>

export const ViolationEventOccurrenceRangeSchema = v.pipe(
  v.object({
    startTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The start date and time of a time period in which violation events occurred. ',
        ),
      ),
    ]),
    endTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The end date and time of a time period in which violation events occurred. ',
        ),
      ),
    ]),
  }),
  v.description(' Specifies the time period of which violation events occurred between. '),
)

export type ViolationEventOccurrenceRangeSchema = v.InferOutput<
  typeof ViolationEventOccurrenceRangeSchema
>

export const PrimitiveBooleanSchema = v.boolean()

export type PrimitiveBooleanSchema = v.InferOutput<typeof PrimitiveBooleanSchema>

export const GenericLongValueSchema = v.pipe(v.number(), v.integer())

export type GenericLongValueSchema = v.InferOutput<typeof GenericLongValueSchema>

export const DetectMitigationActionsTaskStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      actionsExecuted: v.intersect([
        GenericLongValueSchema,
        v.pipe(v.any(), v.description(' The actions that were performed. ')),
      ]),
      actionsSkipped: v.intersect([
        GenericLongValueSchema,
        v.pipe(v.any(), v.description(' The actions that were skipped. ')),
      ]),
      actionsFailed: v.intersect([
        GenericLongValueSchema,
        v.pipe(v.any(), v.description(' The actions that failed. ')),
      ]),
    }),
  ),
  v.description(' The statistics of a mitigation action task. '),
)

export type DetectMitigationActionsTaskStatisticsSchema = v.InferOutput<
  typeof DetectMitigationActionsTaskStatisticsSchema
>

export const DetectMitigationActionsTaskSummarySchema = v.pipe(
  v.partial(
    v.object({
      taskId: v.intersect([
        MitigationActionsTaskIdSchema,
        v.pipe(v.any(), v.description(' The unique identifier of the task. ')),
      ]),
      taskStatus: v.intersect([
        DetectMitigationActionsTaskStatusSchema,
        v.pipe(v.any(), v.description(' The status of the task. ')),
      ]),
      taskStartTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description(' The date the task started. ')),
      ]),
      taskEndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description(' The date the task ended. ')),
      ]),
      target: v.intersect([
        DetectMitigationActionsTaskTargetSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the ML Detect findings to which the mitigation actions are applied. ',
          ),
        ),
      ]),
      violationEventOccurrenceRange: v.intersect([
        ViolationEventOccurrenceRangeSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies the time period of which violation events occurred between. '),
        ),
      ]),
      onlyActiveViolationsIncluded: v.intersect([
        PrimitiveBooleanSchema,
        v.pipe(v.any(), v.description(' Includes only active violations. ')),
      ]),
      suppressedAlertsIncluded: v.intersect([
        PrimitiveBooleanSchema,
        v.pipe(v.any(), v.description(' Includes suppressed alerts. ')),
      ]),
      actionsDefinition: v.intersect([
        MitigationActionListSchema,
        v.pipe(v.any(), v.description(' The definition of the actions. ')),
      ]),
      taskStatistics: v.intersect([
        DetectMitigationActionsTaskStatisticsSchema,
        v.pipe(v.any(), v.description(' The statistics of a mitigation action task. ')),
      ]),
    }),
  ),
  v.description(' The summary of the mitigation action tasks. '),
)

export type DetectMitigationActionsTaskSummarySchema = v.InferOutput<
  typeof DetectMitigationActionsTaskSummarySchema
>

export const DescribeDetectMitigationActionsTaskResponseSchema = v.partial(
  v.object({
    taskSummary: v.intersect([
      DetectMitigationActionsTaskSummarySchema,
      v.pipe(v.any(), v.description(' The description of a task. ')),
    ]),
  }),
)

export type DescribeDetectMitigationActionsTaskResponseSchema = v.InferOutput<
  typeof DescribeDetectMitigationActionsTaskResponseSchema
>

export const DimensionTypeSchema = v.literal('TOPIC_FILTER')

export type DimensionTypeSchema = v.InferOutput<typeof DimensionTypeSchema>

export const DimensionStringValuesSchema = v.pipe(
  v.array(DimensionStringValueSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type DimensionStringValuesSchema = v.InferOutput<typeof DimensionStringValuesSchema>

export const DescribeDimensionResponseSchema = v.partial(
  v.object({
    name: v.intersect([
      DimensionNameSchema,
      v.pipe(v.any(), v.description('The unique identifier for the dimension.')),
    ]),
    arn: v.intersect([
      DimensionArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the dimension.')),
    ]),
    type: v.intersect([
      DimensionTypeSchema,
      v.pipe(v.any(), v.description('The type of the dimension.')),
    ]),
    stringValues: v.intersect([
      DimensionStringValuesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value or list of values used to scope the dimension. For example, for topic filters, this is the pattern used to match the MQTT topic name.',
        ),
      ),
    ]),
    creationDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date the dimension was created.')),
    ]),
    lastModifiedDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date the dimension was last modified.')),
    ]),
  }),
)

export type DescribeDimensionResponseSchema = v.InferOutput<typeof DescribeDimensionResponseSchema>

export const ReservedDomainConfigurationNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w.:-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ReservedDomainConfigurationNameSchema = v.InferOutput<
  typeof ReservedDomainConfigurationNameSchema
>

export const DomainNameSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(253),
)

export type DomainNameSchema = v.InferOutput<typeof DomainNameSchema>

export const ServerCertificateStatusSchema = v.picklist(['INVALID', 'VALID'])

export type ServerCertificateStatusSchema = v.InferOutput<typeof ServerCertificateStatusSchema>

export const ServerCertificateStatusDetailSchema = v.string()

export type ServerCertificateStatusDetailSchema = v.InferOutput<
  typeof ServerCertificateStatusDetailSchema
>

export const ServerCertificateSummarySchema = v.pipe(
  v.partial(
    v.object({
      serverCertificateArn: v.intersect([
        AcmCertificateArnSchema,
        v.pipe(v.any(), v.description('The ARN of the server certificate.')),
      ]),
      serverCertificateStatus: v.intersect([
        ServerCertificateStatusSchema,
        v.pipe(v.any(), v.description('The status of the server certificate.')),
      ]),
      serverCertificateStatusDetail: v.intersect([
        ServerCertificateStatusDetailSchema,
        v.pipe(
          v.any(),
          v.description('Details that explain the status of the server certificate.'),
        ),
      ]),
    }),
  ),
  v.description('An object that contains information about a server certificate.'),
)

export type ServerCertificateSummarySchema = v.InferOutput<typeof ServerCertificateSummarySchema>

export const ServerCertificatesSchema = v.array(ServerCertificateSummarySchema)

export type ServerCertificatesSchema = v.InferOutput<typeof ServerCertificatesSchema>

export const AuthorizerConfigSchema = v.pipe(
  v.partial(
    v.object({
      defaultAuthorizerName: v.intersect([
        AuthorizerNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the authorization service for a domain configuration.'),
        ),
      ]),
      allowAuthorizerOverride: v.intersect([
        AllowAuthorizerOverrideSchema,
        v.pipe(
          v.any(),
          v.description(
            "A Boolean that specifies whether the domain configuration's authorization service can be overridden.",
          ),
        ),
      ]),
    }),
  ),
  v.description('An object that specifies the authorization service for a domain.'),
)

export type AuthorizerConfigSchema = v.InferOutput<typeof AuthorizerConfigSchema>

export const DomainConfigurationStatusSchema = v.picklist(['ENABLED', 'DISABLED'])

export type DomainConfigurationStatusSchema = v.InferOutput<typeof DomainConfigurationStatusSchema>

export const ServiceTypeSchema = v.picklist(['DATA', 'CREDENTIAL_PROVIDER', 'JOBS'])

export type ServiceTypeSchema = v.InferOutput<typeof ServiceTypeSchema>

export const DomainTypeSchema = v.picklist(['ENDPOINT', 'AWS_MANAGED', 'CUSTOMER_MANAGED'])

export type DomainTypeSchema = v.InferOutput<typeof DomainTypeSchema>

export const DescribeDomainConfigurationResponseSchema = v.partial(
  v.object({
    domainConfigurationName: v.intersect([
      ReservedDomainConfigurationNameSchema,
      v.pipe(v.any(), v.description('The name of the domain configuration.')),
    ]),
    domainConfigurationArn: v.intersect([
      DomainConfigurationArnSchema,
      v.pipe(v.any(), v.description('The ARN of the domain configuration.')),
    ]),
    domainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain.')),
    ]),
    serverCertificates: v.intersect([
      ServerCertificatesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list containing summary information about the server certificate included in the domain configuration.',
        ),
      ),
    ]),
    authorizerConfig: v.intersect([
      AuthorizerConfigSchema,
      v.pipe(
        v.any(),
        v.description('An object that specifies the authorization service for a domain.'),
      ),
    ]),
    domainConfigurationStatus: v.intersect([
      DomainConfigurationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean value that specifies the current state of the domain configuration.',
        ),
      ),
    ]),
    serviceType: v.intersect([
      ServiceTypeSchema,
      v.pipe(v.any(), v.description('The type of service delivered by the endpoint.')),
    ]),
    domainType: v.intersect([
      DomainTypeSchema,
      v.pipe(v.any(), v.description('The type of the domain.')),
    ]),
    lastStatusChangeDate: v.intersect([
      DateTypeSchema,
      v.pipe(
        v.any(),
        v.description("The date and time the domain configuration's status was last changed."),
      ),
    ]),
  }),
)

export type DescribeDomainConfigurationResponseSchema = v.InferOutput<
  typeof DescribeDomainConfigurationResponseSchema
>

export const EndpointAddressSchema = v.string()

export type EndpointAddressSchema = v.InferOutput<typeof EndpointAddressSchema>

export const DescribeEndpointResponseSchema = v.pipe(
  v.partial(
    v.object({
      endpointAddress: v.intersect([
        EndpointAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'The endpoint. The format of the endpoint is as follows: <i>identifier</i>.iot.<i>region</i>.amazonaws.com.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output from the DescribeEndpoint operation.'),
)

export type DescribeEndpointResponseSchema = v.InferOutput<typeof DescribeEndpointResponseSchema>

export const ConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        EnabledSchema,
        v.pipe(v.any(), v.description('True to enable the configuration.')),
      ]),
    }),
  ),
  v.description('Configuration.'),
)

export type ConfigurationSchema = v.InferOutput<typeof ConfigurationSchema>

export const EventConfigurationsSchema = v.record(v.string(), ConfigurationSchema)

export type EventConfigurationsSchema = v.InferOutput<typeof EventConfigurationsSchema>

export const LastModifiedDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastModifiedDateSchema = v.InferOutput<typeof LastModifiedDateSchema>

export const DescribeEventConfigurationsResponseSchema = v.partial(
  v.object({
    eventConfigurations: v.intersect([
      EventConfigurationsSchema,
      v.pipe(v.any(), v.description('The event configurations.')),
    ]),
    creationDate: v.intersect([
      CreationDateSchema,
      v.pipe(v.any(), v.description('The creation date of the event configuration.')),
    ]),
    lastModifiedDate: v.intersect([
      LastModifiedDateSchema,
      v.pipe(v.any(), v.description('The date the event configurations were last modified.')),
    ]),
  }),
)

export type DescribeEventConfigurationsResponseSchema = v.InferOutput<
  typeof DescribeEventConfigurationsResponseSchema
>

export const AggregationTypeSchema = v.pipe(
  v.object({
    name: v.intersect([
      AggregationTypeNameSchema,
      v.pipe(v.any(), v.description('The name of the aggregation type.')),
    ]),
    values: v.optional(
      v.intersect([
        AggregationTypeValuesSchema,
        v.pipe(v.any(), v.description('A list of the values of aggregation types.')),
      ]),
    ),
  }),
  v.description('The type of aggregation queries.'),
)

export type AggregationTypeSchema = v.InferOutput<typeof AggregationTypeSchema>

export const FleetMetricPeriodSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(60),
  v.maxValue(86400),
)

export type FleetMetricPeriodSchema = v.InferOutput<typeof FleetMetricPeriodSchema>

export const AggregationFieldSchema = v.pipe(v.string(), v.minCodePoints(1))

export type AggregationFieldSchema = v.InferOutput<typeof AggregationFieldSchema>

export const FleetMetricDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\p{Graph}\x20]*/u),
  v.maxCodePoints(1024),
)

export type FleetMetricDescriptionSchema = v.InferOutput<typeof FleetMetricDescriptionSchema>

export const FleetMetricUnitSchema = v.picklist([
  'Seconds',
  'Microseconds',
  'Milliseconds',
  'Bytes',
  'Kilobytes',
  'Megabytes',
  'Gigabytes',
  'Terabytes',
  'Bits',
  'Kilobits',
  'Megabits',
  'Gigabits',
  'Terabits',
  'Percent',
  'Count',
  'Bytes/Second',
  'Kilobytes/Second',
  'Megabytes/Second',
  'Gigabytes/Second',
  'Terabytes/Second',
  'Bits/Second',
  'Kilobits/Second',
  'Megabits/Second',
  'Gigabits/Second',
  'Terabits/Second',
  'Count/Second',
  'None',
])

export type FleetMetricUnitSchema = v.InferOutput<typeof FleetMetricUnitSchema>

export const DescribeFleetMetricResponseSchema = v.partial(
  v.object({
    metricName: v.intersect([
      FleetMetricNameSchema,
      v.pipe(v.any(), v.description('The name of the fleet metric to describe.')),
    ]),
    queryString: v.intersect([
      QueryStringSchema,
      v.pipe(v.any(), v.description('The search query string.')),
    ]),
    aggregationType: v.intersect([
      AggregationTypeSchema,
      v.pipe(v.any(), v.description('The type of the aggregation query.')),
    ]),
    period: v.intersect([
      FleetMetricPeriodSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
        ),
      ),
    ]),
    aggregationField: v.intersect([
      AggregationFieldSchema,
      v.pipe(v.any(), v.description('The field to aggregate.')),
    ]),
    description: v.intersect([
      FleetMetricDescriptionSchema,
      v.pipe(v.any(), v.description('The fleet metric description.')),
    ]),
    queryVersion: v.intersect([
      QueryVersionSchema,
      v.pipe(v.any(), v.description('The query version.')),
    ]),
    indexName: v.intersect([
      IndexNameSchema,
      v.pipe(v.any(), v.description('The name of the index to search.')),
    ]),
    creationDate: v.intersect([
      CreationDateSchema,
      v.pipe(v.any(), v.description('The date when the fleet metric is created.')),
    ]),
    lastModifiedDate: v.intersect([
      LastModifiedDateSchema,
      v.pipe(v.any(), v.description('The date when the fleet metric is last modified.')),
    ]),
    unit: v.intersect([
      FleetMetricUnitSchema,
      v.pipe(
        v.any(),
        v.description(
          'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>.',
        ),
      ),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the fleet metric.')),
    ]),
    metricArn: v.intersect([
      FleetMetricArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet metric to describe.')),
    ]),
  }),
)

export type DescribeFleetMetricResponseSchema = v.InferOutput<
  typeof DescribeFleetMetricResponseSchema
>

export const IndexStatusSchema = v.picklist(['ACTIVE', 'BUILDING', 'REBUILDING'])

export type IndexStatusSchema = v.InferOutput<typeof IndexStatusSchema>

export const IndexSchemaSchema = v.string()

export type IndexSchemaSchema = v.InferOutput<typeof IndexSchemaSchema>

export const DescribeIndexResponseSchema = v.partial(
  v.object({
    indexName: v.intersect([IndexNameSchema, v.pipe(v.any(), v.description('The index name.'))]),
    indexStatus: v.intersect([
      IndexStatusSchema,
      v.pipe(v.any(), v.description('The index status.')),
    ]),
    schema: v.intersect([
      IndexSchemaSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Contains a value that specifies the type of indexing performed. Valid values are:</p> <ul> <li> <p>REGISTRY – Your thing index contains only registry data.</p> </li> <li> <p>REGISTRY_AND_SHADOW - Your thing index contains registry data and shadow data.</p> </li> <li> <p>REGISTRY_AND_CONNECTIVITY_STATUS - Your thing index contains registry data and thing connectivity status data.</p> </li> <li> <p>REGISTRY_AND_SHADOW_AND_CONNECTIVITY_STATUS - Your thing index contains registry data, shadow data, and thing connectivity status data.</p> </li> <li> <p>MULTI_INDEXING_MODE - Your thing index contains multiple data sources. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_GetIndexingConfiguration.html">GetIndexingConfiguration</a>.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type DescribeIndexResponseSchema = v.InferOutput<typeof DescribeIndexResponseSchema>

export const JobDocumentSourceSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1350))

export type JobDocumentSourceSchema = v.InferOutput<typeof JobDocumentSourceSchema>

export const TargetSelectionSchema = v.picklist(['CONTINUOUS', 'SNAPSHOT'])

export type TargetSelectionSchema = v.InferOutput<typeof TargetSelectionSchema>

export const JobStatusSchema = v.picklist([
  'IN_PROGRESS',
  'CANCELED',
  'COMPLETED',
  'DELETION_IN_PROGRESS',
  'SCHEDULED',
])

export type JobStatusSchema = v.InferOutput<typeof JobStatusSchema>

export const ForcedSchema = v.boolean()

export type ForcedSchema = v.InferOutput<typeof ForcedSchema>

export const ReasonCodeSchema = v.pipe(
  v.string(),
  v.regex(/[\p{Upper}\p{Digit}_]+/u),
  v.maxCodePoints(128),
)

export type ReasonCodeSchema = v.InferOutput<typeof ReasonCodeSchema>

export const CommentSchema = v.pipe(v.string(), v.regex(/[^\p{C}]+/u), v.maxCodePoints(2028))

export type CommentSchema = v.InferOutput<typeof CommentSchema>

export const JobTargetsSchema = v.pipe(v.array(TargetArnSchema), v.minLength(1))

export type JobTargetsSchema = v.InferOutput<typeof JobTargetsSchema>

export const PresignedUrlConfigSchema = v.pipe(
  v.partial(
    v.object({
      roleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ARN of an IAM role that grants grants permission to download files from the S3 bucket where the job data/updates are stored. The role must also grant permission for IoT to download the files.</p> <important> <p>For information about addressing the confused deputy problem, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/cross-service-confused-deputy-prevention.html">cross-service confused deputy prevention</a> in the <i>Amazon Web Services IoT Core developer guide</i>.</p> </important>',
          ),
        ),
      ]),
      expiresInSec: v.intersect([
        ExpiresInSecSchema,
        v.pipe(
          v.any(),
          v.description(
            'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 3600 seconds. Pre-signed URLs are generated when Jobs receives an MQTT request for the job document.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Configuration for pre-signed S3 URLs.'),
)

export type PresignedUrlConfigSchema = v.InferOutput<typeof PresignedUrlConfigSchema>

export const JobExecutionsRolloutConfigSchema = v.pipe(
  v.partial(
    v.object({
      maximumPerMinute: v.intersect([
        MaxJobExecutionsPerMinSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of things that will be notified of a pending job, per minute. This parameter allows you to create a staged rollout.',
          ),
        ),
      ]),
      exponentialRate: v.intersect([
        ExponentialRolloutRateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The rate of increase for a job rollout. This parameter allows you to define an exponential rate for a job rollout.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Allows you to create a staged rollout of a job.'),
)

export type JobExecutionsRolloutConfigSchema = v.InferOutput<
  typeof JobExecutionsRolloutConfigSchema
>

export const AbortConfigSchema = v.pipe(
  v.object({
    criteriaList: v.intersect([
      AbortCriteriaListSchema,
      v.pipe(
        v.any(),
        v.description('The list of criteria that determine when and how to abort the job.'),
      ),
    ]),
  }),
  v.description('The criteria that determine when and how a job abort takes place.'),
)

export type AbortConfigSchema = v.InferOutput<typeof AbortConfigSchema>

export const ProcessingTargetNameSchema = v.string()

export type ProcessingTargetNameSchema = v.InferOutput<typeof ProcessingTargetNameSchema>

export const ProcessingTargetNameListSchema = v.array(ProcessingTargetNameSchema)

export type ProcessingTargetNameListSchema = v.InferOutput<typeof ProcessingTargetNameListSchema>

export const CanceledThingsSchema = v.pipe(v.number(), v.integer())

export type CanceledThingsSchema = v.InferOutput<typeof CanceledThingsSchema>

export const SucceededThingsSchema = v.pipe(v.number(), v.integer())

export type SucceededThingsSchema = v.InferOutput<typeof SucceededThingsSchema>

export const FailedThingsSchema = v.pipe(v.number(), v.integer())

export type FailedThingsSchema = v.InferOutput<typeof FailedThingsSchema>

export const RejectedThingsSchema = v.pipe(v.number(), v.integer())

export type RejectedThingsSchema = v.InferOutput<typeof RejectedThingsSchema>

export const QueuedThingsSchema = v.pipe(v.number(), v.integer())

export type QueuedThingsSchema = v.InferOutput<typeof QueuedThingsSchema>

export const InProgressThingsSchema = v.pipe(v.number(), v.integer())

export type InProgressThingsSchema = v.InferOutput<typeof InProgressThingsSchema>

export const RemovedThingsSchema = v.pipe(v.number(), v.integer())

export type RemovedThingsSchema = v.InferOutput<typeof RemovedThingsSchema>

export const TimedOutThingsSchema = v.pipe(v.number(), v.integer())

export type TimedOutThingsSchema = v.InferOutput<typeof TimedOutThingsSchema>

export const JobProcessDetailsSchema = v.pipe(
  v.partial(
    v.object({
      processingTargets: v.intersect([
        ProcessingTargetNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The target devices to which the job execution is being rolled out. This value will be null after the job execution has finished rolling out to all the target devices.',
          ),
        ),
      ]),
      numberOfCanceledThings: v.intersect([
        CanceledThingsSchema,
        v.pipe(v.any(), v.description('The number of things that cancelled the job.')),
      ]),
      numberOfSucceededThings: v.intersect([
        SucceededThingsSchema,
        v.pipe(
          v.any(),
          v.description('The number of things which successfully completed the job.'),
        ),
      ]),
      numberOfFailedThings: v.intersect([
        FailedThingsSchema,
        v.pipe(v.any(), v.description('The number of things that failed executing the job.')),
      ]),
      numberOfRejectedThings: v.intersect([
        RejectedThingsSchema,
        v.pipe(v.any(), v.description('The number of things that rejected the job.')),
      ]),
      numberOfQueuedThings: v.intersect([
        QueuedThingsSchema,
        v.pipe(
          v.any(),
          v.description('The number of things that are awaiting execution of the job.'),
        ),
      ]),
      numberOfInProgressThings: v.intersect([
        InProgressThingsSchema,
        v.pipe(v.any(), v.description('The number of things currently executing the job.')),
      ]),
      numberOfRemovedThings: v.intersect([
        RemovedThingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of things that are no longer scheduled to execute the job because they have been deleted or have been removed from the group that was a target of the job.',
          ),
        ),
      ]),
      numberOfTimedOutThings: v.intersect([
        TimedOutThingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of things whose job execution status is <code>TIMED_OUT</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The job process details.'),
)

export type JobProcessDetailsSchema = v.InferOutput<typeof JobProcessDetailsSchema>

export const TimeoutConfigSchema = v.pipe(
  v.partial(
    v.object({
      inProgressTimeoutInMinutes: v.intersect([
        InProgressTimeoutInMinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
  ),
)

export type TimeoutConfigSchema = v.InferOutput<typeof TimeoutConfigSchema>

export const NamespaceIdSchema = v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/))

export type NamespaceIdSchema = v.InferOutput<typeof NamespaceIdSchema>

export const JobExecutionsRetryConfigSchema = v.pipe(
  v.object({
    criteriaList: v.intersect([
      RetryCriteriaListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of criteria that determines how many retries are allowed for each failure type for a job.',
        ),
      ),
    ]),
  }),
  v.description(
    'The configuration that determines how many retries are allowed for each failure type for a job.',
  ),
)

export type JobExecutionsRetryConfigSchema = v.InferOutput<typeof JobExecutionsRetryConfigSchema>

export const ParameterMapSchema = v.record(v.string(), ParameterValueSchema)

export type ParameterMapSchema = v.InferOutput<typeof ParameterMapSchema>

export const BooleanWrapperObjectSchema = v.boolean()

export type BooleanWrapperObjectSchema = v.InferOutput<typeof BooleanWrapperObjectSchema>

export const SchedulingConfigSchema = v.pipe(
  v.partial(
    v.object({
      startTime: v.intersect([
        StringDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time a job will begin rollout of the job document to all devices in the target group for a job. The <code>startTime</code> can be scheduled up to a year in advance and must be scheduled a minimum of thirty minutes from the current time. The date and time format for the <code>startTime</code> is YYYY-MM-DD for the date and HH:MM for the time.',
          ),
        ),
      ]),
      endTime: v.intersect([
        StringDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time a job will stop rollout of the job document to all devices in the target group for a job. The <code>endTime</code> must take place no later than two years from the current time and be scheduled a minimum of thirty minutes from the current time. The minimum duration between <code>startTime</code> and <code>endTime</code> is thirty minutes. The maximum duration between <code>startTime</code> and <code>endTime</code> is two years. The date and time format for the <code>endTime</code> is YYYY-MM-DD for the date and HH:MM for the time.',
          ),
        ),
      ]),
      endBehavior: v.intersect([
        JobEndBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the end behavior for all job executions after a job reaches the selected <code>endTime</code>. If <code>endTime</code> is not selected when creating the job, then <code>endBehavior</code> does not apply.',
          ),
        ),
      ]),
      maintenanceWindows: v.intersect([
        MaintenanceWindowsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional configuration within the <code>SchedulingConfig</code> to setup a recurring maintenance window with a predetermined start time and duration for the rollout of a job document to all devices in a target group for a job.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the date and time that a job will begin the rollout of the job document to all devices in the target group. Additionally, you can specify the end behavior for each job execution when it reaches the scheduled end time.',
  ),
)

export type SchedulingConfigSchema = v.InferOutput<typeof SchedulingConfigSchema>

export const ScheduledJobRolloutSchema = v.pipe(
  v.partial(
    v.object({
      startTime: v.intersect([
        StringDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Displays the start times of the next seven maintenance window occurrences.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Displays the next seven maintenance window occurrences and their start times.'),
)

export type ScheduledJobRolloutSchema = v.InferOutput<typeof ScheduledJobRolloutSchema>

export const ScheduledJobRolloutListSchema = v.array(ScheduledJobRolloutSchema)

export type ScheduledJobRolloutListSchema = v.InferOutput<typeof ScheduledJobRolloutListSchema>

export const JobSchema = v.pipe(
  v.partial(
    v.object({
      jobArn: v.intersect([
        JobArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'An ARN identifying the job with format "arn:aws:iot:region:account:job/jobId".',
          ),
        ),
      ]),
      jobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier you assigned to this job when it was created.'),
        ),
      ]),
      targetSelection: v.intersect([
        TargetSelectionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may also be run on a thing when a change is detected in a target. For example, a job will run on a device when the thing representing the device is added to a target group, even after the job was completed by all things originally in the group. </p> <note> <p>We recommend that you use continuous jobs instead of snapshot jobs for dynamic thing group targets. By using continuous jobs, devices that join the group receive the job execution even after the job has been created.</p> </note>',
          ),
        ),
      ]),
      status: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the job, one of <code>IN_PROGRESS</code>, <code>CANCELED</code>, <code>DELETION_IN_PROGRESS</code> or <code>COMPLETED</code>. ',
          ),
        ),
      ]),
      forceCanceled: v.intersect([
        ForcedSchema,
        v.pipe(
          v.any(),
          v.description(
            'Will be <code>true</code> if the job was canceled with the optional <code>force</code> parameter set to <code>true</code>.',
          ),
        ),
      ]),
      reasonCode: v.intersect([
        ReasonCodeSchema,
        v.pipe(
          v.any(),
          v.description('If the job was updated, provides the reason code for the update.'),
        ),
      ]),
      comment: v.intersect([
        CommentSchema,
        v.pipe(
          v.any(),
          v.description('If the job was updated, describes the reason for the update.'),
        ),
      ]),
      targets: v.intersect([
        JobTargetsSchema,
        v.pipe(
          v.any(),
          v.description('A list of IoT things and thing groups to which the job should be sent.'),
        ),
      ]),
      description: v.intersect([
        JobDescriptionSchema,
        v.pipe(v.any(), v.description('A short text description of the job.')),
      ]),
      presignedUrlConfig: v.intersect([
        PresignedUrlConfigSchema,
        v.pipe(v.any(), v.description('Configuration for pre-signed S3 URLs.')),
      ]),
      jobExecutionsRolloutConfig: v.intersect([
        JobExecutionsRolloutConfigSchema,
        v.pipe(v.any(), v.description('Allows you to create a staged rollout of a job.')),
      ]),
      abortConfig: v.intersect([
        AbortConfigSchema,
        v.pipe(v.any(), v.description('Configuration for criteria to abort the job.')),
      ]),
      createdAt: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description('The time, in seconds since the epoch, when the job was created.'),
        ),
      ]),
      lastUpdatedAt: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description('The time, in seconds since the epoch, when the job was last updated.'),
        ),
      ]),
      completedAt: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description('The time, in seconds since the epoch, when the job was completed.'),
        ),
      ]),
      jobProcessDetails: v.intersect([
        JobProcessDetailsSchema,
        v.pipe(v.any(), v.description('Details about the job process.')),
      ]),
      timeoutConfig: v.intersect([
        TimeoutConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
          ),
        ),
      ]),
      namespaceId: v.intersect([
        NamespaceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that contain the value in the following format.</p> <p> <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code> </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note>',
          ),
        ),
      ]),
      jobTemplateArn: v.intersect([
        JobTemplateArnSchema,
        v.pipe(v.any(), v.description('The ARN of the job template used to create the job.')),
      ]),
      jobExecutionsRetryConfig: v.intersect([
        JobExecutionsRetryConfigSchema,
        v.pipe(v.any(), v.description('The configuration for the criteria to retry the job.')),
      ]),
      documentParameters: v.intersect([
        ParameterMapSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A key-value map that pairs the patterns that need to be replaced in a managed template job document schema. You can use the description of each key as a guidance to specify the inputs during runtime when creating a job.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
          ),
        ),
      ]),
      isConcurrent: v.intersect([
        BooleanWrapperObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether a job is concurrent. Will be true when a job is rolling out new job executions or canceling previously created executions, otherwise false.',
          ),
        ),
      ]),
      schedulingConfig: v.intersect([
        SchedulingConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration that allows you to schedule a job for a future date and time in addition to specifying the end behavior for each job execution.',
          ),
        ),
      ]),
      scheduledJobRollouts: v.intersect([
        ScheduledJobRolloutListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Displays the next seven maintenance window occurrences and their start times.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The <code>Job</code> object contains details about a job.'),
)

export type JobSchema = v.InferOutput<typeof JobSchema>

export const DescribeJobResponseSchema = v.partial(
  v.object({
    documentSource: v.intersect([
      JobDocumentSourceSchema,
      v.pipe(v.any(), v.description('An S3 link to the job document.')),
    ]),
    job: v.intersect([JobSchema, v.pipe(v.any(), v.description('Information about the job.'))]),
  }),
)

export type DescribeJobResponseSchema = v.InferOutput<typeof DescribeJobResponseSchema>

export const JobExecutionStatusSchema = v.picklist([
  'QUEUED',
  'IN_PROGRESS',
  'SUCCEEDED',
  'FAILED',
  'TIMED_OUT',
  'REJECTED',
  'REMOVED',
  'CANCELED',
])

export type JobExecutionStatusSchema = v.InferOutput<typeof JobExecutionStatusSchema>

export const DetailsMapSchema = v.record(v.string(), DetailsValueSchema)

export type DetailsMapSchema = v.InferOutput<typeof DetailsMapSchema>

export const JobExecutionStatusDetailsSchema = v.pipe(
  v.partial(
    v.object({
      detailsMap: v.intersect([
        DetailsMapSchema,
        v.pipe(v.any(), v.description('The job execution status.')),
      ]),
    }),
  ),
  v.description('Details of the job execution status.'),
)

export type JobExecutionStatusDetailsSchema = v.InferOutput<typeof JobExecutionStatusDetailsSchema>

export const ExecutionNumberSchema = v.pipe(v.number(), v.integer())

export type ExecutionNumberSchema = v.InferOutput<typeof ExecutionNumberSchema>

export const VersionNumberSchema = v.pipe(v.number(), v.integer())

export type VersionNumberSchema = v.InferOutput<typeof VersionNumberSchema>

export const ApproximateSecondsBeforeTimedOutSchema = v.pipe(v.number(), v.integer())

export type ApproximateSecondsBeforeTimedOutSchema = v.InferOutput<
  typeof ApproximateSecondsBeforeTimedOutSchema
>

export const JobExecutionSchema = v.pipe(
  v.partial(
    v.object({
      jobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier you assigned to the job when it was created.'),
        ),
      ]),
      status: v.intersect([
        JobExecutionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the job execution (IN_PROGRESS, QUEUED, FAILED, SUCCEEDED, TIMED_OUT, CANCELED, or REJECTED).',
          ),
        ),
      ]),
      forceCanceled: v.intersect([
        ForcedSchema,
        v.pipe(
          v.any(),
          v.description(
            'Will be <code>true</code> if the job execution was canceled with the optional <code>force</code> parameter set to <code>true</code>.',
          ),
        ),
      ]),
      statusDetails: v.intersect([
        JobExecutionStatusDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of name/value pairs that describe the status of the job execution.',
          ),
        ),
      ]),
      thingArn: v.intersect([
        ThingArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the thing on which the job execution is running.'),
        ),
      ]),
      queuedAt: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description('The time, in seconds since the epoch, when the job execution was queued.'),
        ),
      ]),
      startedAt: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description('The time, in seconds since the epoch, when the job execution started.'),
        ),
      ]),
      lastUpdatedAt: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in seconds since the epoch, when the job execution was last updated.',
          ),
        ),
      ]),
      executionNumber: v.intersect([
        ExecutionNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string (consisting of the digits "0" through "9") which identifies this particular job execution on this particular device. It can be used in commands which return or update job execution information. ',
          ),
        ),
      ]),
      versionNumber: v.intersect([
        VersionNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the job execution. Job execution versions are incremented each time they are updated by a device.',
          ),
        ),
      ]),
      approximateSecondsBeforeTimedOut: v.intersect([
        ApproximateSecondsBeforeTimedOutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The estimated number of seconds that remain before the job execution status will be changed to <code>TIMED_OUT</code>. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The actual job execution timeout can occur up to 60 seconds later than the estimated duration. This value will not be included if the job execution has reached a terminal status.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The job execution object represents the execution of a job on a particular device.',
  ),
)

export type JobExecutionSchema = v.InferOutput<typeof JobExecutionSchema>

export const DescribeJobExecutionResponseSchema = v.partial(
  v.object({
    execution: v.intersect([
      JobExecutionSchema,
      v.pipe(v.any(), v.description('Information about the job execution.')),
    ]),
  }),
)

export type DescribeJobExecutionResponseSchema = v.InferOutput<
  typeof DescribeJobExecutionResponseSchema
>

export const JobDocumentSchema = v.pipe(v.string(), v.maxCodePoints(32768))

export type JobDocumentSchema = v.InferOutput<typeof JobDocumentSchema>

export const DescribeJobTemplateResponseSchema = v.partial(
  v.object({
    jobTemplateArn: v.intersect([
      JobTemplateArnSchema,
      v.pipe(v.any(), v.description('The ARN of the job template.')),
    ]),
    jobTemplateId: v.intersect([
      JobTemplateIdSchema,
      v.pipe(v.any(), v.description('The unique identifier of the job template.')),
    ]),
    description: v.intersect([
      JobDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the job template.')),
    ]),
    documentSource: v.intersect([
      JobDocumentSourceSchema,
      v.pipe(v.any(), v.description('An S3 link to the job document.')),
    ]),
    document: v.intersect([JobDocumentSchema, v.pipe(v.any(), v.description('The job document.'))]),
    createdAt: v.intersect([
      DateTypeSchema,
      v.pipe(
        v.any(),
        v.description('The time, in seconds since the epoch, when the job template was created.'),
      ),
    ]),
    presignedUrlConfig: PresignedUrlConfigSchema,
    jobExecutionsRolloutConfig: JobExecutionsRolloutConfigSchema,
    abortConfig: AbortConfigSchema,
    timeoutConfig: TimeoutConfigSchema,
    jobExecutionsRetryConfig: v.intersect([
      JobExecutionsRetryConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration that determines how many retries are allowed for each failure type for a job.',
        ),
      ),
    ]),
    maintenanceWindows: v.intersect([
      MaintenanceWindowsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Allows you to configure an optional maintenance window for the rollout of a job document to all devices in the target group for a job.',
        ),
      ),
    ]),
  }),
)

export type DescribeJobTemplateResponseSchema = v.InferOutput<
  typeof DescribeJobTemplateResponseSchema
>

export const ManagedJobTemplateNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ManagedJobTemplateNameSchema = v.InferOutput<typeof ManagedJobTemplateNameSchema>

export const ManagedTemplateVersionSchema = v.pipe(v.string(), v.regex(/^[1-9]+.[0-9]+/))

export type ManagedTemplateVersionSchema = v.InferOutput<typeof ManagedTemplateVersionSchema>

export const EnvironmentSchema = v.pipe(v.string(), v.regex(/[^\p{C}]+/u))

export type EnvironmentSchema = v.InferOutput<typeof EnvironmentSchema>

export const EnvironmentsSchema = v.array(EnvironmentSchema)

export type EnvironmentsSchema = v.InferOutput<typeof EnvironmentsSchema>

export const ParameterKeySchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ParameterKeySchema = v.InferOutput<typeof ParameterKeySchema>

export const RegexSchema = v.string()

export type RegexSchema = v.InferOutput<typeof RegexSchema>

export const ExampleSchema = v.pipe(v.string(), v.regex(/[^\p{C}]+/u))

export type ExampleSchema = v.InferOutput<typeof ExampleSchema>

export const OptionalSchema = v.boolean()

export type OptionalSchema = v.InferOutput<typeof OptionalSchema>

export const DocumentParameterSchema = v.pipe(
  v.partial(
    v.object({
      key: v.intersect([
        ParameterKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'Key of the map field containing the patterns that need to be replaced in a managed template job document schema.',
          ),
        ),
      ]),
      description: v.intersect([
        JobDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Description of the map field containing the patterns that need to be replaced in a managed template job document schema.',
          ),
        ),
      ]),
      regex: v.intersect([
        RegexSchema,
        v.pipe(
          v.any(),
          v.description(
            'A regular expression of the patterns that need to be replaced in a managed template job document schema.',
          ),
        ),
      ]),
      example: v.intersect([
        ExampleSchema,
        v.pipe(
          v.any(),
          v.description(
            'An example illustrating a pattern that need to be replaced in a managed template job document schema.',
          ),
        ),
      ]),
      optional: v.intersect([
        OptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether a pattern that needs to be replaced in a managed template job document schema is optional or required.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>A map of key-value pairs containing the patterns that need to be replaced in a managed template job document schema. You can use the description of each key as a guidance to specify the inputs during runtime when creating a job.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
  ),
)

export type DocumentParameterSchema = v.InferOutput<typeof DocumentParameterSchema>

export const DocumentParametersSchema = v.array(DocumentParameterSchema)

export type DocumentParametersSchema = v.InferOutput<typeof DocumentParametersSchema>

export const DescribeManagedJobTemplateResponseSchema = v.partial(
  v.object({
    templateName: v.intersect([
      ManagedJobTemplateNameSchema,
      v.pipe(
        v.any(),
        v.description('The unique name of a managed template, such as <code>AWS-Reboot</code>.'),
      ),
    ]),
    templateArn: v.intersect([
      JobTemplateArnSchema,
      v.pipe(
        v.any(),
        v.description('The unique Amazon Resource Name (ARN) of the managed template.'),
      ),
    ]),
    description: v.intersect([
      JobDescriptionSchema,
      v.pipe(v.any(), v.description('The unique description of a managed template.')),
    ]),
    templateVersion: v.intersect([
      ManagedTemplateVersionSchema,
      v.pipe(v.any(), v.description('The version for a managed template.')),
    ]),
    environments: v.intersect([
      EnvironmentsSchema,
      v.pipe(
        v.any(),
        v.description('A list of environments that are supported with the managed job template.'),
      ),
    ]),
    documentParameters: v.intersect([
      DocumentParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A map of key-value pairs that you can use as guidance to specify the inputs for creating a job from a managed template.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
        ),
      ),
    ]),
    document: v.intersect([
      JobDocumentSchema,
      v.pipe(v.any(), v.description('The document schema for a managed job template.')),
    ]),
  }),
)

export type DescribeManagedJobTemplateResponseSchema = v.InferOutput<
  typeof DescribeManagedJobTemplateResponseSchema
>

export const InternalServerExceptionSchema = v.any()

export type InternalServerExceptionSchema = v.InferOutput<typeof InternalServerExceptionSchema>

export const MitigationActionTypeSchema = v.picklist([
  'UPDATE_DEVICE_CERTIFICATE',
  'UPDATE_CA_CERTIFICATE',
  'ADD_THINGS_TO_THING_GROUP',
  'REPLACE_DEFAULT_POLICY_VERSION',
  'ENABLE_IOT_LOGGING',
  'PUBLISH_FINDING_TO_SNS',
])

export type MitigationActionTypeSchema = v.InferOutput<typeof MitigationActionTypeSchema>

export const DescribeMitigationActionResponseSchema = v.partial(
  v.object({
    actionName: v.intersect([
      MitigationActionNameSchema,
      v.pipe(
        v.any(),
        v.description('The friendly name that uniquely identifies the mitigation action.'),
      ),
    ]),
    actionType: v.intersect([
      MitigationActionTypeSchema,
      v.pipe(v.any(), v.description('The type of mitigation action.')),
    ]),
    actionArn: v.intersect([
      MitigationActionArnSchema,
      v.pipe(v.any(), v.description('The ARN that identifies this migration action.')),
    ]),
    actionId: v.intersect([
      MitigationActionIdSchema,
      v.pipe(v.any(), v.description('A unique identifier for this action.')),
    ]),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(v.any(), v.description('The ARN of the IAM role used to apply this action.')),
    ]),
    actionParams: v.intersect([
      MitigationActionParamsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Parameters that control how the mitigation action is applied, specific to the type of mitigation action.',
        ),
      ),
    ]),
    creationDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time when the mitigation action was added to your Amazon Web Services accounts.',
        ),
      ),
    ]),
    lastModifiedDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time when the mitigation action was last changed.'),
      ),
    ]),
  }),
)

export type DescribeMitigationActionResponseSchema = v.InferOutput<
  typeof DescribeMitigationActionResponseSchema
>

export const TemplateDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[^\p{C}]*/u),
  v.minCodePoints(0),
  v.maxCodePoints(500),
)

export type TemplateDescriptionSchema = v.InferOutput<typeof TemplateDescriptionSchema>

export const ProvisioningHookSchema = v.pipe(
  v.object({
    payloadVersion: v.optional(
      v.intersect([
        PayloadVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
          ),
        ),
      ]),
    ),
    targetArn: v.intersect([
      TargetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
        ),
      ),
    ]),
  }),
  v.description('Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.'),
)

export type ProvisioningHookSchema = v.InferOutput<typeof ProvisioningHookSchema>

export const TemplateTypeSchema = v.picklist(['FLEET_PROVISIONING', 'JITP'])

export type TemplateTypeSchema = v.InferOutput<typeof TemplateTypeSchema>

export const DescribeProvisioningTemplateResponseSchema = v.partial(
  v.object({
    templateArn: v.intersect([
      TemplateArnSchema,
      v.pipe(v.any(), v.description('The ARN of the provisioning template.')),
    ]),
    templateName: v.intersect([
      TemplateNameSchema,
      v.pipe(v.any(), v.description('The name of the provisioning template.')),
    ]),
    description: v.intersect([
      TemplateDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the provisioning template.')),
    ]),
    creationDate: v.intersect([
      DateTypeSchema,
      v.pipe(v.any(), v.description('The date when the provisioning template was created.')),
    ]),
    lastModifiedDate: v.intersect([
      DateTypeSchema,
      v.pipe(v.any(), v.description('The date when the provisioning template was last modified.')),
    ]),
    defaultVersionId: v.intersect([
      TemplateVersionIdSchema,
      v.pipe(v.any(), v.description('The default fleet template version ID.')),
    ]),
    templateBody: v.intersect([
      TemplateBodySchema,
      v.pipe(v.any(), v.description('The JSON formatted contents of the provisioning template.')),
    ]),
    enabled: v.intersect([
      EnabledSchema,
      v.pipe(
        v.any(),
        v.description('True if the provisioning template is enabled, otherwise false.'),
      ),
    ]),
    provisioningRoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the role associated with the provisioning template. This IoT role grants permission to provision a device.',
        ),
      ),
    ]),
    preProvisioningHook: v.intersect([
      ProvisioningHookSchema,
      v.pipe(v.any(), v.description('Gets information about a pre-provisioned hook.')),
    ]),
    type: v.intersect([
      TemplateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
        ),
      ),
    ]),
  }),
)

export type DescribeProvisioningTemplateResponseSchema = v.InferOutput<
  typeof DescribeProvisioningTemplateResponseSchema
>

export const DescribeProvisioningTemplateVersionResponseSchema = v.partial(
  v.object({
    versionId: v.intersect([
      TemplateVersionIdSchema,
      v.pipe(v.any(), v.description('The provisioning template version ID.')),
    ]),
    creationDate: v.intersect([
      DateTypeSchema,
      v.pipe(
        v.any(),
        v.description('The date when the provisioning template version was created.'),
      ),
    ]),
    templateBody: v.intersect([
      TemplateBodySchema,
      v.pipe(
        v.any(),
        v.description('The JSON formatted contents of the provisioning template version.'),
      ),
    ]),
    isDefaultVersion: v.intersect([
      IsDefaultVersionSchema,
      v.pipe(
        v.any(),
        v.description('True if the provisioning template version is the default version.'),
      ),
    ]),
  }),
)

export type DescribeProvisioningTemplateVersionResponseSchema = v.InferOutput<
  typeof DescribeProvisioningTemplateVersionResponseSchema
>

export const CredentialDurationSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(900),
  v.maxValue(43200),
)

export type CredentialDurationSecondsSchema = v.InferOutput<typeof CredentialDurationSecondsSchema>

export const RoleAliasDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      roleAlias: v.intersect([RoleAliasSchema, v.pipe(v.any(), v.description('The role alias.'))]),
      roleAliasArn: v.intersect([
        RoleAliasArnSchema,
        v.pipe(v.any(), v.description('The ARN of the role alias.')),
      ]),
      roleArn: v.intersect([RoleArnSchema, v.pipe(v.any(), v.description('The role ARN.'))]),
      owner: v.intersect([
        AwsAccountIdSchema,
        v.pipe(v.any(), v.description('The role alias owner.')),
      ]),
      credentialDurationSeconds: v.intersect([
        CredentialDurationSecondsSchema,
        v.pipe(v.any(), v.description('The number of seconds for which the credential is valid.')),
      ]),
      creationDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The UNIX timestamp of when the role alias was created.')),
      ]),
      lastModifiedDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description('The UNIX timestamp of when the role alias was last modified.'),
        ),
      ]),
    }),
  ),
  v.description('Role alias description.'),
)

export type RoleAliasDescriptionSchema = v.InferOutput<typeof RoleAliasDescriptionSchema>

export const DescribeRoleAliasResponseSchema = v.partial(
  v.object({
    roleAliasDescription: v.intersect([
      RoleAliasDescriptionSchema,
      v.pipe(v.any(), v.description('The role alias description.')),
    ]),
  }),
)

export type DescribeRoleAliasResponseSchema = v.InferOutput<typeof DescribeRoleAliasResponseSchema>

export const AuditFrequencySchema = v.picklist(['DAILY', 'WEEKLY', 'BIWEEKLY', 'MONTHLY'])

export type AuditFrequencySchema = v.InferOutput<typeof AuditFrequencySchema>

export const DayOfMonthSchema = v.pipe(v.string(), v.regex(/^([1-9]|[12][0-9]|3[01])$|^LAST$/))

export type DayOfMonthSchema = v.InferOutput<typeof DayOfMonthSchema>

export const DayOfWeekSchema = v.picklist(['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'])

export type DayOfWeekSchema = v.InferOutput<typeof DayOfWeekSchema>

export const TargetAuditCheckNamesSchema = v.array(AuditCheckNameSchema)

export type TargetAuditCheckNamesSchema = v.InferOutput<typeof TargetAuditCheckNamesSchema>

export const DescribeScheduledAuditResponseSchema = v.partial(
  v.object({
    frequency: v.intersect([
      AuditFrequencySchema,
      v.pipe(
        v.any(),
        v.description(
          'How often the scheduled audit takes place, either one of <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code>, or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
        ),
      ),
    ]),
    dayOfMonth: v.intersect([
      DayOfMonthSchema,
      v.pipe(
        v.any(),
        v.description(
          'The day of the month on which the scheduled audit takes place. This is will be <code>1</code> through <code>31</code> or <code>LAST</code>. If days <code>29</code>-<code>31</code> are specified, and the month does not have that many days, the audit takes place on the <code>LAST</code> day of the month.',
        ),
      ),
    ]),
    dayOfWeek: v.intersect([
      DayOfWeekSchema,
      v.pipe(
        v.any(),
        v.description(
          'The day of the week on which the scheduled audit takes place, either one of <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>.',
        ),
      ),
    ]),
    targetCheckNames: v.intersect([
      TargetAuditCheckNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
        ),
      ),
    ]),
    scheduledAuditName: v.intersect([
      ScheduledAuditNameSchema,
      v.pipe(v.any(), v.description('The name of the scheduled audit.')),
    ]),
    scheduledAuditArn: v.intersect([
      ScheduledAuditArnSchema,
      v.pipe(v.any(), v.description('The ARN of the scheduled audit.')),
    ]),
  }),
)

export type DescribeScheduledAuditResponseSchema = v.InferOutput<
  typeof DescribeScheduledAuditResponseSchema
>

export const SecurityProfileDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\p{Graph}\x20]*/u),
  v.maxCodePoints(1000),
)

export type SecurityProfileDescriptionSchema = v.InferOutput<
  typeof SecurityProfileDescriptionSchema
>

export const BehaviorsSchema = v.pipe(v.array(BehaviorSchema), v.maxLength(100))

export type BehaviorsSchema = v.InferOutput<typeof BehaviorsSchema>

export const AlertTargetsSchema = v.record(v.string(), AlertTargetSchema)

export type AlertTargetsSchema = v.InferOutput<typeof AlertTargetsSchema>

export const AdditionalMetricsToRetainListSchema = v.array(BehaviorMetricSchema)

export type AdditionalMetricsToRetainListSchema = v.InferOutput<
  typeof AdditionalMetricsToRetainListSchema
>

export const AdditionalMetricsToRetainV2ListSchema = v.array(MetricToRetainSchema)

export type AdditionalMetricsToRetainV2ListSchema = v.InferOutput<
  typeof AdditionalMetricsToRetainV2ListSchema
>

export const DescribeSecurityProfileResponseSchema = v.partial(
  v.object({
    securityProfileName: v.intersect([
      SecurityProfileNameSchema,
      v.pipe(v.any(), v.description('The name of the security profile.')),
    ]),
    securityProfileArn: v.intersect([
      SecurityProfileArnSchema,
      v.pipe(v.any(), v.description('The ARN of the security profile.')),
    ]),
    securityProfileDescription: v.intersect([
      SecurityProfileDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'A description of the security profile (associated with the security profile when it was created or updated).',
        ),
      ),
    ]),
    behaviors: v.intersect([
      BehaviorsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
        ),
      ),
    ]),
    alertTargets: v.intersect([
      AlertTargetsSchema,
      v.pipe(
        v.any(),
        v.description('Where the alerts are sent. (Alerts are always sent to the console.)'),
      ),
    ]),
    additionalMetricsToRetain: v.intersect([
      AdditionalMetricsToRetainListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p> <i>Please use <a>DescribeSecurityProfileResponse$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here.</p>Use additionalMetricsToRetainV2.",
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    additionalMetricsToRetainV2: v.intersect([
      AdditionalMetricsToRetainV2ListSchema,
      v.pipe(
        v.any(),
        v.description(
          "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's behaviors, but it is also retained for any metric specified here.",
        ),
      ),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the security profile. A new version is generated whenever the security profile is updated.',
        ),
      ),
    ]),
    creationDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time the security profile was created.')),
    ]),
    lastModifiedDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time the security profile was last modified.')),
    ]),
  }),
)

export type DescribeSecurityProfileResponseSchema = v.InferOutput<
  typeof DescribeSecurityProfileResponseSchema
>

export const StreamFilesSchema = v.pipe(v.array(StreamFileSchema), v.minLength(1), v.maxLength(50))

export type StreamFilesSchema = v.InferOutput<typeof StreamFilesSchema>

export const StreamInfoSchema = v.pipe(
  v.partial(
    v.object({
      streamId: v.intersect([StreamIdSchema, v.pipe(v.any(), v.description('The stream ID.'))]),
      streamArn: v.intersect([StreamArnSchema, v.pipe(v.any(), v.description('The stream ARN.'))]),
      streamVersion: v.intersect([
        StreamVersionSchema,
        v.pipe(v.any(), v.description('The stream version.')),
      ]),
      description: v.intersect([
        StreamDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the stream.')),
      ]),
      files: v.intersect([
        StreamFilesSchema,
        v.pipe(v.any(), v.description('The files to stream.')),
      ]),
      createdAt: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date when the stream was created.')),
      ]),
      lastUpdatedAt: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date when the stream was last updated.')),
      ]),
      roleArn: v.intersect([
        RoleArnSchema,
        v.pipe(v.any(), v.description('An IAM role IoT assumes to access your S3 files.')),
      ]),
    }),
  ),
  v.description('Information about a stream.'),
)

export type StreamInfoSchema = v.InferOutput<typeof StreamInfoSchema>

export const DescribeStreamResponseSchema = v.partial(
  v.object({
    streamInfo: v.intersect([
      StreamInfoSchema,
      v.pipe(v.any(), v.description('Information about the stream.')),
    ]),
  }),
)

export type DescribeStreamResponseSchema = v.InferOutput<typeof DescribeStreamResponseSchema>

export const DescribeThingResponseSchema = v.pipe(
  v.partial(
    v.object({
      defaultClientId: v.intersect([
        ClientIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The default MQTT client ID. For a typical device, the thing name is also used as the default MQTT client ID. Although we don’t require a mapping between a thing's registry name and its use of MQTT client IDs, certificates, or shadow state, we recommend that you choose a thing name and use it as the MQTT client ID for the registry and the Device Shadow service.</p> <p>This lets you better organize your IoT fleet without removing the flexibility of the underlying device certificate model or shadows.</p>",
          ),
        ),
      ]),
      thingName: v.intersect([
        ThingNameSchema,
        v.pipe(v.any(), v.description('The name of the thing.')),
      ]),
      thingId: v.intersect([
        ThingIdSchema,
        v.pipe(v.any(), v.description('The ID of the thing to describe.')),
      ]),
      thingArn: v.intersect([
        ThingArnSchema,
        v.pipe(v.any(), v.description('The ARN of the thing to describe.')),
      ]),
      thingTypeName: v.intersect([
        ThingTypeNameSchema,
        v.pipe(v.any(), v.description('The thing type name.')),
      ]),
      attributes: v.intersect([
        AttributesSchema,
        v.pipe(v.any(), v.description('The thing attributes.')),
      ]),
      version: v.intersect([
        VersionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current version of the thing record in the registry.</p> <note> <p>To avoid unintentional changes to the information in the registry, you can pass the version information in the <code>expectedVersion</code> parameter of the <code>UpdateThing</code> and <code>DeleteThing</code> calls.</p> </note>',
          ),
        ),
      ]),
      billingGroupName: v.intersect([
        BillingGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the billing group the thing belongs to.')),
      ]),
    }),
  ),
  v.description('The output from the DescribeThing operation.'),
)

export type DescribeThingResponseSchema = v.InferOutput<typeof DescribeThingResponseSchema>

export const ThingGroupPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      thingGroupDescription: v.intersect([
        ThingGroupDescriptionSchema,
        v.pipe(v.any(), v.description('The thing group description.')),
      ]),
      attributePayload: v.intersect([
        AttributePayloadSchema,
        v.pipe(v.any(), v.description('The thing group attributes in JSON format.')),
      ]),
    }),
  ),
  v.description('Thing group properties.'),
)

export type ThingGroupPropertiesSchema = v.InferOutput<typeof ThingGroupPropertiesSchema>

export const GroupNameAndArnSchema = v.pipe(
  v.partial(
    v.object({
      groupName: v.intersect([
        ThingGroupNameSchema,
        v.pipe(v.any(), v.description('The group name.')),
      ]),
      groupArn: v.intersect([
        ThingGroupArnSchema,
        v.pipe(v.any(), v.description('The group ARN.')),
      ]),
    }),
  ),
  v.description('The name and ARN of a group.'),
)

export type GroupNameAndArnSchema = v.InferOutput<typeof GroupNameAndArnSchema>

export const ThingGroupNameAndArnListSchema = v.array(GroupNameAndArnSchema)

export type ThingGroupNameAndArnListSchema = v.InferOutput<typeof ThingGroupNameAndArnListSchema>

export const ThingGroupMetadataSchema = v.pipe(
  v.partial(
    v.object({
      parentGroupName: v.intersect([
        ThingGroupNameSchema,
        v.pipe(v.any(), v.description('The parent thing group name.')),
      ]),
      rootToParentThingGroups: v.intersect([
        ThingGroupNameAndArnListSchema,
        v.pipe(v.any(), v.description('The root parent thing group.')),
      ]),
      creationDate: v.intersect([
        CreationDateSchema,
        v.pipe(v.any(), v.description('The UNIX timestamp of when the thing group was created.')),
      ]),
    }),
  ),
  v.description('Thing group metadata.'),
)

export type ThingGroupMetadataSchema = v.InferOutput<typeof ThingGroupMetadataSchema>

export const DynamicGroupStatusSchema = v.picklist(['ACTIVE', 'BUILDING', 'REBUILDING'])

export type DynamicGroupStatusSchema = v.InferOutput<typeof DynamicGroupStatusSchema>

export const DescribeThingGroupResponseSchema = v.partial(
  v.object({
    thingGroupName: v.intersect([
      ThingGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the thing group.')),
    ]),
    thingGroupId: v.intersect([
      ThingGroupIdSchema,
      v.pipe(v.any(), v.description('The thing group ID.')),
    ]),
    thingGroupArn: v.intersect([
      ThingGroupArnSchema,
      v.pipe(v.any(), v.description('The thing group ARN.')),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the thing group.')),
    ]),
    thingGroupProperties: v.intersect([
      ThingGroupPropertiesSchema,
      v.pipe(v.any(), v.description('The thing group properties.')),
    ]),
    thingGroupMetadata: v.intersect([
      ThingGroupMetadataSchema,
      v.pipe(v.any(), v.description('Thing group metadata.')),
    ]),
    indexName: v.intersect([
      IndexNameSchema,
      v.pipe(v.any(), v.description('The dynamic thing group index name.')),
    ]),
    queryString: v.intersect([
      QueryStringSchema,
      v.pipe(v.any(), v.description('The dynamic thing group search query string.')),
    ]),
    queryVersion: v.intersect([
      QueryVersionSchema,
      v.pipe(v.any(), v.description('The dynamic thing group query version.')),
    ]),
    status: v.intersect([
      DynamicGroupStatusSchema,
      v.pipe(v.any(), v.description('The dynamic thing group status.')),
    ]),
  }),
)

export type DescribeThingGroupResponseSchema = v.InferOutput<
  typeof DescribeThingGroupResponseSchema
>

export const TaskIdSchema = v.pipe(v.string(), v.maxCodePoints(40))

export type TaskIdSchema = v.InferOutput<typeof TaskIdSchema>

export const RegistryS3BucketNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9._-]+/),
  v.minCodePoints(3),
  v.maxCodePoints(256),
)

export type RegistryS3BucketNameSchema = v.InferOutput<typeof RegistryS3BucketNameSchema>

export const RegistryS3KeyNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9!_.*'()-\/]+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type RegistryS3KeyNameSchema = v.InferOutput<typeof RegistryS3KeyNameSchema>

export const StatusSchema = v.picklist([
  'InProgress',
  'Completed',
  'Failed',
  'Cancelled',
  'Cancelling',
])

export type StatusSchema = v.InferOutput<typeof StatusSchema>

export const CountSchema = v.pipe(v.number(), v.integer())

export type CountSchema = v.InferOutput<typeof CountSchema>

export const PercentageSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))

export type PercentageSchema = v.InferOutput<typeof PercentageSchema>

export const DescribeThingRegistrationTaskResponseSchema = v.partial(
  v.object({
    taskId: v.intersect([TaskIdSchema, v.pipe(v.any(), v.description('The task ID.'))]),
    creationDate: v.intersect([
      CreationDateSchema,
      v.pipe(v.any(), v.description('The task creation date.')),
    ]),
    lastModifiedDate: v.intersect([
      LastModifiedDateSchema,
      v.pipe(v.any(), v.description('The date when the task was last modified.')),
    ]),
    templateBody: v.intersect([
      TemplateBodySchema,
      v.pipe(v.any(), v.description("The task's template.")),
    ]),
    inputFileBucket: v.intersect([
      RegistryS3BucketNameSchema,
      v.pipe(v.any(), v.description('The S3 bucket that contains the input file.')),
    ]),
    inputFileKey: v.intersect([
      RegistryS3KeyNameSchema,
      v.pipe(v.any(), v.description('The input file key.')),
    ]),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(v.any(), v.description('The role ARN that grants access to the input file bucket.')),
    ]),
    status: v.intersect([
      StatusSchema,
      v.pipe(v.any(), v.description('The status of the bulk thing provisioning task.')),
    ]),
    message: v.intersect([ErrorMessageSchema, v.pipe(v.any(), v.description('The message.'))]),
    successCount: v.intersect([
      CountSchema,
      v.pipe(v.any(), v.description('The number of things successfully provisioned.')),
    ]),
    failureCount: v.intersect([
      CountSchema,
      v.pipe(v.any(), v.description('The number of things that failed to be provisioned.')),
    ]),
    percentageProgress: v.intersect([
      PercentageSchema,
      v.pipe(
        v.any(),
        v.description('The progress of the bulk provisioning task expressed as a percentage.'),
      ),
    ]),
  }),
)

export type DescribeThingRegistrationTaskResponseSchema = v.InferOutput<
  typeof DescribeThingRegistrationTaskResponseSchema
>

export const ThingTypePropertiesSchema = v.pipe(
  v.partial(
    v.object({
      thingTypeDescription: v.intersect([
        ThingTypeDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the thing type.')),
      ]),
      searchableAttributes: v.intersect([
        SearchableAttributesSchema,
        v.pipe(v.any(), v.description('A list of searchable thing attribute names.')),
      ]),
    }),
  ),
  v.description(
    'The ThingTypeProperties contains information about the thing type including: a thing type description, and a list of searchable thing attribute names.',
  ),
)

export type ThingTypePropertiesSchema = v.InferOutput<typeof ThingTypePropertiesSchema>

export const BooleanSchema = v.boolean()

export type BooleanSchema = v.InferOutput<typeof BooleanSchema>

export const DeprecationDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DeprecationDateSchema = v.InferOutput<typeof DeprecationDateSchema>

export const ThingTypeMetadataSchema = v.pipe(
  v.partial(
    v.object({
      deprecated: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether the thing type is deprecated. If <b>true</b>, no new things could be associated with this type.',
          ),
        ),
      ]),
      deprecationDate: v.intersect([
        DeprecationDateSchema,
        v.pipe(v.any(), v.description('The date and time when the thing type was deprecated.')),
      ]),
      creationDate: v.intersect([
        CreationDateSchema,
        v.pipe(v.any(), v.description('The date and time when the thing type was created.')),
      ]),
    }),
  ),
  v.description(
    'The ThingTypeMetadata contains additional information about the thing type including: creation date and time, a value indicating whether the thing type is deprecated, and a date and time when time was deprecated.',
  ),
)

export type ThingTypeMetadataSchema = v.InferOutput<typeof ThingTypeMetadataSchema>

export const DescribeThingTypeResponseSchema = v.pipe(
  v.partial(
    v.object({
      thingTypeName: v.intersect([
        ThingTypeNameSchema,
        v.pipe(v.any(), v.description('The name of the thing type.')),
      ]),
      thingTypeId: v.intersect([
        ThingTypeIdSchema,
        v.pipe(v.any(), v.description('The thing type ID.')),
      ]),
      thingTypeArn: v.intersect([
        ThingTypeArnSchema,
        v.pipe(v.any(), v.description('The thing type ARN.')),
      ]),
      thingTypeProperties: v.intersect([
        ThingTypePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ThingTypeProperties contains information about the thing type including description, and a list of searchable thing attribute names.',
          ),
        ),
      ]),
      thingTypeMetadata: v.intersect([
        ThingTypeMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ThingTypeMetadata contains additional information about the thing type including: creation date and time, a value indicating whether the thing type is deprecated, and a date and time when it was deprecated.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output for the DescribeThingType operation.'),
)

export type DescribeThingTypeResponseSchema = v.InferOutput<typeof DescribeThingTypeResponseSchema>

export const DetachSecurityProfileResponseSchema = v.partial(v.object({}))

export type DetachSecurityProfileResponseSchema = v.InferOutput<
  typeof DetachSecurityProfileResponseSchema
>

export const DetachThingPrincipalResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The output from the DetachThingPrincipal operation.'),
)

export type DetachThingPrincipalResponseSchema = v.InferOutput<
  typeof DetachThingPrincipalResponseSchema
>

export const ModelStatusSchema = v.picklist(['PENDING_BUILD', 'ACTIVE', 'EXPIRED'])

export type ModelStatusSchema = v.InferOutput<typeof ModelStatusSchema>

export const DataCollectionPercentageSchema = v.pipe(v.number(), v.minValue(0), v.maxValue(100))

export type DataCollectionPercentageSchema = v.InferOutput<typeof DataCollectionPercentageSchema>

export const BehaviorModelTrainingSummarySchema = v.pipe(
  v.partial(
    v.object({
      securityProfileName: v.intersect([
        SecurityProfileNameSchema,
        v.pipe(v.any(), v.description(' The name of the security profile. ')),
      ]),
      behaviorName: v.intersect([
        BehaviorNameSchema,
        v.pipe(v.any(), v.description(' The name of the behavior. ')),
      ]),
      trainingDataCollectionStartDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description(' The date a training model started collecting data. ')),
      ]),
      modelStatus: v.intersect([
        ModelStatusSchema,
        v.pipe(v.any(), v.description(' The status of the behavior model. ')),
      ]),
      datapointsCollectionPercentage: v.intersect([
        DataCollectionPercentageSchema,
        v.pipe(v.any(), v.description(' The percentage of datapoints collected. ')),
      ]),
      lastModelRefreshDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description(' The date the model was last refreshed. ')),
      ]),
    }),
  ),
  v.description(' The summary of an ML Detect behavior model. '),
)

export type BehaviorModelTrainingSummarySchema = v.InferOutput<
  typeof BehaviorModelTrainingSummarySchema
>

export const BehaviorModelTrainingSummariesSchema = v.array(BehaviorModelTrainingSummarySchema)

export type BehaviorModelTrainingSummariesSchema = v.InferOutput<
  typeof BehaviorModelTrainingSummariesSchema
>

export const NextTokenSchema = v.string()

export type NextTokenSchema = v.InferOutput<typeof NextTokenSchema>

export const GetBehaviorModelTrainingSummariesResponseSchema = v.partial(
  v.object({
    summaries: v.intersect([
      BehaviorModelTrainingSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A list of all ML Detect behaviors and their model status for a given Security Profile. ',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results. ',
        ),
      ),
    ]),
  }),
)

export type GetBehaviorModelTrainingSummariesResponseSchema = v.InferOutput<
  typeof GetBehaviorModelTrainingSummariesResponseSchema
>

export const BucketKeyValueSchema = v.string()

export type BucketKeyValueSchema = v.InferOutput<typeof BucketKeyValueSchema>

export const BucketSchema = v.pipe(
  v.partial(
    v.object({
      keyValue: v.intersect([
        BucketKeyValueSchema,
        v.pipe(v.any(), v.description('The value counted for the particular bucket.')),
      ]),
      count: v.intersect([
        CountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of documents that have the value counted for the particular bucket.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A count of documents that meets a specific aggregation criteria.'),
)

export type BucketSchema = v.InferOutput<typeof BucketSchema>

export const BucketsSchema = v.array(BucketSchema)

export type BucketsSchema = v.InferOutput<typeof BucketsSchema>

export const GetBucketsAggregationResponseSchema = v.partial(
  v.object({
    totalCount: v.intersect([
      CountSchema,
      v.pipe(
        v.any(),
        v.description('The total number of things that fit the query string criteria.'),
      ),
    ]),
    buckets: v.intersect([
      BucketsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The main part of the response with a list of buckets. Each bucket contains a <code>keyValue</code> and a <code>count</code>.</p> <p> <code>keyValue</code>: The aggregation field value counted for the particular bucket.</p> <p> <code>count</code>: The number of documents that have that value.</p>',
        ),
      ),
    ]),
  }),
)

export type GetBucketsAggregationResponseSchema = v.InferOutput<
  typeof GetBucketsAggregationResponseSchema
>

export const MaxBucketsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000))

export type MaxBucketsSchema = v.InferOutput<typeof MaxBucketsSchema>

export const TermsAggregationSchema = v.pipe(
  v.partial(
    v.object({
      maxBuckets: v.intersect([
        MaxBucketsSchema,
        v.pipe(
          v.any(),
          v.description('The number of buckets to return in the response. Default to 10.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list of the number of occurrences of an aggregation field value.',
  ),
)

export type TermsAggregationSchema = v.InferOutput<typeof TermsAggregationSchema>

export const GetCardinalityResponseSchema = v.partial(
  v.object({
    cardinality: v.intersect([
      CountSchema,
      v.pipe(
        v.any(),
        v.description('The approximate count of unique values that match the query.'),
      ),
    ]),
  }),
)

export type GetCardinalityResponseSchema = v.InferOutput<typeof GetCardinalityResponseSchema>

export const EffectivePolicySchema = v.pipe(
  v.partial(
    v.object({
      policyName: v.intersect([
        PolicyNameSchema,
        v.pipe(v.any(), v.description('The policy name.')),
      ]),
      policyArn: v.intersect([PolicyArnSchema, v.pipe(v.any(), v.description('The policy ARN.'))]),
      policyDocument: v.intersect([
        PolicyDocumentSchema,
        v.pipe(v.any(), v.description('The IAM policy document.')),
      ]),
    }),
  ),
  v.description('The policy that has the effect on the authorization results.'),
)

export type EffectivePolicySchema = v.InferOutput<typeof EffectivePolicySchema>

export const EffectivePoliciesSchema = v.array(EffectivePolicySchema)

export type EffectivePoliciesSchema = v.InferOutput<typeof EffectivePoliciesSchema>

export const GetEffectivePoliciesResponseSchema = v.partial(
  v.object({
    effectivePolicies: v.intersect([
      EffectivePoliciesSchema,
      v.pipe(v.any(), v.description('The effective policies.')),
    ]),
  }),
)

export type GetEffectivePoliciesResponseSchema = v.InferOutput<
  typeof GetEffectivePoliciesResponseSchema
>

export const ThingIndexingModeSchema = v.picklist(['OFF', 'REGISTRY', 'REGISTRY_AND_SHADOW'])

export type ThingIndexingModeSchema = v.InferOutput<typeof ThingIndexingModeSchema>

export const ThingConnectivityIndexingModeSchema = v.picklist(['OFF', 'STATUS'])

export type ThingConnectivityIndexingModeSchema = v.InferOutput<
  typeof ThingConnectivityIndexingModeSchema
>

export const DeviceDefenderIndexingModeSchema = v.picklist(['OFF', 'VIOLATIONS'])

export type DeviceDefenderIndexingModeSchema = v.InferOutput<
  typeof DeviceDefenderIndexingModeSchema
>

export const NamedShadowIndexingModeSchema = v.picklist(['OFF', 'ON'])

export type NamedShadowIndexingModeSchema = v.InferOutput<typeof NamedShadowIndexingModeSchema>

export const FieldNameSchema = v.string()

export type FieldNameSchema = v.InferOutput<typeof FieldNameSchema>

export const FieldTypeSchema = v.picklist(['Number', 'String', 'Boolean'])

export type FieldTypeSchema = v.InferOutput<typeof FieldTypeSchema>

export const FieldSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        FieldNameSchema,
        v.pipe(v.any(), v.description('The name of the field.')),
      ]),
      type: v.intersect([
        FieldTypeSchema,
        v.pipe(v.any(), v.description('The data type of the field.')),
      ]),
    }),
  ),
  v.description('Describes the name and data type at a field.'),
)

export type FieldSchema = v.InferOutput<typeof FieldSchema>

export const FieldsSchema = v.array(FieldSchema)

export type FieldsSchema = v.InferOutput<typeof FieldsSchema>

export const ShadowNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ShadowNameSchema = v.InferOutput<typeof ShadowNameSchema>

export const NamedShadowNamesFilterSchema = v.array(ShadowNameSchema)

export type NamedShadowNamesFilterSchema = v.InferOutput<typeof NamedShadowNamesFilterSchema>

export const IndexingFilterSchema = v.pipe(
  v.partial(
    v.object({
      namedShadowNames: v.intersect([
        NamedShadowNamesFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'The shadow names that you select to index. The default maximum number of shadow names for indexing is 10. To increase the limit, see <a href="https://docs.aws.amazon.com/general/latest/gr/iot_device_management.html#fleet-indexing-limits">Amazon Web Services IoT Device Management Quotas</a> in the <i>Amazon Web Services General Reference</i>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides additional filters for specific data sources. Named shadow is the only data source that currently supports and requires a filter. To add named shadows to your fleet indexing configuration, set <code>namedShadowIndexingMode</code> to be <code>ON</code> and specify your shadow names in <code>filter</code>.',
  ),
)

export type IndexingFilterSchema = v.InferOutput<typeof IndexingFilterSchema>

export const ThingIndexingConfigurationSchema = v.pipe(
  v.object({
    thingIndexingMode: v.intersect([
      ThingIndexingModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Thing indexing mode. Valid values are:</p> <ul> <li> <p>REGISTRY – Your thing index contains registry data only.</p> </li> <li> <p>REGISTRY_AND_SHADOW - Your thing index contains registry and shadow data.</p> </li> <li> <p>OFF - Thing indexing is disabled.</p> </li> </ul>',
        ),
      ),
    ]),
    thingConnectivityIndexingMode: v.optional(
      v.intersect([
        ThingConnectivityIndexingModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Thing connectivity indexing mode. Valid values are: </p> <ul> <li> <p>STATUS – Your thing index contains connectivity status. To enable thing connectivity indexing, <i>thingIndexMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Thing connectivity status indexing is disabled.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    deviceDefenderIndexingMode: v.optional(
      v.intersect([
        DeviceDefenderIndexingModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Device Defender indexing mode. Valid values are:</p> <ul> <li> <p>VIOLATIONS – Your thing index contains Device Defender violations. To enable Device Defender indexing, <i>deviceDefenderIndexingMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Device Defender indexing is disabled.</p> </li> </ul> <p>For more information about Device Defender violations, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/device-defender-detect.html">Device Defender Detect.</a> </p>',
          ),
        ),
      ]),
    ),
    namedShadowIndexingMode: v.optional(
      v.intersect([
        NamedShadowIndexingModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Named shadow indexing mode. Valid values are:</p> <ul> <li> <p>ON – Your thing index contains named shadow. To enable thing named shadow indexing, <i>namedShadowIndexingMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Named shadow indexing is disabled.</p> </li> </ul> <p>For more information about Shadows, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html">IoT Device Shadow service.</a> </p>',
          ),
        ),
      ]),
    ),
    managedFields: v.optional(
      v.intersect([
        FieldsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains fields that are indexed and whose types are already known by the Fleet Indexing service.',
          ),
        ),
      ]),
    ),
    customFields: v.optional(
      v.intersect([
        FieldsSchema,
        v.pipe(v.any(), v.description('Contains custom field names and their data type.')),
      ]),
    ),
    filter: v.optional(
      v.intersect([
        IndexingFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides additional filters for specific data sources. Named shadow is the only data source that currently supports and requires a filter. To add named shadows to your fleet indexing configuration, set <code>namedShadowIndexingMode</code> to be <code>ON</code> and specify your shadow names in <code>filter</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The thing indexing configuration. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-index.html">Managing Thing Indexing</a>.',
  ),
)

export type ThingIndexingConfigurationSchema = v.InferOutput<
  typeof ThingIndexingConfigurationSchema
>

export const ThingGroupIndexingModeSchema = v.picklist(['OFF', 'ON'])

export type ThingGroupIndexingModeSchema = v.InferOutput<typeof ThingGroupIndexingModeSchema>

export const ThingGroupIndexingConfigurationSchema = v.pipe(
  v.object({
    thingGroupIndexingMode: v.intersect([
      ThingGroupIndexingModeSchema,
      v.pipe(v.any(), v.description('Thing group indexing mode.')),
    ]),
    managedFields: v.optional(
      v.intersect([
        FieldsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains fields that are indexed and whose types are already known by the Fleet Indexing service. This is an optional field. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-fleet-index.html#managed-field">Managed fields</a> in the <i>Amazon Web Services IoT Core Developer Guide</i>.',
          ),
        ),
      ]),
    ),
    customFields: v.optional(
      v.intersect([
        FieldsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of thing group fields to index. This list cannot contain any managed fields. Use the GetIndexingConfiguration API to get a list of managed fields.</p> <p>Contains custom field names and their data type.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Thing group indexing configuration.'),
)

export type ThingGroupIndexingConfigurationSchema = v.InferOutput<
  typeof ThingGroupIndexingConfigurationSchema
>

export const GetIndexingConfigurationResponseSchema = v.partial(
  v.object({
    thingIndexingConfiguration: v.intersect([
      ThingIndexingConfigurationSchema,
      v.pipe(v.any(), v.description('Thing indexing configuration.')),
    ]),
    thingGroupIndexingConfiguration: v.intersect([
      ThingGroupIndexingConfigurationSchema,
      v.pipe(v.any(), v.description('The index configuration.')),
    ]),
  }),
)

export type GetIndexingConfigurationResponseSchema = v.InferOutput<
  typeof GetIndexingConfigurationResponseSchema
>

export const GetJobDocumentResponseSchema = v.partial(
  v.object({
    document: v.intersect([
      JobDocumentSchema,
      v.pipe(v.any(), v.description('The job document content.')),
    ]),
  }),
)

export type GetJobDocumentResponseSchema = v.InferOutput<typeof GetJobDocumentResponseSchema>

export const GetLoggingOptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      roleArn: v.intersect([
        AwsArnSchema,
        v.pipe(v.any(), v.description('The ARN of the IAM role that grants access.')),
      ]),
      logLevel: v.intersect([LogLevelSchema, v.pipe(v.any(), v.description('The logging level.'))]),
    }),
  ),
  v.description('The output from the GetLoggingOptions operation.'),
)

export type GetLoggingOptionsResponseSchema = v.InferOutput<typeof GetLoggingOptionsResponseSchema>

export const OTAUpdateDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[^\p{C}]+/u),
  v.maxCodePoints(2028),
)

export type OTAUpdateDescriptionSchema = v.InferOutput<typeof OTAUpdateDescriptionSchema>

export const TargetsSchema = v.pipe(v.array(TargetSchema), v.minLength(1))

export type TargetsSchema = v.InferOutput<typeof TargetsSchema>

export const ProtocolsSchema = v.pipe(v.array(ProtocolSchema), v.minLength(1), v.maxLength(2))

export type ProtocolsSchema = v.InferOutput<typeof ProtocolsSchema>

export const AwsJobExecutionsRolloutConfigSchema = v.pipe(
  v.partial(
    v.object({
      maximumPerMinute: v.intersect([
        MaximumPerMinuteSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of OTA update job executions started per minute.'),
        ),
      ]),
      exponentialRate: v.intersect([
        AwsJobExponentialRolloutRateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The rate of increase for a job rollout. This parameter allows you to define an exponential rate increase for a job rollout.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Configuration for the rollout of OTA updates.'),
)

export type AwsJobExecutionsRolloutConfigSchema = v.InferOutput<
  typeof AwsJobExecutionsRolloutConfigSchema
>

export const AwsJobPresignedUrlConfigSchema = v.pipe(
  v.partial(
    v.object({
      expiresInSec: v.intersect([
        ExpiresInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 1800 seconds. Pre-signed URLs are generated when a request for the job document is received.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Configuration information for pre-signed URLs. Valid when <code>protocols</code> contains HTTP.',
  ),
)

export type AwsJobPresignedUrlConfigSchema = v.InferOutput<typeof AwsJobPresignedUrlConfigSchema>

export const OTAUpdateFilesSchema = v.pipe(v.array(OTAUpdateFileSchema), v.minLength(1))

export type OTAUpdateFilesSchema = v.InferOutput<typeof OTAUpdateFilesSchema>

export const CodeSchema = v.string()

export type CodeSchema = v.InferOutput<typeof CodeSchema>

export const OTAUpdateErrorMessageSchema = v.string()

export type OTAUpdateErrorMessageSchema = v.InferOutput<typeof OTAUpdateErrorMessageSchema>

export const ErrorInfoSchema = v.pipe(
  v.partial(
    v.object({
      code: v.intersect([CodeSchema, v.pipe(v.any(), v.description('The error code.'))]),
      message: v.intersect([
        OTAUpdateErrorMessageSchema,
        v.pipe(v.any(), v.description('The error message.')),
      ]),
    }),
  ),
  v.description('Error information.'),
)

export type ErrorInfoSchema = v.InferOutput<typeof ErrorInfoSchema>

export const AdditionalParameterMapSchema = v.record(v.string(), ValueSchema)

export type AdditionalParameterMapSchema = v.InferOutput<typeof AdditionalParameterMapSchema>

export const OTAUpdateInfoSchema = v.pipe(
  v.partial(
    v.object({
      otaUpdateId: v.intersect([
        OTAUpdateIdSchema,
        v.pipe(v.any(), v.description('The OTA update ID.')),
      ]),
      otaUpdateArn: v.intersect([
        OTAUpdateArnSchema,
        v.pipe(v.any(), v.description('The OTA update ARN.')),
      ]),
      creationDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date when the OTA update was created.')),
      ]),
      lastModifiedDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date when the OTA update was last updated.')),
      ]),
      description: v.intersect([
        OTAUpdateDescriptionSchema,
        v.pipe(v.any(), v.description('A description of the OTA update.')),
      ]),
      targets: v.intersect([
        TargetsSchema,
        v.pipe(v.any(), v.description('The targets of the OTA update.')),
      ]),
      protocols: v.intersect([
        ProtocolsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The protocol used to transfer the OTA update image. Valid values are [HTTP], [MQTT], [HTTP, MQTT]. When both HTTP and MQTT are specified, the target device can choose the protocol.',
          ),
        ),
      ]),
      awsJobExecutionsRolloutConfig: v.intersect([
        AwsJobExecutionsRolloutConfigSchema,
        v.pipe(v.any(), v.description('Configuration for the rollout of OTA updates.')),
      ]),
      awsJobPresignedUrlConfig: v.intersect([
        AwsJobPresignedUrlConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration information for pre-signed URLs. Valid when <code>protocols</code> contains HTTP.',
          ),
        ),
      ]),
      targetSelection: v.intersect([
        TargetSelectionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the OTA update will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the OTA update (SNAPSHOT). If continuous, the OTA update may also be run on a thing when a change is detected in a target. For example, an OTA update will run on a thing when the thing is added to a target group, even after the OTA update was completed by all things originally in the group. ',
          ),
        ),
      ]),
      otaUpdateFiles: v.intersect([
        OTAUpdateFilesSchema,
        v.pipe(v.any(), v.description('A list of files associated with the OTA update.')),
      ]),
      otaUpdateStatus: v.intersect([
        OTAUpdateStatusSchema,
        v.pipe(v.any(), v.description('The status of the OTA update.')),
      ]),
      awsIotJobId: v.intersect([
        AwsIotJobIdSchema,
        v.pipe(v.any(), v.description('The IoT job ID associated with the OTA update.')),
      ]),
      awsIotJobArn: v.intersect([
        AwsIotJobArnSchema,
        v.pipe(v.any(), v.description('The IoT job ARN associated with the OTA update.')),
      ]),
      errorInfo: v.intersect([
        ErrorInfoSchema,
        v.pipe(v.any(), v.description('Error information associated with the OTA update.')),
      ]),
      additionalParameters: v.intersect([
        AdditionalParameterMapSchema,
        v.pipe(v.any(), v.description('A collection of name/value pairs')),
      ]),
    }),
  ),
  v.description('Information about an OTA update.'),
)

export type OTAUpdateInfoSchema = v.InferOutput<typeof OTAUpdateInfoSchema>

export const GetOTAUpdateResponseSchema = v.partial(
  v.object({
    otaUpdateInfo: v.intersect([
      OTAUpdateInfoSchema,
      v.pipe(v.any(), v.description('The OTA update info.')),
    ]),
  }),
)

export type GetOTAUpdateResponseSchema = v.InferOutput<typeof GetOTAUpdateResponseSchema>

export const PercentSchema = v.pipe(v.number(), v.minValue(0), v.maxValue(100))

export type PercentSchema = v.InferOutput<typeof PercentSchema>

export const PercentValueSchema = v.number()

export type PercentValueSchema = v.InferOutput<typeof PercentValueSchema>

export const PercentPairSchema = v.pipe(
  v.partial(
    v.object({
      percent: v.intersect([PercentSchema, v.pipe(v.any(), v.description('The percentile.'))]),
      value: v.intersect([
        PercentValueSchema,
        v.pipe(v.any(), v.description('The value of the percentile.')),
      ]),
    }),
  ),
  v.description('Describes the percentile and percentile value.'),
)

export type PercentPairSchema = v.InferOutput<typeof PercentPairSchema>

export const PercentilesSchema = v.array(PercentPairSchema)

export type PercentilesSchema = v.InferOutput<typeof PercentilesSchema>

export const GetPercentilesResponseSchema = v.partial(
  v.object({
    percentiles: v.intersect([
      PercentilesSchema,
      v.pipe(v.any(), v.description('The percentile values of the aggregated fields.')),
    ]),
  }),
)

export type GetPercentilesResponseSchema = v.InferOutput<typeof GetPercentilesResponseSchema>

export const GetPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      policyName: v.intersect([
        PolicyNameSchema,
        v.pipe(v.any(), v.description('The policy name.')),
      ]),
      policyArn: v.intersect([PolicyArnSchema, v.pipe(v.any(), v.description('The policy ARN.'))]),
      policyDocument: v.intersect([
        PolicyDocumentSchema,
        v.pipe(v.any(), v.description('The JSON document that describes the policy.')),
      ]),
      defaultVersionId: v.intersect([
        PolicyVersionIdSchema,
        v.pipe(v.any(), v.description('The default policy version ID.')),
      ]),
      creationDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date the policy was created.')),
      ]),
      lastModifiedDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date the policy was last modified.')),
      ]),
      generationId: v.intersect([
        GenerationIdSchema,
        v.pipe(v.any(), v.description('The generation ID of the policy.')),
      ]),
    }),
  ),
  v.description('The output from the GetPolicy operation.'),
)

export type GetPolicyResponseSchema = v.InferOutput<typeof GetPolicyResponseSchema>

export const GetPolicyVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      policyArn: v.intersect([PolicyArnSchema, v.pipe(v.any(), v.description('The policy ARN.'))]),
      policyName: v.intersect([
        PolicyNameSchema,
        v.pipe(v.any(), v.description('The policy name.')),
      ]),
      policyDocument: v.intersect([
        PolicyDocumentSchema,
        v.pipe(v.any(), v.description('The JSON document that describes the policy.')),
      ]),
      policyVersionId: v.intersect([
        PolicyVersionIdSchema,
        v.pipe(v.any(), v.description('The policy version ID.')),
      ]),
      isDefaultVersion: v.intersect([
        IsDefaultVersionSchema,
        v.pipe(v.any(), v.description('Specifies whether the policy version is the default.')),
      ]),
      creationDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date the policy was created.')),
      ]),
      lastModifiedDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date the policy was last modified.')),
      ]),
      generationId: v.intersect([
        GenerationIdSchema,
        v.pipe(v.any(), v.description('The generation ID of the policy version.')),
      ]),
    }),
  ),
  v.description('The output from the GetPolicyVersion operation.'),
)

export type GetPolicyVersionResponseSchema = v.InferOutput<typeof GetPolicyVersionResponseSchema>

export const RegistrationCodeSchema = v.pipe(
  v.string(),
  v.regex(/(0x)?[a-fA-F0-9]+/),
  v.codePoints(64),
)

export type RegistrationCodeSchema = v.InferOutput<typeof RegistrationCodeSchema>

export const GetRegistrationCodeResponseSchema = v.pipe(
  v.partial(
    v.object({
      registrationCode: v.intersect([
        RegistrationCodeSchema,
        v.pipe(v.any(), v.description('The CA certificate registration code.')),
      ]),
    }),
  ),
  v.description('The output from the GetRegistrationCode operation.'),
)

export type GetRegistrationCodeResponseSchema = v.InferOutput<
  typeof GetRegistrationCodeResponseSchema
>

export const AverageSchema = v.number()

export type AverageSchema = v.InferOutput<typeof AverageSchema>

export const SumSchema = v.number()

export type SumSchema = v.InferOutput<typeof SumSchema>

export const MinimumSchema = v.number()

export type MinimumSchema = v.InferOutput<typeof MinimumSchema>

export const MaximumSchema = v.number()

export type MaximumSchema = v.InferOutput<typeof MaximumSchema>

export const SumOfSquaresSchema = v.number()

export type SumOfSquaresSchema = v.InferOutput<typeof SumOfSquaresSchema>

export const VarianceSchema = v.number()

export type VarianceSchema = v.InferOutput<typeof VarianceSchema>

export const StdDeviationSchema = v.number()

export type StdDeviationSchema = v.InferOutput<typeof StdDeviationSchema>

export const StatisticsSchema = v.pipe(
  v.partial(
    v.object({
      count: v.intersect([
        CountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The count of things that match the query string criteria and contain a valid aggregation field value.',
          ),
        ),
      ]),
      average: v.intersect([
        AverageSchema,
        v.pipe(v.any(), v.description('The average of the aggregated field values.')),
      ]),
      sum: v.intersect([
        SumSchema,
        v.pipe(v.any(), v.description('The sum of the aggregated field values.')),
      ]),
      minimum: v.intersect([
        MinimumSchema,
        v.pipe(v.any(), v.description('The minimum aggregated field value.')),
      ]),
      maximum: v.intersect([
        MaximumSchema,
        v.pipe(v.any(), v.description('The maximum aggregated field value.')),
      ]),
      sumOfSquares: v.intersect([
        SumOfSquaresSchema,
        v.pipe(v.any(), v.description('The sum of the squares of the aggregated field values.')),
      ]),
      variance: v.intersect([
        VarianceSchema,
        v.pipe(v.any(), v.description('The variance of the aggregated field values.')),
      ]),
      stdDeviation: v.intersect([
        StdDeviationSchema,
        v.pipe(v.any(), v.description('The standard deviation of the aggregated field values.')),
      ]),
    }),
  ),
  v.description(
    'A map of key-value pairs for all supported statistics. For issues with missing or unexpected values for this API, consult <a href="https://docs.aws.amazon.com/iot/latest/developerguide/fleet-indexing-troubleshooting.html"> Fleet indexing troubleshooting guide</a>.',
  ),
)

export type StatisticsSchema = v.InferOutput<typeof StatisticsSchema>

export const GetStatisticsResponseSchema = v.partial(
  v.object({
    statistics: v.intersect([
      StatisticsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The statistics returned by the Fleet Indexing service based on the query and aggregation field.',
        ),
      ),
    ]),
  }),
)

export type GetStatisticsResponseSchema = v.InferOutput<typeof GetStatisticsResponseSchema>

export const RuleArnSchema = v.string()

export type RuleArnSchema = v.InferOutput<typeof RuleArnSchema>

export const RuleNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type RuleNameSchema = v.InferOutput<typeof RuleNameSchema>

export const TopicRuleSchema = v.pipe(
  v.partial(
    v.object({
      ruleName: v.intersect([
        RuleNameSchema,
        v.pipe(v.any(), v.description('The name of the rule.')),
      ]),
      sql: v.intersect([
        SQLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The SQL statement used to query the topic. When using a SQL query with multiple lines, be sure to escape the newline characters.',
          ),
        ),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the rule.')),
      ]),
      createdAt: v.intersect([
        CreatedAtDateSchema,
        v.pipe(v.any(), v.description('The date and time the rule was created.')),
      ]),
      actions: v.intersect([
        ActionListSchema,
        v.pipe(v.any(), v.description('The actions associated with the rule.')),
      ]),
      ruleDisabled: v.intersect([
        IsDisabledSchema,
        v.pipe(v.any(), v.description('Specifies whether the rule is disabled.')),
      ]),
      awsIotSqlVersion: v.intersect([
        AwsIotSqlVersionSchema,
        v.pipe(
          v.any(),
          v.description('The version of the SQL rules engine to use when evaluating the rule.'),
        ),
      ]),
      errorAction: v.intersect([
        ActionSchema,
        v.pipe(v.any(), v.description('The action to perform when an error occurs.')),
      ]),
    }),
  ),
  v.description('Describes a rule.'),
)

export type TopicRuleSchema = v.InferOutput<typeof TopicRuleSchema>

export const GetTopicRuleResponseSchema = v.pipe(
  v.partial(
    v.object({
      ruleArn: v.intersect([RuleArnSchema, v.pipe(v.any(), v.description('The rule ARN.'))]),
      rule: v.intersect([TopicRuleSchema, v.pipe(v.any(), v.description('The rule.'))]),
    }),
  ),
  v.description('The output from the GetTopicRule operation.'),
)

export type GetTopicRuleResponseSchema = v.InferOutput<typeof GetTopicRuleResponseSchema>

export const GetTopicRuleDestinationResponseSchema = v.partial(
  v.object({
    topicRuleDestination: v.intersect([
      TopicRuleDestinationSchema,
      v.pipe(v.any(), v.description('The topic rule destination.')),
    ]),
  }),
)

export type GetTopicRuleDestinationResponseSchema = v.InferOutput<
  typeof GetTopicRuleDestinationResponseSchema
>

export const DisableAllLogsSchema = v.boolean()

export type DisableAllLogsSchema = v.InferOutput<typeof DisableAllLogsSchema>

export const GetV2LoggingOptionsResponseSchema = v.partial(
  v.object({
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(v.any(), v.description('The IAM role ARN IoT uses to write to your CloudWatch logs.')),
    ]),
    defaultLogLevel: v.intersect([
      LogLevelSchema,
      v.pipe(v.any(), v.description('The default log level.')),
    ]),
    disableAllLogs: v.intersect([
      DisableAllLogsSchema,
      v.pipe(v.any(), v.description('Disables all logs.')),
    ]),
  }),
)

export type GetV2LoggingOptionsResponseSchema = v.InferOutput<
  typeof GetV2LoggingOptionsResponseSchema
>

export const NotConfiguredExceptionSchema = v.any()

export type NotConfiguredExceptionSchema = v.InferOutput<typeof NotConfiguredExceptionSchema>

export const DeviceDefenderThingNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type DeviceDefenderThingNameSchema = v.InferOutput<typeof DeviceDefenderThingNameSchema>

export const ViolationEventAdditionalInfoSchema = v.pipe(
  v.partial(
    v.object({
      confidenceLevel: v.intersect([
        ConfidenceLevelSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The sensitivity of anomalous behavior evaluation. Can be <code>Low</code>, <code>Medium</code>, or <code>High</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' The details of a violation event. '),
)

export type ViolationEventAdditionalInfoSchema = v.InferOutput<
  typeof ViolationEventAdditionalInfoSchema
>

export const VerificationStateSchema = v.picklist([
  'FALSE_POSITIVE',
  'BENIGN_POSITIVE',
  'TRUE_POSITIVE',
  'UNKNOWN',
])

export type VerificationStateSchema = v.InferOutput<typeof VerificationStateSchema>

export const VerificationStateDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[^\p{Cntrl}]*/u),
  v.maxCodePoints(1000),
)

export type VerificationStateDescriptionSchema = v.InferOutput<
  typeof VerificationStateDescriptionSchema
>

export const ActiveViolationSchema = v.pipe(
  v.partial(
    v.object({
      violationId: v.intersect([
        ViolationIdSchema,
        v.pipe(v.any(), v.description('The ID of the active violation.')),
      ]),
      thingName: v.intersect([
        DeviceDefenderThingNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the thing responsible for the active violation.'),
        ),
      ]),
      securityProfileName: v.intersect([
        SecurityProfileNameSchema,
        v.pipe(v.any(), v.description('The security profile with the behavior is in violation.')),
      ]),
      behavior: v.intersect([
        BehaviorSchema,
        v.pipe(v.any(), v.description('The behavior that is being violated.')),
      ]),
      lastViolationValue: v.intersect([
        MetricValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the metric (the measurement) that caused the most recent violation.',
          ),
        ),
      ]),
      violationEventAdditionalInfo: v.intersect([
        ViolationEventAdditionalInfoSchema,
        v.pipe(v.any(), v.description(' The details of a violation event. ')),
      ]),
      verificationState: v.intersect([
        VerificationStateSchema,
        v.pipe(v.any(), v.description('The verification state of the violation (detect alarm).')),
      ]),
      verificationStateDescription: v.intersect([
        VerificationStateDescriptionSchema,
        v.pipe(
          v.any(),
          v.description('The description of the verification state of the violation.'),
        ),
      ]),
      lastViolationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the most recent violation occurred.')),
      ]),
      violationStartTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the violation started.')),
      ]),
    }),
  ),
  v.description('Information about an active Device Defender security profile behavior violation.'),
)

export type ActiveViolationSchema = v.InferOutput<typeof ActiveViolationSchema>

export const ActiveViolationsSchema = v.array(ActiveViolationSchema)

export type ActiveViolationsSchema = v.InferOutput<typeof ActiveViolationsSchema>

export const ListActiveViolationsResponseSchema = v.partial(
  v.object({
    activeViolations: v.intersect([
      ActiveViolationsSchema,
      v.pipe(v.any(), v.description('The list of active violations.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListActiveViolationsResponseSchema = v.InferOutput<
  typeof ListActiveViolationsResponseSchema
>

export const PolicySchema = v.pipe(
  v.partial(
    v.object({
      policyName: v.intersect([
        PolicyNameSchema,
        v.pipe(v.any(), v.description('The policy name.')),
      ]),
      policyArn: v.intersect([PolicyArnSchema, v.pipe(v.any(), v.description('The policy ARN.'))]),
    }),
  ),
  v.description('Describes an IoT policy.'),
)

export type PolicySchema = v.InferOutput<typeof PolicySchema>

export const PoliciesSchema = v.array(PolicySchema)

export type PoliciesSchema = v.InferOutput<typeof PoliciesSchema>

export const MarkerSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9+\/]+={0,2}/),
  v.maxCodePoints(1024),
)

export type MarkerSchema = v.InferOutput<typeof MarkerSchema>

export const ListAttachedPoliciesResponseSchema = v.partial(
  v.object({
    policies: v.intersect([PoliciesSchema, v.pipe(v.any(), v.description('The policies.'))]),
    nextMarker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to retrieve the next set of results, or ``null`` if there are no more results.',
        ),
      ),
    ]),
  }),
)

export type ListAttachedPoliciesResponseSchema = v.InferOutput<
  typeof ListAttachedPoliciesResponseSchema
>

export const AuditFindingsSchema = v.array(AuditFindingSchema)

export type AuditFindingsSchema = v.InferOutput<typeof AuditFindingsSchema>

export const ListAuditFindingsResponseSchema = v.partial(
  v.object({
    findings: v.intersect([
      AuditFindingsSchema,
      v.pipe(v.any(), v.description('The findings (results) of the audit.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListAuditFindingsResponseSchema = v.InferOutput<typeof ListAuditFindingsResponseSchema>

export const AuditMitigationActionsExecutionStatusSchema = v.picklist([
  'IN_PROGRESS',
  'COMPLETED',
  'FAILED',
  'CANCELED',
  'SKIPPED',
  'PENDING',
])

export type AuditMitigationActionsExecutionStatusSchema = v.InferOutput<
  typeof AuditMitigationActionsExecutionStatusSchema
>

export const AuditMitigationActionExecutionMetadataSchema = v.pipe(
  v.partial(
    v.object({
      taskId: v.intersect([
        MitigationActionsTaskIdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier for the task that applies the mitigation action.'),
        ),
      ]),
      findingId: v.intersect([
        FindingIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the findings to which the task and associated mitigation action are applied.',
          ),
        ),
      ]),
      actionName: v.intersect([
        MitigationActionNameSchema,
        v.pipe(
          v.any(),
          v.description('The friendly name of the mitigation action being applied by the task.'),
        ),
      ]),
      actionId: v.intersect([
        MitigationActionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the mitigation action being applied by the task.',
          ),
        ),
      ]),
      status: v.intersect([
        AuditMitigationActionsExecutionStatusSchema,
        v.pipe(v.any(), v.description('The current status of the task being executed.')),
      ]),
      startTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time when the task was started.')),
      ]),
      endTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time when the task was completed or canceled. Blank if the task is still running.',
          ),
        ),
      ]),
      errorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If an error occurred, the code that indicates which type of error occurred.',
          ),
        ),
      ]),
      message: v.intersect([
        ErrorMessageSchema,
        v.pipe(v.any(), v.description('If an error occurred, a message that describes the error.')),
      ]),
    }),
  ),
  v.description(
    'Returned by ListAuditMitigationActionsTask, this object contains information that describes a mitigation action that has been started.',
  ),
)

export type AuditMitigationActionExecutionMetadataSchema = v.InferOutput<
  typeof AuditMitigationActionExecutionMetadataSchema
>

export const AuditMitigationActionExecutionMetadataListSchema = v.array(
  AuditMitigationActionExecutionMetadataSchema,
)

export type AuditMitigationActionExecutionMetadataListSchema = v.InferOutput<
  typeof AuditMitigationActionExecutionMetadataListSchema
>

export const ListAuditMitigationActionsExecutionsResponseSchema = v.partial(
  v.object({
    actionsExecutions: v.intersect([
      AuditMitigationActionExecutionMetadataListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of task execution results based on the input parameters. Details include the mitigation action applied, start time, and task status.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next set of results.')),
    ]),
  }),
)

export type ListAuditMitigationActionsExecutionsResponseSchema = v.InferOutput<
  typeof ListAuditMitigationActionsExecutionsResponseSchema
>

export const AuditMitigationActionsTaskMetadataSchema = v.pipe(
  v.partial(
    v.object({
      taskId: v.intersect([
        MitigationActionsTaskIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for the task.')),
      ]),
      startTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time at which the audit mitigation actions task was started.'),
        ),
      ]),
      taskStatus: v.intersect([
        AuditMitigationActionsTaskStatusSchema,
        v.pipe(v.any(), v.description('The current state of the audit mitigation actions task.')),
      ]),
    }),
  ),
  v.description(
    'Information about an audit mitigation actions task that is returned by <code>ListAuditMitigationActionsTasks</code>.',
  ),
)

export type AuditMitigationActionsTaskMetadataSchema = v.InferOutput<
  typeof AuditMitigationActionsTaskMetadataSchema
>

export const AuditMitigationActionsTaskMetadataListSchema = v.array(
  AuditMitigationActionsTaskMetadataSchema,
)

export type AuditMitigationActionsTaskMetadataListSchema = v.InferOutput<
  typeof AuditMitigationActionsTaskMetadataListSchema
>

export const ListAuditMitigationActionsTasksResponseSchema = v.partial(
  v.object({
    tasks: v.intersect([
      AuditMitigationActionsTaskMetadataListSchema,
      v.pipe(
        v.any(),
        v.description('The collection of audit mitigation tasks that matched the filter criteria.'),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next set of results.')),
    ]),
  }),
)

export type ListAuditMitigationActionsTasksResponseSchema = v.InferOutput<
  typeof ListAuditMitigationActionsTasksResponseSchema
>

export const AuditSuppressionSchema = v.pipe(
  v.object({
    checkName: AuditCheckNameSchema,
    resourceIdentifier: ResourceIdentifierSchema,
    expirationDate: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The expiration date (epoch timestamp in seconds) that you want the suppression to adhere to. ',
          ),
        ),
      ]),
    ),
    suppressIndefinitely: v.optional(
      v.intersect([
        SuppressIndefinitelySchema,
        v.pipe(
          v.any(),
          v.description(' Indicates whether a suppression should exist indefinitely or not. '),
        ),
      ]),
    ),
    description: v.optional(
      v.intersect([
        AuditDescriptionSchema,
        v.pipe(v.any(), v.description(' The description of the audit suppression. ')),
      ]),
    ),
  }),
  v.description(' Filters out specific findings of a Device Defender audit. '),
)

export type AuditSuppressionSchema = v.InferOutput<typeof AuditSuppressionSchema>

export const AuditSuppressionListSchema = v.array(AuditSuppressionSchema)

export type AuditSuppressionListSchema = v.InferOutput<typeof AuditSuppressionListSchema>

export const ListAuditSuppressionsResponseSchema = v.partial(
  v.object({
    suppressions: v.intersect([
      AuditSuppressionListSchema,
      v.pipe(v.any(), v.description(' List of audit suppressions. ')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results. ',
        ),
      ),
    ]),
  }),
)

export type ListAuditSuppressionsResponseSchema = v.InferOutput<
  typeof ListAuditSuppressionsResponseSchema
>

export const AuditTaskMetadataSchema = v.pipe(
  v.partial(
    v.object({
      taskId: v.intersect([
        AuditTaskIdSchema,
        v.pipe(v.any(), v.description('The ID of this audit.')),
      ]),
      taskStatus: v.intersect([
        AuditTaskStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of this audit. One of "IN_PROGRESS", "COMPLETED", "FAILED", or "CANCELED".',
          ),
        ),
      ]),
      taskType: v.intersect([
        AuditTaskTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of this audit. One of "ON_DEMAND_AUDIT_TASK" or "SCHEDULED_AUDIT_TASK".',
          ),
        ),
      ]),
    }),
  ),
  v.description('The audits that were performed.'),
)

export type AuditTaskMetadataSchema = v.InferOutput<typeof AuditTaskMetadataSchema>

export const AuditTaskMetadataListSchema = v.array(AuditTaskMetadataSchema)

export type AuditTaskMetadataListSchema = v.InferOutput<typeof AuditTaskMetadataListSchema>

export const ListAuditTasksResponseSchema = v.partial(
  v.object({
    tasks: v.intersect([
      AuditTaskMetadataListSchema,
      v.pipe(
        v.any(),
        v.description('The audits that were performed during the specified time period.'),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListAuditTasksResponseSchema = v.InferOutput<typeof ListAuditTasksResponseSchema>

export const AuthorizerSummarySchema = v.pipe(
  v.partial(
    v.object({
      authorizerName: v.intersect([
        AuthorizerNameSchema,
        v.pipe(v.any(), v.description('The authorizer name.')),
      ]),
      authorizerArn: v.intersect([
        AuthorizerArnSchema,
        v.pipe(v.any(), v.description('The authorizer ARN.')),
      ]),
    }),
  ),
  v.description('The authorizer summary.'),
)

export type AuthorizerSummarySchema = v.InferOutput<typeof AuthorizerSummarySchema>

export const AuthorizersSchema = v.array(AuthorizerSummarySchema)

export type AuthorizersSchema = v.InferOutput<typeof AuthorizersSchema>

export const ListAuthorizersResponseSchema = v.partial(
  v.object({
    authorizers: v.intersect([
      AuthorizersSchema,
      v.pipe(v.any(), v.description('The authorizers.')),
    ]),
    nextMarker: v.intersect([
      MarkerSchema,
      v.pipe(v.any(), v.description('A marker used to get the next set of results.')),
    ]),
  }),
)

export type ListAuthorizersResponseSchema = v.InferOutput<typeof ListAuthorizersResponseSchema>

export const BillingGroupNameAndArnListSchema = v.array(GroupNameAndArnSchema)

export type BillingGroupNameAndArnListSchema = v.InferOutput<
  typeof BillingGroupNameAndArnListSchema
>

export const ListBillingGroupsResponseSchema = v.partial(
  v.object({
    billingGroups: v.intersect([
      BillingGroupNameAndArnListSchema,
      v.pipe(v.any(), v.description('The list of billing groups.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListBillingGroupsResponseSchema = v.InferOutput<typeof ListBillingGroupsResponseSchema>

export const CACertificateSchema = v.pipe(
  v.partial(
    v.object({
      certificateArn: v.intersect([
        CertificateArnSchema,
        v.pipe(v.any(), v.description('The ARN of the CA certificate.')),
      ]),
      certificateId: v.intersect([
        CertificateIdSchema,
        v.pipe(v.any(), v.description('The ID of the CA certificate.')),
      ]),
      status: v.intersect([
        CACertificateStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the CA certificate.</p> <p>The status value REGISTER_INACTIVE is deprecated and should not be used.</p>',
          ),
        ),
      ]),
      creationDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date the CA certificate was created.')),
      ]),
    }),
  ),
  v.description('A CA certificate.'),
)

export type CACertificateSchema = v.InferOutput<typeof CACertificateSchema>

export const CACertificatesSchema = v.array(CACertificateSchema)

export type CACertificatesSchema = v.InferOutput<typeof CACertificatesSchema>

export const ListCACertificatesResponseSchema = v.pipe(
  v.partial(
    v.object({
      certificates: v.intersect([
        CACertificatesSchema,
        v.pipe(
          v.any(),
          v.description('The CA certificates registered in your Amazon Web Services account.'),
        ),
      ]),
      nextMarker: v.intersect([
        MarkerSchema,
        v.pipe(v.any(), v.description('The current position within the list of CA certificates.')),
      ]),
    }),
  ),
  v.description('The output from the ListCACertificates operation.'),
)

export type ListCACertificatesResponseSchema = v.InferOutput<
  typeof ListCACertificatesResponseSchema
>

export const CertificateSchema = v.pipe(
  v.partial(
    v.object({
      certificateArn: v.intersect([
        CertificateArnSchema,
        v.pipe(v.any(), v.description('The ARN of the certificate.')),
      ]),
      certificateId: v.intersect([
        CertificateIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the certificate. (The last part of the certificate ARN contains the certificate ID.)',
          ),
        ),
      ]),
      status: v.intersect([
        CertificateStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the certificate.</p> <p>The status value REGISTER_INACTIVE is deprecated and should not be used.</p>',
          ),
        ),
      ]),
      certificateMode: v.intersect([
        CertificateModeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The mode of the certificate.</p> <p> <code>DEFAULT</code>: A certificate in <code>DEFAULT</code> mode is either generated by Amazon Web Services IoT Core or registered with an issuer certificate authority (CA) in <code>DEFAULT</code> mode. Devices with certificates in <code>DEFAULT</code> mode aren't required to send the Server Name Indication (SNI) extension when connecting to Amazon Web Services IoT Core. However, to use features such as custom domains and VPC endpoints, we recommend that you use the SNI extension when connecting to Amazon Web Services IoT Core.</p> <p> <code>SNI_ONLY</code>: A certificate in <code>SNI_ONLY</code> mode is registered without an issuer CA. Devices with certificates in <code>SNI_ONLY</code> mode must send the SNI extension when connecting to Amazon Web Services IoT Core. </p>",
          ),
        ),
      ]),
      creationDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date and time the certificate was created.')),
      ]),
    }),
  ),
  v.description('Information about a certificate.'),
)

export type CertificateSchema = v.InferOutput<typeof CertificateSchema>

export const CertificatesSchema = v.array(CertificateSchema)

export type CertificatesSchema = v.InferOutput<typeof CertificatesSchema>

export const ListCertificatesResponseSchema = v.pipe(
  v.partial(
    v.object({
      certificates: v.intersect([
        CertificatesSchema,
        v.pipe(v.any(), v.description('The descriptions of the certificates.')),
      ]),
      nextMarker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The marker for the next set of results, or null if there are no additional results.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output of the ListCertificates operation.'),
)

export type ListCertificatesResponseSchema = v.InferOutput<typeof ListCertificatesResponseSchema>

export const ListCertificatesByCAResponseSchema = v.pipe(
  v.partial(
    v.object({
      certificates: v.intersect([
        CertificatesSchema,
        v.pipe(
          v.any(),
          v.description('The device certificates signed by the specified CA certificate.'),
        ),
      ]),
      nextMarker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The marker for the next set of results, or null if there are no additional results.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output of the ListCertificatesByCA operation.'),
)

export type ListCertificatesByCAResponseSchema = v.InferOutput<
  typeof ListCertificatesByCAResponseSchema
>

export const MetricNamesSchema = v.array(MetricNameSchema)

export type MetricNamesSchema = v.InferOutput<typeof MetricNamesSchema>

export const ListCustomMetricsResponseSchema = v.partial(
  v.object({
    metricNames: v.intersect([
      MetricNamesSchema,
      v.pipe(v.any(), v.description(' The name of the custom metric. ')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results. ',
        ),
      ),
    ]),
  }),
)

export type ListCustomMetricsResponseSchema = v.InferOutput<typeof ListCustomMetricsResponseSchema>

export const DetectMitigationActionExecutionStatusSchema = v.picklist([
  'IN_PROGRESS',
  'SUCCESSFUL',
  'FAILED',
  'SKIPPED',
])

export type DetectMitigationActionExecutionStatusSchema = v.InferOutput<
  typeof DetectMitigationActionExecutionStatusSchema
>

export const DetectMitigationActionExecutionErrorCodeSchema = v.string()

export type DetectMitigationActionExecutionErrorCodeSchema = v.InferOutput<
  typeof DetectMitigationActionExecutionErrorCodeSchema
>

export const DetectMitigationActionExecutionSchema = v.pipe(
  v.partial(
    v.object({
      taskId: v.intersect([
        MitigationActionsTaskIdSchema,
        v.pipe(v.any(), v.description(' The unique identifier of the task. ')),
      ]),
      violationId: v.intersect([
        ViolationIdSchema,
        v.pipe(v.any(), v.description(' The unique identifier of the violation. ')),
      ]),
      actionName: v.intersect([
        MitigationActionNameSchema,
        v.pipe(
          v.any(),
          v.description(' The friendly name that uniquely identifies the mitigation action. '),
        ),
      ]),
      thingName: v.intersect([
        DeviceDefenderThingNameSchema,
        v.pipe(v.any(), v.description(' The name of the thing. ')),
      ]),
      executionStartDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description(' The date a mitigation action was started. ')),
      ]),
      executionEndDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description(' The date a mitigation action ended. ')),
      ]),
      status: v.intersect([
        DetectMitigationActionExecutionStatusSchema,
        v.pipe(v.any(), v.description(' The status of a mitigation action. ')),
      ]),
      errorCode: v.intersect([
        DetectMitigationActionExecutionErrorCodeSchema,
        v.pipe(v.any(), v.description(' The error code of a mitigation action. ')),
      ]),
      message: v.intersect([
        ErrorMessageSchema,
        v.pipe(v.any(), v.description(' The message of a mitigation action. ')),
      ]),
    }),
  ),
  v.description(' Describes which mitigation actions should be executed. '),
)

export type DetectMitigationActionExecutionSchema = v.InferOutput<
  typeof DetectMitigationActionExecutionSchema
>

export const DetectMitigationActionExecutionListSchema = v.array(
  DetectMitigationActionExecutionSchema,
)

export type DetectMitigationActionExecutionListSchema = v.InferOutput<
  typeof DetectMitigationActionExecutionListSchema
>

export const ListDetectMitigationActionsExecutionsResponseSchema = v.partial(
  v.object({
    actionsExecutions: v.intersect([
      DetectMitigationActionExecutionListSchema,
      v.pipe(v.any(), v.description(' List of actions executions. ')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results. ',
        ),
      ),
    ]),
  }),
)

export type ListDetectMitigationActionsExecutionsResponseSchema = v.InferOutput<
  typeof ListDetectMitigationActionsExecutionsResponseSchema
>

export const DetectMitigationActionsTaskSummaryListSchema = v.array(
  DetectMitigationActionsTaskSummarySchema,
)

export type DetectMitigationActionsTaskSummaryListSchema = v.InferOutput<
  typeof DetectMitigationActionsTaskSummaryListSchema
>

export const ListDetectMitigationActionsTasksResponseSchema = v.partial(
  v.object({
    tasks: v.intersect([
      DetectMitigationActionsTaskSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The collection of ML Detect mitigation tasks that matched the filter criteria. ',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results. ',
        ),
      ),
    ]),
  }),
)

export type ListDetectMitigationActionsTasksResponseSchema = v.InferOutput<
  typeof ListDetectMitigationActionsTasksResponseSchema
>

export const DimensionNamesSchema = v.array(DimensionNameSchema)

export type DimensionNamesSchema = v.InferOutput<typeof DimensionNamesSchema>

export const ListDimensionsResponseSchema = v.partial(
  v.object({
    dimensionNames: v.intersect([
      DimensionNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the names of the defined dimensions. Use <code>DescribeDimension</code> to get details for a dimension.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListDimensionsResponseSchema = v.InferOutput<typeof ListDimensionsResponseSchema>

export const DomainConfigurationSummarySchema = v.pipe(
  v.partial(
    v.object({
      domainConfigurationName: v.intersect([
        ReservedDomainConfigurationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the domain configuration. This value must be unique to a region.',
          ),
        ),
      ]),
      domainConfigurationArn: v.intersect([
        DomainConfigurationArnSchema,
        v.pipe(v.any(), v.description('The ARN of the domain configuration.')),
      ]),
      serviceType: v.intersect([
        ServiceTypeSchema,
        v.pipe(v.any(), v.description('The type of service delivered by the endpoint.')),
      ]),
    }),
  ),
  v.description(
    '<p>The summary of a domain configuration. A domain configuration specifies custom IoT-specific information about a domain. A domain configuration can be associated with an Amazon Web Services-managed domain (for example, dbc123defghijk.iot.us-west-2.amazonaws.com), a customer managed domain, or a default endpoint.</p> <ul> <li> <p>Data</p> </li> <li> <p>Jobs</p> </li> <li> <p>CredentialProvider</p> </li> </ul>',
  ),
)

export type DomainConfigurationSummarySchema = v.InferOutput<
  typeof DomainConfigurationSummarySchema
>

export const DomainConfigurationsSchema = v.array(DomainConfigurationSummarySchema)

export type DomainConfigurationsSchema = v.InferOutput<typeof DomainConfigurationsSchema>

export const ListDomainConfigurationsResponseSchema = v.partial(
  v.object({
    domainConfigurations: v.intersect([
      DomainConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          "A list of objects that contain summary information about the user's domain configurations.",
        ),
      ),
    ]),
    nextMarker: v.intersect([
      MarkerSchema,
      v.pipe(v.any(), v.description('The marker for the next set of results.')),
    ]),
  }),
)

export type ListDomainConfigurationsResponseSchema = v.InferOutput<
  typeof ListDomainConfigurationsResponseSchema
>

export const FleetMetricNameAndArnSchema = v.pipe(
  v.partial(
    v.object({
      metricName: v.intersect([
        FleetMetricNameSchema,
        v.pipe(v.any(), v.description('The fleet metric name.')),
      ]),
      metricArn: v.intersect([
        FleetMetricArnSchema,
        v.pipe(v.any(), v.description('The fleet metric ARN.')),
      ]),
    }),
  ),
  v.description('The name and ARN of a fleet metric.'),
)

export type FleetMetricNameAndArnSchema = v.InferOutput<typeof FleetMetricNameAndArnSchema>

export const FleetMetricNameAndArnListSchema = v.array(FleetMetricNameAndArnSchema)

export type FleetMetricNameAndArnListSchema = v.InferOutput<typeof FleetMetricNameAndArnListSchema>

export const ListFleetMetricsResponseSchema = v.partial(
  v.object({
    fleetMetrics: v.intersect([
      FleetMetricNameAndArnListSchema,
      v.pipe(v.any(), v.description('The list of fleet metrics objects.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results. Will not be returned if the operation has returned all results.',
        ),
      ),
    ]),
  }),
)

export type ListFleetMetricsResponseSchema = v.InferOutput<typeof ListFleetMetricsResponseSchema>

export const IndexNamesListSchema = v.array(IndexNameSchema)

export type IndexNamesListSchema = v.InferOutput<typeof IndexNamesListSchema>

export const ListIndicesResponseSchema = v.partial(
  v.object({
    indexNames: v.intersect([
      IndexNamesListSchema,
      v.pipe(v.any(), v.description('The index names.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListIndicesResponseSchema = v.InferOutput<typeof ListIndicesResponseSchema>

export const RetryAttemptSchema = v.pipe(v.number(), v.integer())

export type RetryAttemptSchema = v.InferOutput<typeof RetryAttemptSchema>

export const JobExecutionSummarySchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        JobExecutionStatusSchema,
        v.pipe(v.any(), v.description('The status of the job execution.')),
      ]),
      queuedAt: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description('The time, in seconds since the epoch, when the job execution was queued.'),
        ),
      ]),
      startedAt: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description('The time, in seconds since the epoch, when the job execution started.'),
        ),
      ]),
      lastUpdatedAt: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in seconds since the epoch, when the job execution was last updated.',
          ),
        ),
      ]),
      executionNumber: v.intersect([
        ExecutionNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string (consisting of the digits "0" through "9") which identifies this particular job execution on this particular device. It can be used later in commands which return or update job execution information.',
          ),
        ),
      ]),
      retryAttempt: v.intersect([
        RetryAttemptSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number that indicates how many retry attempts have been completed for this job on this device.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The job execution summary.'),
)

export type JobExecutionSummarySchema = v.InferOutput<typeof JobExecutionSummarySchema>

export const JobExecutionSummaryForJobSchema = v.pipe(
  v.partial(
    v.object({
      thingArn: v.intersect([
        ThingArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the thing on which the job execution is running.'),
        ),
      ]),
      jobExecutionSummary: v.intersect([
        JobExecutionSummarySchema,
        v.pipe(v.any(), v.description('Contains a subset of information about a job execution.')),
      ]),
    }),
  ),
  v.description('Contains a summary of information about job executions for a specific job.'),
)

export type JobExecutionSummaryForJobSchema = v.InferOutput<typeof JobExecutionSummaryForJobSchema>

export const JobExecutionSummaryForJobListSchema = v.array(JobExecutionSummaryForJobSchema)

export type JobExecutionSummaryForJobListSchema = v.InferOutput<
  typeof JobExecutionSummaryForJobListSchema
>

export const ListJobExecutionsForJobResponseSchema = v.partial(
  v.object({
    executionSummaries: v.intersect([
      JobExecutionSummaryForJobListSchema,
      v.pipe(v.any(), v.description('A list of job execution summaries.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or <b>null</b> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListJobExecutionsForJobResponseSchema = v.InferOutput<
  typeof ListJobExecutionsForJobResponseSchema
>

export const JobExecutionSummaryForThingSchema = v.pipe(
  v.partial(
    v.object({
      jobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier you assigned to this job when it was created.'),
        ),
      ]),
      jobExecutionSummary: v.intersect([
        JobExecutionSummarySchema,
        v.pipe(v.any(), v.description('Contains a subset of information about a job execution.')),
      ]),
    }),
  ),
  v.description('The job execution summary for a thing.'),
)

export type JobExecutionSummaryForThingSchema = v.InferOutput<
  typeof JobExecutionSummaryForThingSchema
>

export const JobExecutionSummaryForThingListSchema = v.array(JobExecutionSummaryForThingSchema)

export type JobExecutionSummaryForThingListSchema = v.InferOutput<
  typeof JobExecutionSummaryForThingListSchema
>

export const ListJobExecutionsForThingResponseSchema = v.partial(
  v.object({
    executionSummaries: v.intersect([
      JobExecutionSummaryForThingListSchema,
      v.pipe(v.any(), v.description('A list of job execution summaries.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or <b>null</b> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListJobExecutionsForThingResponseSchema = v.InferOutput<
  typeof ListJobExecutionsForThingResponseSchema
>

export const JobTemplateSummarySchema = v.pipe(
  v.partial(
    v.object({
      jobTemplateArn: v.intersect([
        JobTemplateArnSchema,
        v.pipe(v.any(), v.description('The ARN of the job template.')),
      ]),
      jobTemplateId: v.intersect([
        JobTemplateIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the job template.')),
      ]),
      description: v.intersect([
        JobDescriptionSchema,
        v.pipe(v.any(), v.description('A description of the job template.')),
      ]),
      createdAt: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description('The time, in seconds since the epoch, when the job template was created.'),
        ),
      ]),
    }),
  ),
  v.description('An object that contains information about the job template.'),
)

export type JobTemplateSummarySchema = v.InferOutput<typeof JobTemplateSummarySchema>

export const JobTemplateSummaryListSchema = v.array(JobTemplateSummarySchema)

export type JobTemplateSummaryListSchema = v.InferOutput<typeof JobTemplateSummaryListSchema>

export const ListJobTemplatesResponseSchema = v.partial(
  v.object({
    jobTemplates: v.intersect([
      JobTemplateSummaryListSchema,
      v.pipe(
        v.any(),
        v.description('A list of objects that contain information about the job templates.'),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or <b>null</b> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListJobTemplatesResponseSchema = v.InferOutput<typeof ListJobTemplatesResponseSchema>

export const JobSummarySchema = v.pipe(
  v.partial(
    v.object({
      jobArn: v.intersect([JobArnSchema, v.pipe(v.any(), v.description('The job ARN.'))]),
      jobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier you assigned to this job when it was created.'),
        ),
      ]),
      thingGroupId: v.intersect([
        ThingGroupIdSchema,
        v.pipe(v.any(), v.description('The ID of the thing group.')),
      ]),
      targetSelection: v.intersect([
        TargetSelectionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may also be run on a thing when a change is detected in a target. For example, a job will run on a thing when the thing is added to a target group, even after the job was completed by all things originally in the group.</p> <note> <p>We recommend that you use continuous jobs instead of snapshot jobs for dynamic thing group targets. By using continuous jobs, devices that join the group receive the job execution even after the job has been created.</p> </note>',
          ),
        ),
      ]),
      status: v.intersect([
        JobStatusSchema,
        v.pipe(v.any(), v.description('The job summary status.')),
      ]),
      createdAt: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description('The time, in seconds since the epoch, when the job was created.'),
        ),
      ]),
      lastUpdatedAt: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description('The time, in seconds since the epoch, when the job was last updated.'),
        ),
      ]),
      completedAt: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description('The time, in seconds since the epoch, when the job completed.'),
        ),
      ]),
      isConcurrent: v.intersect([
        BooleanWrapperObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether a job is concurrent. Will be true when a job is rolling out new job executions or canceling previously created executions, otherwise false.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The job summary.'),
)

export type JobSummarySchema = v.InferOutput<typeof JobSummarySchema>

export const JobSummaryListSchema = v.array(JobSummarySchema)

export type JobSummaryListSchema = v.InferOutput<typeof JobSummaryListSchema>

export const ListJobsResponseSchema = v.partial(
  v.object({
    jobs: v.intersect([JobSummaryListSchema, v.pipe(v.any(), v.description('A list of jobs.'))]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or <b>null</b> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListJobsResponseSchema = v.InferOutput<typeof ListJobsResponseSchema>

export const ManagedJobTemplateSummarySchema = v.pipe(
  v.partial(
    v.object({
      templateArn: v.intersect([
        JobTemplateArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for a managed template.')),
      ]),
      templateName: v.intersect([
        ManagedJobTemplateNameSchema,
        v.pipe(v.any(), v.description('The unique Name for a managed template.')),
      ]),
      description: v.intersect([
        JobDescriptionSchema,
        v.pipe(v.any(), v.description('The description for a managed template.')),
      ]),
      environments: v.intersect([
        EnvironmentsSchema,
        v.pipe(
          v.any(),
          v.description('A list of environments that are supported with the managed job template.'),
        ),
      ]),
      templateVersion: v.intersect([
        ManagedTemplateVersionSchema,
        v.pipe(v.any(), v.description('The version for a managed template.')),
      ]),
    }),
  ),
  v.description('An object that contains information about the managed template.'),
)

export type ManagedJobTemplateSummarySchema = v.InferOutput<typeof ManagedJobTemplateSummarySchema>

export const ManagedJobTemplatesSummaryListSchema = v.array(ManagedJobTemplateSummarySchema)

export type ManagedJobTemplatesSummaryListSchema = v.InferOutput<
  typeof ManagedJobTemplatesSummaryListSchema
>

export const ListManagedJobTemplatesResponseSchema = v.partial(
  v.object({
    managedJobTemplates: v.intersect([
      ManagedJobTemplatesSummaryListSchema,
      v.pipe(v.any(), v.description('A list of managed job templates that are returned.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token to retrieve the next set of results.')),
    ]),
  }),
)

export type ListManagedJobTemplatesResponseSchema = v.InferOutput<
  typeof ListManagedJobTemplatesResponseSchema
>

export const MetricDatumSchema = v.pipe(
  v.partial(
    v.object({
      timestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the metric value was reported.')),
      ]),
      value: v.intersect([
        MetricValueSchema,
        v.pipe(v.any(), v.description('The value reported for the metric.')),
      ]),
    }),
  ),
  v.description('A metric.'),
)

export type MetricDatumSchema = v.InferOutput<typeof MetricDatumSchema>

export const MetricDatumListSchema = v.array(MetricDatumSchema)

export type MetricDatumListSchema = v.InferOutput<typeof MetricDatumListSchema>

export const ListMetricValuesResponseSchema = v.partial(
  v.object({
    metricDatumList: v.intersect([
      MetricDatumListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The data the thing reports for the metric during the specified time period.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListMetricValuesResponseSchema = v.InferOutput<typeof ListMetricValuesResponseSchema>

export const MitigationActionIdentifierSchema = v.pipe(
  v.partial(
    v.object({
      actionName: v.intersect([
        MitigationActionNameSchema,
        v.pipe(v.any(), v.description('The friendly name of the mitigation action.')),
      ]),
      actionArn: v.intersect([
        MitigationActionArnSchema,
        v.pipe(v.any(), v.description('The IAM role ARN used to apply this mitigation action.')),
      ]),
      creationDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date when this mitigation action was created.')),
      ]),
    }),
  ),
  v.description(
    'Information that identifies a mitigation action. This information is returned by ListMitigationActions.',
  ),
)

export type MitigationActionIdentifierSchema = v.InferOutput<
  typeof MitigationActionIdentifierSchema
>

export const MitigationActionIdentifierListSchema = v.array(MitigationActionIdentifierSchema)

export type MitigationActionIdentifierListSchema = v.InferOutput<
  typeof MitigationActionIdentifierListSchema
>

export const ListMitigationActionsResponseSchema = v.partial(
  v.object({
    actionIdentifiers: v.intersect([
      MitigationActionIdentifierListSchema,
      v.pipe(
        v.any(),
        v.description('A set of actions that matched the specified filter criteria.'),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next set of results.')),
    ]),
  }),
)

export type ListMitigationActionsResponseSchema = v.InferOutput<
  typeof ListMitigationActionsResponseSchema
>

export const OTAUpdateSummarySchema = v.pipe(
  v.partial(
    v.object({
      otaUpdateId: v.intersect([
        OTAUpdateIdSchema,
        v.pipe(v.any(), v.description('The OTA update ID.')),
      ]),
      otaUpdateArn: v.intersect([
        OTAUpdateArnSchema,
        v.pipe(v.any(), v.description('The OTA update ARN.')),
      ]),
      creationDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date when the OTA update was created.')),
      ]),
    }),
  ),
  v.description('An OTA update summary.'),
)

export type OTAUpdateSummarySchema = v.InferOutput<typeof OTAUpdateSummarySchema>

export const OTAUpdatesSummarySchema = v.array(OTAUpdateSummarySchema)

export type OTAUpdatesSummarySchema = v.InferOutput<typeof OTAUpdatesSummarySchema>

export const ListOTAUpdatesResponseSchema = v.partial(
  v.object({
    otaUpdates: v.intersect([
      OTAUpdatesSummarySchema,
      v.pipe(v.any(), v.description('A list of OTA update jobs.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('A token to use to get the next set of results.')),
    ]),
  }),
)

export type ListOTAUpdatesResponseSchema = v.InferOutput<typeof ListOTAUpdatesResponseSchema>

export const OutgoingCertificateSchema = v.pipe(
  v.partial(
    v.object({
      certificateArn: v.intersect([
        CertificateArnSchema,
        v.pipe(v.any(), v.description('The certificate ARN.')),
      ]),
      certificateId: v.intersect([
        CertificateIdSchema,
        v.pipe(v.any(), v.description('The certificate ID.')),
      ]),
      transferredTo: v.intersect([
        AwsAccountIdSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services account to which the transfer was made.'),
        ),
      ]),
      transferDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date the transfer was initiated.')),
      ]),
      transferMessage: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description('The transfer message.')),
      ]),
      creationDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The certificate creation date.')),
      ]),
    }),
  ),
  v.description('A certificate that has been transferred but not yet accepted.'),
)

export type OutgoingCertificateSchema = v.InferOutput<typeof OutgoingCertificateSchema>

export const OutgoingCertificatesSchema = v.array(OutgoingCertificateSchema)

export type OutgoingCertificatesSchema = v.InferOutput<typeof OutgoingCertificatesSchema>

export const ListOutgoingCertificatesResponseSchema = v.pipe(
  v.partial(
    v.object({
      outgoingCertificates: v.intersect([
        OutgoingCertificatesSchema,
        v.pipe(
          v.any(),
          v.description('The certificates that are being transferred but not yet accepted.'),
        ),
      ]),
      nextMarker: v.intersect([
        MarkerSchema,
        v.pipe(v.any(), v.description('The marker for the next set of results.')),
      ]),
    }),
  ),
  v.description('The output from the ListOutgoingCertificates operation.'),
)

export type ListOutgoingCertificatesResponseSchema = v.InferOutput<
  typeof ListOutgoingCertificatesResponseSchema
>

export const ListPoliciesResponseSchema = v.pipe(
  v.partial(
    v.object({
      policies: v.intersect([
        PoliciesSchema,
        v.pipe(v.any(), v.description('The descriptions of the policies.')),
      ]),
      nextMarker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The marker for the next set of results, or null if there are no additional results.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output from the ListPolicies operation.'),
)

export type ListPoliciesResponseSchema = v.InferOutput<typeof ListPoliciesResponseSchema>

export const PrincipalArnSchema = v.string()

export type PrincipalArnSchema = v.InferOutput<typeof PrincipalArnSchema>

export const PrincipalsSchema = v.array(PrincipalArnSchema)

export type PrincipalsSchema = v.InferOutput<typeof PrincipalsSchema>

export const ListPolicyPrincipalsResponseSchema = v.pipe(
  v.partial(
    v.object({
      principals: v.intersect([
        PrincipalsSchema,
        v.pipe(v.any(), v.description('The descriptions of the principals.')),
      ]),
      nextMarker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The marker for the next set of results, or null if there are no additional results.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output from the ListPolicyPrincipals operation.'),
)

export type ListPolicyPrincipalsResponseSchema = v.InferOutput<
  typeof ListPolicyPrincipalsResponseSchema
>

export const PolicyVersionSchema = v.pipe(
  v.partial(
    v.object({
      versionId: v.intersect([
        PolicyVersionIdSchema,
        v.pipe(v.any(), v.description('The policy version ID.')),
      ]),
      isDefaultVersion: v.intersect([
        IsDefaultVersionSchema,
        v.pipe(v.any(), v.description('Specifies whether the policy version is the default.')),
      ]),
      createDate: v.intersect([
        DateTypeSchema,
        v.pipe(v.any(), v.description('The date and time the policy was created.')),
      ]),
    }),
  ),
  v.description('Describes a policy version.'),
)

export type PolicyVersionSchema = v.InferOutput<typeof PolicyVersionSchema>

export const PolicyVersionsSchema = v.array(PolicyVersionSchema)

export type PolicyVersionsSchema = v.InferOutput<typeof PolicyVersionsSchema>

export const ListPolicyVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      policyVersions: v.intersect([
        PolicyVersionsSchema,
        v.pipe(v.any(), v.description('The policy versions.')),
      ]),
    }),
  ),
  v.description('The output from the ListPolicyVersions operation.'),
)

export type ListPolicyVersionsResponseSchema = v.InferOutput<
  typeof ListPolicyVersionsResponseSchema
>

export const ListPrincipalPoliciesResponseSchema = v.pipe(
  v.partial(
    v.object({
      policies: v.intersect([PoliciesSchema, v.pipe(v.any(), v.description('The policies.'))]),
      nextMarker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The marker for the next set of results, or null if there are no additional results.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output from the ListPrincipalPolicies operation.'),
)

export type ListPrincipalPoliciesResponseSchema = v.InferOutput<
  typeof ListPrincipalPoliciesResponseSchema
>

export const ThingNameListSchema = v.array(ThingNameSchema)

export type ThingNameListSchema = v.InferOutput<typeof ThingNameListSchema>

export const ListPrincipalThingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      things: v.intersect([ThingNameListSchema, v.pipe(v.any(), v.description('The things.'))]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output from the ListPrincipalThings operation.'),
)

export type ListPrincipalThingsResponseSchema = v.InferOutput<
  typeof ListPrincipalThingsResponseSchema
>

export const ProvisioningTemplateVersionSummarySchema = v.pipe(
  v.partial(
    v.object({
      versionId: v.intersect([
        TemplateVersionIdSchema,
        v.pipe(v.any(), v.description('The ID of the fleet provisioning template version.')),
      ]),
      creationDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description('The date when the provisioning template version was created'),
        ),
      ]),
      isDefaultVersion: v.intersect([
        IsDefaultVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'True if the provisioning template version is the default version, otherwise false.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A summary of information about a fleet provision template version.'),
)

export type ProvisioningTemplateVersionSummarySchema = v.InferOutput<
  typeof ProvisioningTemplateVersionSummarySchema
>

export const ProvisioningTemplateVersionListingSchema = v.array(
  ProvisioningTemplateVersionSummarySchema,
)

export type ProvisioningTemplateVersionListingSchema = v.InferOutput<
  typeof ProvisioningTemplateVersionListingSchema
>

export const ListProvisioningTemplateVersionsResponseSchema = v.partial(
  v.object({
    versions: v.intersect([
      ProvisioningTemplateVersionListingSchema,
      v.pipe(v.any(), v.description('The list of provisioning template versions.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('A token to retrieve the next set of results.')),
    ]),
  }),
)

export type ListProvisioningTemplateVersionsResponseSchema = v.InferOutput<
  typeof ListProvisioningTemplateVersionsResponseSchema
>

export const ProvisioningTemplateSummarySchema = v.pipe(
  v.partial(
    v.object({
      templateArn: v.intersect([
        TemplateArnSchema,
        v.pipe(v.any(), v.description('The ARN of the provisioning template.')),
      ]),
      templateName: v.intersect([
        TemplateNameSchema,
        v.pipe(v.any(), v.description('The name of the provisioning template.')),
      ]),
      description: v.intersect([
        TemplateDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the provisioning template.')),
      ]),
      creationDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description('The date when the provisioning template summary was created.'),
        ),
      ]),
      lastModifiedDate: v.intersect([
        DateTypeSchema,
        v.pipe(
          v.any(),
          v.description('The date when the provisioning template summary was last modified.'),
        ),
      ]),
      enabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description('True if the fleet provision template is enabled, otherwise false.'),
        ),
      ]),
      type: v.intersect([
        TemplateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('A summary of information about a provisioning template.'),
)

export type ProvisioningTemplateSummarySchema = v.InferOutput<
  typeof ProvisioningTemplateSummarySchema
>

export const ProvisioningTemplateListingSchema = v.array(ProvisioningTemplateSummarySchema)

export type ProvisioningTemplateListingSchema = v.InferOutput<
  typeof ProvisioningTemplateListingSchema
>

export const ListProvisioningTemplatesResponseSchema = v.partial(
  v.object({
    templates: v.intersect([
      ProvisioningTemplateListingSchema,
      v.pipe(v.any(), v.description('A list of provisioning templates')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('A token to retrieve the next set of results.')),
    ]),
  }),
)

export type ListProvisioningTemplatesResponseSchema = v.InferOutput<
  typeof ListProvisioningTemplatesResponseSchema
>

export const ListRelatedResourcesForAuditFindingResponseSchema = v.partial(
  v.object({
    relatedResources: v.intersect([
      RelatedResourcesSchema,
      v.pipe(v.any(), v.description('The related resources.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that can be used to retrieve the next set of results, or <code>null</code> for the first API call.',
        ),
      ),
    ]),
  }),
)

export type ListRelatedResourcesForAuditFindingResponseSchema = v.InferOutput<
  typeof ListRelatedResourcesForAuditFindingResponseSchema
>

export const RoleAliasesSchema = v.array(RoleAliasSchema)

export type RoleAliasesSchema = v.InferOutput<typeof RoleAliasesSchema>

export const ListRoleAliasesResponseSchema = v.partial(
  v.object({
    roleAliases: v.intersect([
      RoleAliasesSchema,
      v.pipe(v.any(), v.description('The role aliases.')),
    ]),
    nextMarker: v.intersect([
      MarkerSchema,
      v.pipe(v.any(), v.description('A marker used to get the next set of results.')),
    ]),
  }),
)

export type ListRoleAliasesResponseSchema = v.InferOutput<typeof ListRoleAliasesResponseSchema>

export const ScheduledAuditMetadataSchema = v.pipe(
  v.partial(
    v.object({
      scheduledAuditName: v.intersect([
        ScheduledAuditNameSchema,
        v.pipe(v.any(), v.description('The name of the scheduled audit.')),
      ]),
      scheduledAuditArn: v.intersect([
        ScheduledAuditArnSchema,
        v.pipe(v.any(), v.description('The ARN of the scheduled audit.')),
      ]),
      frequency: v.intersect([
        AuditFrequencySchema,
        v.pipe(v.any(), v.description('How often the scheduled audit occurs.')),
      ]),
      dayOfMonth: v.intersect([
        DayOfMonthSchema,
        v.pipe(
          v.any(),
          v.description(
            'The day of the month on which the scheduled audit is run (if the <code>frequency</code> is "MONTHLY"). If days 29-31 are specified, and the month does not have that many days, the audit takes place on the "LAST" day of the month.',
          ),
        ),
      ]),
      dayOfWeek: v.intersect([
        DayOfWeekSchema,
        v.pipe(
          v.any(),
          v.description(
            'The day of the week on which the scheduled audit is run (if the <code>frequency</code> is "WEEKLY" or "BIWEEKLY").',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the scheduled audit.'),
)

export type ScheduledAuditMetadataSchema = v.InferOutput<typeof ScheduledAuditMetadataSchema>

export const ScheduledAuditMetadataListSchema = v.array(ScheduledAuditMetadataSchema)

export type ScheduledAuditMetadataListSchema = v.InferOutput<
  typeof ScheduledAuditMetadataListSchema
>

export const ListScheduledAuditsResponseSchema = v.partial(
  v.object({
    scheduledAudits: v.intersect([
      ScheduledAuditMetadataListSchema,
      v.pipe(v.any(), v.description('The list of scheduled audits.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListScheduledAuditsResponseSchema = v.InferOutput<
  typeof ListScheduledAuditsResponseSchema
>

export const SecurityProfileIdentifierSchema = v.pipe(
  v.object({
    name: v.intersect([
      SecurityProfileNameSchema,
      v.pipe(v.any(), v.description("The name you've given to the security profile.")),
    ]),
    arn: v.intersect([
      SecurityProfileArnSchema,
      v.pipe(v.any(), v.description('The ARN of the security profile.')),
    ]),
  }),
  v.description('Identifying information for a Device Defender security profile.'),
)

export type SecurityProfileIdentifierSchema = v.InferOutput<typeof SecurityProfileIdentifierSchema>

export const SecurityProfileIdentifiersSchema = v.array(SecurityProfileIdentifierSchema)

export type SecurityProfileIdentifiersSchema = v.InferOutput<
  typeof SecurityProfileIdentifiersSchema
>

export const ListSecurityProfilesResponseSchema = v.partial(
  v.object({
    securityProfileIdentifiers: v.intersect([
      SecurityProfileIdentifiersSchema,
      v.pipe(v.any(), v.description('A list of security profile identifiers (names and ARNs).')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListSecurityProfilesResponseSchema = v.InferOutput<
  typeof ListSecurityProfilesResponseSchema
>

export const SecurityProfileTargetArnSchema = v.string()

export type SecurityProfileTargetArnSchema = v.InferOutput<typeof SecurityProfileTargetArnSchema>

export const SecurityProfileTargetSchema = v.pipe(
  v.object({
    arn: v.intersect([
      SecurityProfileTargetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the security profile.')),
    ]),
  }),
  v.description('A target to which an alert is sent when a security profile behavior is violated.'),
)

export type SecurityProfileTargetSchema = v.InferOutput<typeof SecurityProfileTargetSchema>

export const SecurityProfileTargetMappingSchema = v.pipe(
  v.partial(
    v.object({
      securityProfileIdentifier: v.intersect([
        SecurityProfileIdentifierSchema,
        v.pipe(v.any(), v.description('Information that identifies the security profile.')),
      ]),
      target: v.intersect([
        SecurityProfileTargetSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the target (thing group) associated with the security profile.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a security profile and the target associated with it.'),
)

export type SecurityProfileTargetMappingSchema = v.InferOutput<
  typeof SecurityProfileTargetMappingSchema
>

export const SecurityProfileTargetMappingsSchema = v.array(SecurityProfileTargetMappingSchema)

export type SecurityProfileTargetMappingsSchema = v.InferOutput<
  typeof SecurityProfileTargetMappingsSchema
>

export const ListSecurityProfilesForTargetResponseSchema = v.partial(
  v.object({
    securityProfileTargetMappings: v.intersect([
      SecurityProfileTargetMappingsSchema,
      v.pipe(v.any(), v.description('A list of security profiles and their associated targets.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListSecurityProfilesForTargetResponseSchema = v.InferOutput<
  typeof ListSecurityProfilesForTargetResponseSchema
>

export const StreamSummarySchema = v.pipe(
  v.partial(
    v.object({
      streamId: v.intersect([StreamIdSchema, v.pipe(v.any(), v.description('The stream ID.'))]),
      streamArn: v.intersect([StreamArnSchema, v.pipe(v.any(), v.description('The stream ARN.'))]),
      streamVersion: v.intersect([
        StreamVersionSchema,
        v.pipe(v.any(), v.description('The stream version.')),
      ]),
      description: v.intersect([
        StreamDescriptionSchema,
        v.pipe(v.any(), v.description('A description of the stream.')),
      ]),
    }),
  ),
  v.description('A summary of a stream.'),
)

export type StreamSummarySchema = v.InferOutput<typeof StreamSummarySchema>

export const StreamsSummarySchema = v.array(StreamSummarySchema)

export type StreamsSummarySchema = v.InferOutput<typeof StreamsSummarySchema>

export const ListStreamsResponseSchema = v.partial(
  v.object({
    streams: v.intersect([
      StreamsSummarySchema,
      v.pipe(v.any(), v.description('A list of streams.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('A token used to get the next set of results.')),
    ]),
  }),
)

export type ListStreamsResponseSchema = v.InferOutput<typeof ListStreamsResponseSchema>

export const TagListSchema = v.array(TagSchema)

export type TagListSchema = v.InferOutput<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The list of tags assigned to the resource.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponseSchema = v.InferOutput<
  typeof ListTagsForResourceResponseSchema
>

export const PolicyTargetSchema = v.string()

export type PolicyTargetSchema = v.InferOutput<typeof PolicyTargetSchema>

export const PolicyTargetsSchema = v.array(PolicyTargetSchema)

export type PolicyTargetsSchema = v.InferOutput<typeof PolicyTargetsSchema>

export const ListTargetsForPolicyResponseSchema = v.partial(
  v.object({
    targets: v.intersect([
      PolicyTargetsSchema,
      v.pipe(v.any(), v.description('The policy targets.')),
    ]),
    nextMarker: v.intersect([
      MarkerSchema,
      v.pipe(v.any(), v.description('A marker used to get the next set of results.')),
    ]),
  }),
)

export type ListTargetsForPolicyResponseSchema = v.InferOutput<
  typeof ListTargetsForPolicyResponseSchema
>

export const SecurityProfileTargetsSchema = v.array(SecurityProfileTargetSchema)

export type SecurityProfileTargetsSchema = v.InferOutput<typeof SecurityProfileTargetsSchema>

export const ListTargetsForSecurityProfileResponseSchema = v.partial(
  v.object({
    securityProfileTargets: v.intersect([
      SecurityProfileTargetsSchema,
      v.pipe(v.any(), v.description('The thing groups to which the security profile is attached.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListTargetsForSecurityProfileResponseSchema = v.InferOutput<
  typeof ListTargetsForSecurityProfileResponseSchema
>

export const ListThingGroupsResponseSchema = v.partial(
  v.object({
    thingGroups: v.intersect([
      ThingGroupNameAndArnListSchema,
      v.pipe(v.any(), v.description('The thing groups.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to get the next set of results. Will not be returned if operation has returned all results.',
        ),
      ),
    ]),
  }),
)

export type ListThingGroupsResponseSchema = v.InferOutput<typeof ListThingGroupsResponseSchema>

export const ListThingGroupsForThingResponseSchema = v.partial(
  v.object({
    thingGroups: v.intersect([
      ThingGroupNameAndArnListSchema,
      v.pipe(v.any(), v.description('The thing groups.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListThingGroupsForThingResponseSchema = v.InferOutput<
  typeof ListThingGroupsForThingResponseSchema
>

export const ListThingPrincipalsResponseSchema = v.pipe(
  v.partial(
    v.object({
      principals: v.intersect([
        PrincipalsSchema,
        v.pipe(v.any(), v.description('The principals associated with the thing.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output from the ListThingPrincipals operation.'),
)

export type ListThingPrincipalsResponseSchema = v.InferOutput<
  typeof ListThingPrincipalsResponseSchema
>

export const S3FileUrlSchema = v.pipe(v.string(), v.maxCodePoints(65535))

export type S3FileUrlSchema = v.InferOutput<typeof S3FileUrlSchema>

export const S3FileUrlListSchema = v.array(S3FileUrlSchema)

export type S3FileUrlListSchema = v.InferOutput<typeof S3FileUrlListSchema>

export const ReportTypeSchema = v.picklist(['ERRORS', 'RESULTS'])

export type ReportTypeSchema = v.InferOutput<typeof ReportTypeSchema>

export const ListThingRegistrationTaskReportsResponseSchema = v.partial(
  v.object({
    resourceLinks: v.intersect([
      S3FileUrlListSchema,
      v.pipe(v.any(), v.description('Links to the task resources.')),
    ]),
    reportType: v.intersect([
      ReportTypeSchema,
      v.pipe(v.any(), v.description('The type of task report.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListThingRegistrationTaskReportsResponseSchema = v.InferOutput<
  typeof ListThingRegistrationTaskReportsResponseSchema
>

export const TaskIdListSchema = v.array(TaskIdSchema)

export type TaskIdListSchema = v.InferOutput<typeof TaskIdListSchema>

export const ListThingRegistrationTasksResponseSchema = v.partial(
  v.object({
    taskIds: v.intersect([
      TaskIdListSchema,
      v.pipe(v.any(), v.description('A list of bulk thing provisioning task IDs.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListThingRegistrationTasksResponseSchema = v.InferOutput<
  typeof ListThingRegistrationTasksResponseSchema
>

export const ThingTypeDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      thingTypeName: v.intersect([
        ThingTypeNameSchema,
        v.pipe(v.any(), v.description('The name of the thing type.')),
      ]),
      thingTypeArn: v.intersect([
        ThingTypeArnSchema,
        v.pipe(v.any(), v.description('The thing type ARN.')),
      ]),
      thingTypeProperties: v.intersect([
        ThingTypePropertiesSchema,
        v.pipe(v.any(), v.description('The ThingTypeProperties for the thing type.')),
      ]),
      thingTypeMetadata: v.intersect([
        ThingTypeMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ThingTypeMetadata contains additional information about the thing type including: creation date and time, a value indicating whether the thing type is deprecated, and a date and time when it was deprecated.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The definition of the thing type, including thing type name and description.'),
)

export type ThingTypeDefinitionSchema = v.InferOutput<typeof ThingTypeDefinitionSchema>

export const ThingTypeListSchema = v.array(ThingTypeDefinitionSchema)

export type ThingTypeListSchema = v.InferOutput<typeof ThingTypeListSchema>

export const ListThingTypesResponseSchema = v.pipe(
  v.partial(
    v.object({
      thingTypes: v.intersect([
        ThingTypeListSchema,
        v.pipe(v.any(), v.description('The thing types.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. Will not be returned if operation has returned all results.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output for the ListThingTypes operation.'),
)

export type ListThingTypesResponseSchema = v.InferOutput<typeof ListThingTypesResponseSchema>

export const ThingAttributeSchema = v.pipe(
  v.partial(
    v.object({
      thingName: v.intersect([
        ThingNameSchema,
        v.pipe(v.any(), v.description('The name of the thing.')),
      ]),
      thingTypeName: v.intersect([
        ThingTypeNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the thing type, if the thing has been associated with a type.',
          ),
        ),
      ]),
      thingArn: v.intersect([ThingArnSchema, v.pipe(v.any(), v.description('The thing ARN.'))]),
      attributes: v.intersect([
        AttributesSchema,
        v.pipe(v.any(), v.description('A list of thing attributes which are name-value pairs.')),
      ]),
      version: v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('The version of the thing record in the registry.')),
      ]),
    }),
  ),
  v.description(
    'The properties of the thing, including thing name, thing type name, and a list of thing attributes.',
  ),
)

export type ThingAttributeSchema = v.InferOutput<typeof ThingAttributeSchema>

export const ThingAttributeListSchema = v.array(ThingAttributeSchema)

export type ThingAttributeListSchema = v.InferOutput<typeof ThingAttributeListSchema>

export const ListThingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      things: v.intersect([
        ThingAttributeListSchema,
        v.pipe(v.any(), v.description('The things.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to get the next set of results. Will not be returned if operation has returned all results.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output from the ListThings operation.'),
)

export type ListThingsResponseSchema = v.InferOutput<typeof ListThingsResponseSchema>

export const ListThingsInBillingGroupResponseSchema = v.partial(
  v.object({
    things: v.intersect([
      ThingNameListSchema,
      v.pipe(v.any(), v.description('A list of things in the billing group.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to get the next set of results. Will not be returned if operation has returned all results.',
        ),
      ),
    ]),
  }),
)

export type ListThingsInBillingGroupResponseSchema = v.InferOutput<
  typeof ListThingsInBillingGroupResponseSchema
>

export const ListThingsInThingGroupResponseSchema = v.partial(
  v.object({
    things: v.intersect([
      ThingNameListSchema,
      v.pipe(v.any(), v.description('The things in the specified thing group.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListThingsInThingGroupResponseSchema = v.InferOutput<
  typeof ListThingsInThingGroupResponseSchema
>

export const HttpUrlDestinationSummarySchema = v.pipe(
  v.partial(
    v.object({
      confirmationUrl: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL used to confirm ownership of or access to the HTTP topic rule destination URL.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about an HTTP URL destination.'),
)

export type HttpUrlDestinationSummarySchema = v.InferOutput<typeof HttpUrlDestinationSummarySchema>

export const VpcDestinationSummarySchema = v.pipe(
  v.partial(
    v.object({
      subnetIds: v.intersect([
        SubnetIdListSchema,
        v.pipe(v.any(), v.description('The subnet IDs of the VPC destination.')),
      ]),
      securityGroups: v.intersect([
        SecurityGroupListSchema,
        v.pipe(v.any(), v.description('The security groups of the VPC destination.')),
      ]),
      vpcId: v.intersect([VpcIdSchema, v.pipe(v.any(), v.description('The ID of the VPC.'))]),
      roleArn: v.intersect([
        AwsArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of a role that has permission to create and attach to elastic network interfaces (ENIs).',
          ),
        ),
      ]),
    }),
  ),
  v.description('The summary of a virtual private cloud (VPC) destination.'),
)

export type VpcDestinationSummarySchema = v.InferOutput<typeof VpcDestinationSummarySchema>

export const TopicRuleDestinationSummarySchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        AwsArnSchema,
        v.pipe(v.any(), v.description('The topic rule destination ARN.')),
      ]),
      status: v.intersect([
        TopicRuleDestinationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the topic rule destination. Valid values are:</p> <dl> <dt>IN_PROGRESS</dt> <dd> <p>A topic rule destination was created but has not been confirmed. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> <dt>ENABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is allowed. You can set <code>status</code> to <code>DISABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>DISABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is not allowed. You can set <code>status</code> to <code>ENABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>ERROR</dt> <dd> <p>Confirmation could not be completed, for example if the confirmation timed out. You can call <code>GetTopicRuleDestination</code> for details about the error. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> </dl>',
          ),
        ),
      ]),
      createdAt: v.intersect([
        CreatedAtDateSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the topic rule destination was created.'),
        ),
      ]),
      lastUpdatedAt: v.intersect([
        LastUpdatedAtDateSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the topic rule destination was last updated.'),
        ),
      ]),
      statusReason: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The reason the topic rule destination is in the current status.'),
        ),
      ]),
      httpUrlSummary: v.intersect([
        HttpUrlDestinationSummarySchema,
        v.pipe(v.any(), v.description('Information about the HTTP URL.')),
      ]),
      vpcDestinationSummary: v.intersect([
        VpcDestinationSummarySchema,
        v.pipe(
          v.any(),
          v.description('Information about the virtual private cloud (VPC) connection.'),
        ),
      ]),
    }),
  ),
  v.description('Information about the topic rule destination.'),
)

export type TopicRuleDestinationSummarySchema = v.InferOutput<
  typeof TopicRuleDestinationSummarySchema
>

export const TopicRuleDestinationSummariesSchema = v.array(TopicRuleDestinationSummarySchema)

export type TopicRuleDestinationSummariesSchema = v.InferOutput<
  typeof TopicRuleDestinationSummariesSchema
>

export const ListTopicRuleDestinationsResponseSchema = v.partial(
  v.object({
    destinationSummaries: v.intersect([
      TopicRuleDestinationSummariesSchema,
      v.pipe(v.any(), v.description('Information about a topic rule destination.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListTopicRuleDestinationsResponseSchema = v.InferOutput<
  typeof ListTopicRuleDestinationsResponseSchema
>

export const TopicRuleListItemSchema = v.pipe(
  v.partial(
    v.object({
      ruleArn: v.intersect([RuleArnSchema, v.pipe(v.any(), v.description('The rule ARN.'))]),
      ruleName: v.intersect([
        RuleNameSchema,
        v.pipe(v.any(), v.description('The name of the rule.')),
      ]),
      topicPattern: v.intersect([
        TopicPatternSchema,
        v.pipe(v.any(), v.description('The pattern for the topic names that apply.')),
      ]),
      createdAt: v.intersect([
        CreatedAtDateSchema,
        v.pipe(v.any(), v.description('The date and time the rule was created.')),
      ]),
      ruleDisabled: v.intersect([
        IsDisabledSchema,
        v.pipe(v.any(), v.description('Specifies whether the rule is disabled.')),
      ]),
    }),
  ),
  v.description('Describes a rule.'),
)

export type TopicRuleListItemSchema = v.InferOutput<typeof TopicRuleListItemSchema>

export const TopicRuleListSchema = v.array(TopicRuleListItemSchema)

export type TopicRuleListSchema = v.InferOutput<typeof TopicRuleListSchema>

export const ListTopicRulesResponseSchema = v.pipe(
  v.partial(
    v.object({
      rules: v.intersect([TopicRuleListSchema, v.pipe(v.any(), v.description('The rules.'))]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The output from the ListTopicRules operation.'),
)

export type ListTopicRulesResponseSchema = v.InferOutput<typeof ListTopicRulesResponseSchema>

export const LogTargetTypeSchema = v.picklist([
  'DEFAULT',
  'THING_GROUP',
  'CLIENT_ID',
  'SOURCE_IP',
  'PRINCIPAL_ID',
])

export type LogTargetTypeSchema = v.InferOutput<typeof LogTargetTypeSchema>

export const LogTargetNameSchema = v.string()

export type LogTargetNameSchema = v.InferOutput<typeof LogTargetNameSchema>

export const LogTargetSchema = v.pipe(
  v.object({
    targetType: v.intersect([
      LogTargetTypeSchema,
      v.pipe(v.any(), v.description('The target type.')),
    ]),
    targetName: v.optional(
      v.intersect([LogTargetNameSchema, v.pipe(v.any(), v.description('The target name.'))]),
    ),
  }),
  v.description('A log target.'),
)

export type LogTargetSchema = v.InferOutput<typeof LogTargetSchema>

export const LogTargetConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      logTarget: v.intersect([LogTargetSchema, v.pipe(v.any(), v.description('A log target'))]),
      logLevel: v.intersect([LogLevelSchema, v.pipe(v.any(), v.description('The logging level.'))]),
    }),
  ),
  v.description('The target configuration.'),
)

export type LogTargetConfigurationSchema = v.InferOutput<typeof LogTargetConfigurationSchema>

export const LogTargetConfigurationsSchema = v.array(LogTargetConfigurationSchema)

export type LogTargetConfigurationsSchema = v.InferOutput<typeof LogTargetConfigurationsSchema>

export const ListV2LoggingLevelsResponseSchema = v.partial(
  v.object({
    logTargetConfigurations: v.intersect([
      LogTargetConfigurationsSchema,
      v.pipe(v.any(), v.description('The logging configuration for a target.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListV2LoggingLevelsResponseSchema = v.InferOutput<
  typeof ListV2LoggingLevelsResponseSchema
>

export const ViolationEventTypeSchema = v.picklist([
  'in-alarm',
  'alarm-cleared',
  'alarm-invalidated',
])

export type ViolationEventTypeSchema = v.InferOutput<typeof ViolationEventTypeSchema>

export const ViolationEventSchema = v.pipe(
  v.partial(
    v.object({
      violationId: v.intersect([
        ViolationIdSchema,
        v.pipe(v.any(), v.description('The ID of the violation event.')),
      ]),
      thingName: v.intersect([
        DeviceDefenderThingNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the thing responsible for the violation event.'),
        ),
      ]),
      securityProfileName: v.intersect([
        SecurityProfileNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the security profile whose behavior was violated.'),
        ),
      ]),
      behavior: v.intersect([
        BehaviorSchema,
        v.pipe(v.any(), v.description('The behavior that was violated.')),
      ]),
      metricValue: v.intersect([
        MetricValueSchema,
        v.pipe(v.any(), v.description('The value of the metric (the measurement).')),
      ]),
      violationEventAdditionalInfo: v.intersect([
        ViolationEventAdditionalInfoSchema,
        v.pipe(v.any(), v.description(' The details of a violation event. ')),
      ]),
      violationEventType: v.intersect([
        ViolationEventTypeSchema,
        v.pipe(v.any(), v.description('The type of violation event.')),
      ]),
      verificationState: v.intersect([
        VerificationStateSchema,
        v.pipe(v.any(), v.description('The verification state of the violation (detect alarm).')),
      ]),
      verificationStateDescription: v.intersect([
        VerificationStateDescriptionSchema,
        v.pipe(
          v.any(),
          v.description('The description of the verification state of the violation.'),
        ),
      ]),
      violationEventTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the violation event occurred.')),
      ]),
    }),
  ),
  v.description('Information about a Device Defender security profile behavior violation.'),
)

export type ViolationEventSchema = v.InferOutput<typeof ViolationEventSchema>

export const ViolationEventsSchema = v.array(ViolationEventSchema)

export type ViolationEventsSchema = v.InferOutput<typeof ViolationEventsSchema>

export const ListViolationEventsResponseSchema = v.partial(
  v.object({
    violationEvents: v.intersect([
      ViolationEventsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The security profile violation alerts issued for this account during the given time period, potentially filtered by security profile, behavior violated, or thing (device) violating.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListViolationEventsResponseSchema = v.InferOutput<
  typeof ListViolationEventsResponseSchema
>

export const PutVerificationStateOnViolationResponseSchema = v.partial(v.object({}))

export type PutVerificationStateOnViolationResponseSchema = v.InferOutput<
  typeof PutVerificationStateOnViolationResponseSchema
>

export const RegisterCACertificateResponseSchema = v.pipe(
  v.partial(
    v.object({
      certificateArn: v.intersect([
        CertificateArnSchema,
        v.pipe(v.any(), v.description('The CA certificate ARN.')),
      ]),
      certificateId: v.intersect([
        CertificateIdSchema,
        v.pipe(v.any(), v.description('The CA certificate identifier.')),
      ]),
    }),
  ),
  v.description('The output from the RegisterCACertificateResponse operation.'),
)

export type RegisterCACertificateResponseSchema = v.InferOutput<
  typeof RegisterCACertificateResponseSchema
>

export const RegistrationCodeValidationExceptionSchema = v.any()

export type RegistrationCodeValidationExceptionSchema = v.InferOutput<
  typeof RegistrationCodeValidationExceptionSchema
>

export const RegisterCertificateResponseSchema = v.pipe(
  v.partial(
    v.object({
      certificateArn: v.intersect([
        CertificateArnSchema,
        v.pipe(v.any(), v.description('The certificate ARN.')),
      ]),
      certificateId: v.intersect([
        CertificateIdSchema,
        v.pipe(v.any(), v.description('The certificate identifier.')),
      ]),
    }),
  ),
  v.description('The output from the RegisterCertificate operation.'),
)

export type RegisterCertificateResponseSchema = v.InferOutput<
  typeof RegisterCertificateResponseSchema
>

export const CertificateConflictExceptionSchema = v.any()

export type CertificateConflictExceptionSchema = v.InferOutput<
  typeof CertificateConflictExceptionSchema
>

export const RegisterCertificateWithoutCAResponseSchema = v.partial(
  v.object({
    certificateArn: v.intersect([
      CertificateArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the registered certificate.'),
      ),
    ]),
    certificateId: v.intersect([
      CertificateIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the registered certificate. (The last part of the certificate ARN contains the certificate ID.',
        ),
      ),
    ]),
  }),
)

export type RegisterCertificateWithoutCAResponseSchema = v.InferOutput<
  typeof RegisterCertificateWithoutCAResponseSchema
>

export const ResourceArnSchema = v.string()

export type ResourceArnSchema = v.InferOutput<typeof ResourceArnSchema>

export const ResourceArnsSchema = v.record(v.string(), ResourceArnSchema)

export type ResourceArnsSchema = v.InferOutput<typeof ResourceArnsSchema>

export const RegisterThingResponseSchema = v.partial(
  v.object({
    certificatePem: v.intersect([
      CertificatePemSchema,
      v.pipe(v.any(), v.description('The certificate data, in PEM format.')),
    ]),
    resourceArns: v.intersect([
      ResourceArnsSchema,
      v.pipe(v.any(), v.description('ARNs for the generated resources.')),
    ]),
  }),
)

export type RegisterThingResponseSchema = v.InferOutput<typeof RegisterThingResponseSchema>

export const ResourceRegistrationFailureExceptionSchema = v.any()

export type ResourceRegistrationFailureExceptionSchema = v.InferOutput<
  typeof ResourceRegistrationFailureExceptionSchema
>

export const RemoveThingFromBillingGroupResponseSchema = v.partial(v.object({}))

export type RemoveThingFromBillingGroupResponseSchema = v.InferOutput<
  typeof RemoveThingFromBillingGroupResponseSchema
>

export const RemoveThingFromThingGroupResponseSchema = v.partial(v.object({}))

export type RemoveThingFromThingGroupResponseSchema = v.InferOutput<
  typeof RemoveThingFromThingGroupResponseSchema
>

export const ThingGroupNameListSchema = v.array(ThingGroupNameSchema)

export type ThingGroupNameListSchema = v.InferOutput<typeof ThingGroupNameListSchema>

export const JsonDocumentSchema = v.string()

export type JsonDocumentSchema = v.InferOutput<typeof JsonDocumentSchema>

export const ConnectivityTimestampSchema = v.pipe(v.number(), v.integer())

export type ConnectivityTimestampSchema = v.InferOutput<typeof ConnectivityTimestampSchema>

export const DisconnectReasonSchema = v.string()

export type DisconnectReasonSchema = v.InferOutput<typeof DisconnectReasonSchema>

export const ThingConnectivitySchema = v.pipe(
  v.partial(
    v.object({
      connected: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'True if the thing is connected to the Amazon Web Services IoT Core service; false if it is not connected.',
          ),
        ),
      ]),
      timestamp: v.intersect([
        ConnectivityTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The epoch time (in milliseconds) when the thing last connected or disconnected. If the thing has been disconnected for approximately an hour, the time value might be missing.',
          ),
        ),
      ]),
      disconnectReason: v.intersect([
        DisconnectReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reason why the client is disconnected. If the thing has been disconnected for approximately an hour, the <code>disconnectReason</code> value might be missing.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The connectivity status of the thing.'),
)

export type ThingConnectivitySchema = v.InferOutput<typeof ThingConnectivitySchema>

export const ThingDocumentSchema = v.pipe(
  v.partial(
    v.object({
      thingName: v.intersect([ThingNameSchema, v.pipe(v.any(), v.description('The thing name.'))]),
      thingId: v.intersect([ThingIdSchema, v.pipe(v.any(), v.description('The thing ID.'))]),
      thingTypeName: v.intersect([
        ThingTypeNameSchema,
        v.pipe(v.any(), v.description('The thing type name.')),
      ]),
      thingGroupNames: v.intersect([
        ThingGroupNameListSchema,
        v.pipe(v.any(), v.description('Thing group names.')),
      ]),
      attributes: v.intersect([
        AttributesSchema,
        v.pipe(v.any(), v.description('The attributes.')),
      ]),
      shadow: v.intersect([
        JsonDocumentSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unnamed shadow and named shadow.</p> <p>For more information about shadows, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html">IoT Device Shadow service.</a> </p>',
          ),
        ),
      ]),
      deviceDefender: v.intersect([
        JsonDocumentSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Contains Device Defender data.</p> <p>For more information about Device Defender, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/device-defender.html">Device Defender</a>. </p>',
          ),
        ),
      ]),
      connectivity: v.intersect([
        ThingConnectivitySchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the thing is connected to the Amazon Web Services IoT Core service.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The thing search index document.'),
)

export type ThingDocumentSchema = v.InferOutput<typeof ThingDocumentSchema>

export const ThingDocumentListSchema = v.array(ThingDocumentSchema)

export type ThingDocumentListSchema = v.InferOutput<typeof ThingDocumentListSchema>

export const ThingGroupDocumentSchema = v.pipe(
  v.partial(
    v.object({
      thingGroupName: v.intersect([
        ThingGroupNameSchema,
        v.pipe(v.any(), v.description('The thing group name.')),
      ]),
      thingGroupId: v.intersect([
        ThingGroupIdSchema,
        v.pipe(v.any(), v.description('The thing group ID.')),
      ]),
      thingGroupDescription: v.intersect([
        ThingGroupDescriptionSchema,
        v.pipe(v.any(), v.description('The thing group description.')),
      ]),
      attributes: v.intersect([
        AttributesSchema,
        v.pipe(v.any(), v.description('The thing group attributes.')),
      ]),
      parentGroupNames: v.intersect([
        ThingGroupNameListSchema,
        v.pipe(v.any(), v.description('Parent group names.')),
      ]),
    }),
  ),
  v.description('The thing group search index document.'),
)

export type ThingGroupDocumentSchema = v.InferOutput<typeof ThingGroupDocumentSchema>

export const ThingGroupDocumentListSchema = v.array(ThingGroupDocumentSchema)

export type ThingGroupDocumentListSchema = v.InferOutput<typeof ThingGroupDocumentListSchema>

export const SearchIndexResponseSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
        ),
      ),
    ]),
    things: v.intersect([
      ThingDocumentListSchema,
      v.pipe(v.any(), v.description('The things that match the search query.')),
    ]),
    thingGroups: v.intersect([
      ThingGroupDocumentListSchema,
      v.pipe(v.any(), v.description('The thing groups that match the search query.')),
    ]),
  }),
)

export type SearchIndexResponseSchema = v.InferOutput<typeof SearchIndexResponseSchema>

export const SetDefaultAuthorizerResponseSchema = v.partial(
  v.object({
    authorizerName: v.intersect([
      AuthorizerNameSchema,
      v.pipe(v.any(), v.description('The authorizer name.')),
    ]),
    authorizerArn: v.intersect([
      AuthorizerArnSchema,
      v.pipe(v.any(), v.description('The authorizer ARN.')),
    ]),
  }),
)

export type SetDefaultAuthorizerResponseSchema = v.InferOutput<
  typeof SetDefaultAuthorizerResponseSchema
>

export const StartAuditMitigationActionsTaskResponseSchema = v.partial(
  v.object({
    taskId: v.intersect([
      MitigationActionsTaskIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the audit mitigation task. This matches the <code>taskId</code> that you specified in the request.',
        ),
      ),
    ]),
  }),
)

export type StartAuditMitigationActionsTaskResponseSchema = v.InferOutput<
  typeof StartAuditMitigationActionsTaskResponseSchema
>

export const TaskAlreadyExistsExceptionSchema = v.any()

export type TaskAlreadyExistsExceptionSchema = v.InferOutput<
  typeof TaskAlreadyExistsExceptionSchema
>

export const StartDetectMitigationActionsTaskResponseSchema = v.partial(
  v.object({
    taskId: v.intersect([
      MitigationActionsTaskIdSchema,
      v.pipe(v.any(), v.description(' The unique identifier of the task. ')),
    ]),
  }),
)

export type StartDetectMitigationActionsTaskResponseSchema = v.InferOutput<
  typeof StartDetectMitigationActionsTaskResponseSchema
>

export const StartOnDemandAuditTaskResponseSchema = v.partial(
  v.object({
    taskId: v.intersect([
      AuditTaskIdSchema,
      v.pipe(v.any(), v.description('The ID of the on-demand audit you started.')),
    ]),
  }),
)

export type StartOnDemandAuditTaskResponseSchema = v.InferOutput<
  typeof StartOnDemandAuditTaskResponseSchema
>

export const StartThingRegistrationTaskResponseSchema = v.partial(
  v.object({
    taskId: v.intersect([
      TaskIdSchema,
      v.pipe(v.any(), v.description('The bulk thing provisioning task ID.')),
    ]),
  }),
)

export type StartThingRegistrationTaskResponseSchema = v.InferOutput<
  typeof StartThingRegistrationTaskResponseSchema
>

export const StopThingRegistrationTaskResponseSchema = v.partial(v.object({}))

export type StopThingRegistrationTaskResponseSchema = v.InferOutput<
  typeof StopThingRegistrationTaskResponseSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponseSchema = v.InferOutput<typeof TagResourceResponseSchema>

export const ActionTypeSchema = v.picklist(['PUBLISH', 'SUBSCRIBE', 'RECEIVE', 'CONNECT'])

export type ActionTypeSchema = v.InferOutput<typeof ActionTypeSchema>

export const ResourceSchema = v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(2048))

export type ResourceSchema = v.InferOutput<typeof ResourceSchema>

export const ResourcesSchema = v.array(ResourceSchema)

export type ResourcesSchema = v.InferOutput<typeof ResourcesSchema>

export const AuthInfoSchema = v.pipe(
  v.object({
    actionType: v.optional(
      v.intersect([
        ActionTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of action for which the principal is being authorized.'),
        ),
      ]),
    ),
    resources: v.intersect([
      ResourcesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The resources for which the principal is being authorized to perform the specified action.',
        ),
      ),
    ]),
  }),
  v.description('A collection of authorization information.'),
)

export type AuthInfoSchema = v.InferOutput<typeof AuthInfoSchema>

export const AllowedSchema = v.pipe(
  v.partial(
    v.object({
      policies: v.intersect([
        PoliciesSchema,
        v.pipe(v.any(), v.description('A list of policies that allowed the authentication.')),
      ]),
    }),
  ),
  v.description('Contains information that allowed the authorization.'),
)

export type AllowedSchema = v.InferOutput<typeof AllowedSchema>

export const ImplicitDenySchema = v.pipe(
  v.partial(
    v.object({
      policies: v.intersect([
        PoliciesSchema,
        v.pipe(
          v.any(),
          v.description(
            "Policies that don't contain a matching allow or deny statement for the specified action on the specified resource. ",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Information that implicitly denies authorization. When policy doesn't explicitly deny or allow an action on a resource it is considered an implicit deny.",
  ),
)

export type ImplicitDenySchema = v.InferOutput<typeof ImplicitDenySchema>

export const ExplicitDenySchema = v.pipe(
  v.partial(
    v.object({
      policies: v.intersect([
        PoliciesSchema,
        v.pipe(v.any(), v.description('The policies that denied the authorization.')),
      ]),
    }),
  ),
  v.description('Information that explicitly denies authorization.'),
)

export type ExplicitDenySchema = v.InferOutput<typeof ExplicitDenySchema>

export const DeniedSchema = v.pipe(
  v.partial(
    v.object({
      implicitDeny: v.intersect([
        ImplicitDenySchema,
        v.pipe(
          v.any(),
          v.description(
            "Information that implicitly denies the authorization. When a policy doesn't explicitly deny or allow an action on a resource it is considered an implicit deny.",
          ),
        ),
      ]),
      explicitDeny: v.intersect([
        ExplicitDenySchema,
        v.pipe(v.any(), v.description('Information that explicitly denies the authorization. ')),
      ]),
    }),
  ),
  v.description('Contains information that denied the authorization.'),
)

export type DeniedSchema = v.InferOutput<typeof DeniedSchema>

export const AuthDecisionSchema = v.picklist(['ALLOWED', 'EXPLICIT_DENY', 'IMPLICIT_DENY'])

export type AuthDecisionSchema = v.InferOutput<typeof AuthDecisionSchema>

export const MissingContextValueSchema = v.string()

export type MissingContextValueSchema = v.InferOutput<typeof MissingContextValueSchema>

export const MissingContextValuesSchema = v.array(MissingContextValueSchema)

export type MissingContextValuesSchema = v.InferOutput<typeof MissingContextValuesSchema>

export const AuthResultSchema = v.pipe(
  v.partial(
    v.object({
      authInfo: v.intersect([
        AuthInfoSchema,
        v.pipe(v.any(), v.description('Authorization information.')),
      ]),
      allowed: v.intersect([
        AllowedSchema,
        v.pipe(
          v.any(),
          v.description('The policies and statements that allowed the specified action.'),
        ),
      ]),
      denied: v.intersect([
        DeniedSchema,
        v.pipe(
          v.any(),
          v.description('The policies and statements that denied the specified action.'),
        ),
      ]),
      authDecision: v.intersect([
        AuthDecisionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The final authorization decision of this scenario. Multiple statements are taken into account when determining the authorization decision. An explicit deny statement can override multiple allow statements.',
          ),
        ),
      ]),
      missingContextValues: v.intersect([
        MissingContextValuesSchema,
        v.pipe(
          v.any(),
          v.description('Contains any missing context values found while evaluating policy.'),
        ),
      ]),
    }),
  ),
  v.description('The authorizer result.'),
)

export type AuthResultSchema = v.InferOutput<typeof AuthResultSchema>

export const AuthResultsSchema = v.array(AuthResultSchema)

export type AuthResultsSchema = v.InferOutput<typeof AuthResultsSchema>

export const TestAuthorizationResponseSchema = v.partial(
  v.object({
    authResults: v.intersect([
      AuthResultsSchema,
      v.pipe(v.any(), v.description('The authentication results.')),
    ]),
  }),
)

export type TestAuthorizationResponseSchema = v.InferOutput<typeof TestAuthorizationResponseSchema>

export const IsAuthenticatedSchema = v.boolean()

export type IsAuthenticatedSchema = v.InferOutput<typeof IsAuthenticatedSchema>

export const PrincipalIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type PrincipalIdSchema = v.InferOutput<typeof PrincipalIdSchema>

export const PolicyDocumentsSchema = v.array(PolicyDocumentSchema)

export type PolicyDocumentsSchema = v.InferOutput<typeof PolicyDocumentsSchema>

export const SecondsSchema = v.pipe(v.number(), v.integer())

export type SecondsSchema = v.InferOutput<typeof SecondsSchema>

export const TestInvokeAuthorizerResponseSchema = v.partial(
  v.object({
    isAuthenticated: v.intersect([
      IsAuthenticatedSchema,
      v.pipe(v.any(), v.description('True if the token is authenticated, otherwise false.')),
    ]),
    principalId: v.intersect([
      PrincipalIdSchema,
      v.pipe(v.any(), v.description('The principal ID.')),
    ]),
    policyDocuments: v.intersect([
      PolicyDocumentsSchema,
      v.pipe(v.any(), v.description('IAM policy documents.')),
    ]),
    refreshAfterInSeconds: v.intersect([
      SecondsSchema,
      v.pipe(
        v.any(),
        v.description('The number of seconds after which the temporary credentials are refreshed.'),
      ),
    ]),
    disconnectAfterInSeconds: v.intersect([
      SecondsSchema,
      v.pipe(
        v.any(),
        v.description('The number of seconds after which the connection is terminated.'),
      ),
    ]),
  }),
)

export type TestInvokeAuthorizerResponseSchema = v.InferOutput<
  typeof TestInvokeAuthorizerResponseSchema
>

export const HttpHeaderValueSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(8192),
)

export type HttpHeaderValueSchema = v.InferOutput<typeof HttpHeaderValueSchema>

export const HttpHeadersSchema = v.record(v.string(), HttpHeaderValueSchema)

export type HttpHeadersSchema = v.InferOutput<typeof HttpHeadersSchema>

export const HttpQueryStringSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(4096),
)

export type HttpQueryStringSchema = v.InferOutput<typeof HttpQueryStringSchema>

export const MqttUsernameSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(65535),
)

export type MqttUsernameSchema = v.InferOutput<typeof MqttUsernameSchema>

export const MqttPasswordSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535))

export type MqttPasswordSchema = v.InferOutput<typeof MqttPasswordSchema>

export const MqttClientIdSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(65535),
)

export type MqttClientIdSchema = v.InferOutput<typeof MqttClientIdSchema>

export const ServerNameSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(253),
)

export type ServerNameSchema = v.InferOutput<typeof ServerNameSchema>

export const InvalidResponseExceptionSchema = v.any()

export type InvalidResponseExceptionSchema = v.InferOutput<typeof InvalidResponseExceptionSchema>

export const TransferCertificateResponseSchema = v.pipe(
  v.partial(
    v.object({
      transferredCertificateArn: v.intersect([
        CertificateArnSchema,
        v.pipe(v.any(), v.description('The ARN of the certificate.')),
      ]),
    }),
  ),
  v.description('The output from the TransferCertificate operation.'),
)

export type TransferCertificateResponseSchema = v.InferOutput<
  typeof TransferCertificateResponseSchema
>

export const TransferConflictExceptionSchema = v.any()

export type TransferConflictExceptionSchema = v.InferOutput<typeof TransferConflictExceptionSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponseSchema = v.InferOutput<typeof UntagResourceResponseSchema>

export const UpdateAccountAuditConfigurationResponseSchema = v.partial(v.object({}))

export type UpdateAccountAuditConfigurationResponseSchema = v.InferOutput<
  typeof UpdateAccountAuditConfigurationResponseSchema
>

export const UpdateAuditSuppressionResponseSchema = v.partial(v.object({}))

export type UpdateAuditSuppressionResponseSchema = v.InferOutput<
  typeof UpdateAuditSuppressionResponseSchema
>

export const UpdateAuthorizerResponseSchema = v.partial(
  v.object({
    authorizerName: v.intersect([
      AuthorizerNameSchema,
      v.pipe(v.any(), v.description('The authorizer name.')),
    ]),
    authorizerArn: v.intersect([
      AuthorizerArnSchema,
      v.pipe(v.any(), v.description('The authorizer ARN.')),
    ]),
  }),
)

export type UpdateAuthorizerResponseSchema = v.InferOutput<typeof UpdateAuthorizerResponseSchema>

export const UpdateBillingGroupResponseSchema = v.partial(
  v.object({
    version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The latest version of the billing group.')),
    ]),
  }),
)

export type UpdateBillingGroupResponseSchema = v.InferOutput<
  typeof UpdateBillingGroupResponseSchema
>

export const UpdateCustomMetricResponseSchema = v.partial(
  v.object({
    metricName: v.intersect([
      MetricNameSchema,
      v.pipe(v.any(), v.description(' The name of the custom metric. ')),
    ]),
    metricArn: v.intersect([
      CustomMetricArnSchema,
      v.pipe(v.any(), v.description(' The Amazon Resource Number (ARN) of the custom metric. ')),
    ]),
    metricType: v.intersect([
      CustomMetricTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a single metric value as an input, but while submitting the metrics value in the DeviceMetrics report, it must be passed as an array with a single value.</p> </important>',
        ),
      ),
    ]),
    displayName: v.intersect([
      CustomMetricDisplayNameSchema,
      v.pipe(v.any(), v.description(' A friendly name in the console for the custom metric ')),
    ]),
    creationDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(' The creation date of the custom metric in milliseconds since epoch. '),
      ),
    ]),
    lastModifiedDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The time the custom metric was last modified in milliseconds since epoch. ',
        ),
      ),
    ]),
  }),
)

export type UpdateCustomMetricResponseSchema = v.InferOutput<
  typeof UpdateCustomMetricResponseSchema
>

export const UpdateDimensionResponseSchema = v.partial(
  v.object({
    name: v.intersect([
      DimensionNameSchema,
      v.pipe(v.any(), v.description('A unique identifier for the dimension.')),
    ]),
    arn: v.intersect([
      DimensionArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN)of the created dimension.')),
    ]),
    type: v.intersect([
      DimensionTypeSchema,
      v.pipe(v.any(), v.description('The type of the dimension.')),
    ]),
    stringValues: v.intersect([
      DimensionStringValuesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value or list of values used to scope the dimension. For example, for topic filters, this is the pattern used to match the MQTT topic name.',
        ),
      ),
    ]),
    creationDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in milliseconds since epoch, when the dimension was initially created.',
        ),
      ),
    ]),
    lastModifiedDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time, in milliseconds since epoch, when the dimension was most recently updated.',
        ),
      ),
    ]),
  }),
)

export type UpdateDimensionResponseSchema = v.InferOutput<typeof UpdateDimensionResponseSchema>

export const UpdateDomainConfigurationResponseSchema = v.partial(
  v.object({
    domainConfigurationName: v.intersect([
      ReservedDomainConfigurationNameSchema,
      v.pipe(v.any(), v.description('The name of the domain configuration that was updated.')),
    ]),
    domainConfigurationArn: v.intersect([
      DomainConfigurationArnSchema,
      v.pipe(v.any(), v.description('The ARN of the domain configuration that was updated.')),
    ]),
  }),
)

export type UpdateDomainConfigurationResponseSchema = v.InferOutput<
  typeof UpdateDomainConfigurationResponseSchema
>

export const UpdateDynamicThingGroupResponseSchema = v.partial(
  v.object({
    version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The dynamic thing group version.')),
    ]),
  }),
)

export type UpdateDynamicThingGroupResponseSchema = v.InferOutput<
  typeof UpdateDynamicThingGroupResponseSchema
>

export const UpdateEventConfigurationsResponseSchema = v.partial(v.object({}))

export type UpdateEventConfigurationsResponseSchema = v.InferOutput<
  typeof UpdateEventConfigurationsResponseSchema
>

export const UpdateIndexingConfigurationResponseSchema = v.partial(v.object({}))

export type UpdateIndexingConfigurationResponseSchema = v.InferOutput<
  typeof UpdateIndexingConfigurationResponseSchema
>

export const UpdateMitigationActionResponseSchema = v.partial(
  v.object({
    actionArn: v.intersect([
      MitigationActionArnSchema,
      v.pipe(v.any(), v.description('The ARN for the new mitigation action.')),
    ]),
    actionId: v.intersect([
      MitigationActionIdSchema,
      v.pipe(v.any(), v.description('A unique identifier for the mitigation action.')),
    ]),
  }),
)

export type UpdateMitigationActionResponseSchema = v.InferOutput<
  typeof UpdateMitigationActionResponseSchema
>

export const UpdateProvisioningTemplateResponseSchema = v.partial(v.object({}))

export type UpdateProvisioningTemplateResponseSchema = v.InferOutput<
  typeof UpdateProvisioningTemplateResponseSchema
>

export const UpdateRoleAliasResponseSchema = v.partial(
  v.object({
    roleAlias: v.intersect([RoleAliasSchema, v.pipe(v.any(), v.description('The role alias.'))]),
    roleAliasArn: v.intersect([
      RoleAliasArnSchema,
      v.pipe(v.any(), v.description('The role alias ARN.')),
    ]),
  }),
)

export type UpdateRoleAliasResponseSchema = v.InferOutput<typeof UpdateRoleAliasResponseSchema>

export const UpdateScheduledAuditResponseSchema = v.partial(
  v.object({
    scheduledAuditArn: v.intersect([
      ScheduledAuditArnSchema,
      v.pipe(v.any(), v.description('The ARN of the scheduled audit.')),
    ]),
  }),
)

export type UpdateScheduledAuditResponseSchema = v.InferOutput<
  typeof UpdateScheduledAuditResponseSchema
>

export const UpdateSecurityProfileResponseSchema = v.partial(
  v.object({
    securityProfileName: v.intersect([
      SecurityProfileNameSchema,
      v.pipe(v.any(), v.description('The name of the security profile that was updated.')),
    ]),
    securityProfileArn: v.intersect([
      SecurityProfileArnSchema,
      v.pipe(v.any(), v.description('The ARN of the security profile that was updated.')),
    ]),
    securityProfileDescription: v.intersect([
      SecurityProfileDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the security profile.')),
    ]),
    behaviors: v.intersect([
      BehaviorsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
        ),
      ),
    ]),
    alertTargets: v.intersect([
      AlertTargetsSchema,
      v.pipe(
        v.any(),
        v.description('Where the alerts are sent. (Alerts are always sent to the console.)'),
      ),
    ]),
    additionalMetricsToRetain: v.intersect([
      AdditionalMetricsToRetainListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p> <i>Please use <a>UpdateSecurityProfileResponse$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the security profile's <code>behaviors</code>, but it is also retained for any metric specified here.</p>Use additionalMetricsToRetainV2.",
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    additionalMetricsToRetainV2: v.intersect([
      AdditionalMetricsToRetainV2ListSchema,
      v.pipe(
        v.any(),
        v.description(
          "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's behaviors, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
        ),
      ),
    ]),
    version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The updated version of the security profile.')),
    ]),
    creationDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time the security profile was created.')),
    ]),
    lastModifiedDate: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time the security profile was last modified.')),
    ]),
  }),
)

export type UpdateSecurityProfileResponseSchema = v.InferOutput<
  typeof UpdateSecurityProfileResponseSchema
>

export const UpdateStreamResponseSchema = v.partial(
  v.object({
    streamId: v.intersect([StreamIdSchema, v.pipe(v.any(), v.description('The stream ID.'))]),
    streamArn: v.intersect([StreamArnSchema, v.pipe(v.any(), v.description('The stream ARN.'))]),
    description: v.intersect([
      StreamDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the stream.')),
    ]),
    streamVersion: v.intersect([
      StreamVersionSchema,
      v.pipe(v.any(), v.description('The stream version.')),
    ]),
  }),
)

export type UpdateStreamResponseSchema = v.InferOutput<typeof UpdateStreamResponseSchema>

export const UpdateThingResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The output from the UpdateThing operation.'),
)

export type UpdateThingResponseSchema = v.InferOutput<typeof UpdateThingResponseSchema>

export const UpdateThingGroupResponseSchema = v.partial(
  v.object({
    version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the updated thing group.')),
    ]),
  }),
)

export type UpdateThingGroupResponseSchema = v.InferOutput<typeof UpdateThingGroupResponseSchema>

export const UpdateThingGroupsForThingResponseSchema = v.partial(v.object({}))

export type UpdateThingGroupsForThingResponseSchema = v.InferOutput<
  typeof UpdateThingGroupsForThingResponseSchema
>

export const UpdateTopicRuleDestinationResponseSchema = v.partial(v.object({}))

export type UpdateTopicRuleDestinationResponseSchema = v.InferOutput<
  typeof UpdateTopicRuleDestinationResponseSchema
>

export const ValidSchema = v.boolean()

export type ValidSchema = v.InferOutput<typeof ValidSchema>

export const ValidationErrorSchema = v.pipe(
  v.partial(
    v.object({
      errorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(v.any(), v.description('The description of an error found in the behaviors.')),
      ]),
    }),
  ),
  v.description('Information about an error found in a behavior specification.'),
)

export type ValidationErrorSchema = v.InferOutput<typeof ValidationErrorSchema>

export const ValidationErrorsSchema = v.array(ValidationErrorSchema)

export type ValidationErrorsSchema = v.InferOutput<typeof ValidationErrorsSchema>

export const ValidateSecurityProfileBehaviorsResponseSchema = v.partial(
  v.object({
    valid: v.intersect([
      ValidSchema,
      v.pipe(v.any(), v.description('True if the behaviors were valid.')),
    ]),
    validationErrors: v.intersect([
      ValidationErrorsSchema,
      v.pipe(v.any(), v.description('The list of any errors found in the behaviors.')),
    ]),
  }),
)

export type ValidateSecurityProfileBehaviorsResponseSchema = v.InferOutput<
  typeof ValidateSecurityProfileBehaviorsResponseSchema
>

export const SetAsActiveSchema = v.boolean()

export type SetAsActiveSchema = v.InferOutput<typeof SetAsActiveSchema>

export const AcceptCertificateTransferRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the AcceptCertificateTransfer operation.'),
)

export type AcceptCertificateTransferRequestSchema = v.InferOutput<
  typeof AcceptCertificateTransferRequestSchema
>

export const AddThingToBillingGroupRequestSchema = v.partial(
  v.object({
    billingGroupName: v.intersect([
      BillingGroupNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the billing group.</p> <note> <p>This call is asynchronous. It might take several seconds for the detachment to propagate.</p> </note>',
        ),
      ),
    ]),
    billingGroupArn: v.intersect([
      BillingGroupArnSchema,
      v.pipe(v.any(), v.description('The ARN of the billing group.')),
    ]),
    thingName: v.intersect([
      ThingNameSchema,
      v.pipe(v.any(), v.description('The name of the thing to be added to the billing group.')),
    ]),
    thingArn: v.intersect([
      ThingArnSchema,
      v.pipe(v.any(), v.description('The ARN of the thing to be added to the billing group.')),
    ]),
  }),
)

export type AddThingToBillingGroupRequestSchema = v.InferOutput<
  typeof AddThingToBillingGroupRequestSchema
>

export const OverrideDynamicGroupsSchema = v.boolean()

export type OverrideDynamicGroupsSchema = v.InferOutput<typeof OverrideDynamicGroupsSchema>

export const AddThingToThingGroupRequestSchema = v.partial(
  v.object({
    thingGroupName: v.intersect([
      ThingGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the group to which you are adding a thing.')),
    ]),
    thingGroupArn: v.intersect([
      ThingGroupArnSchema,
      v.pipe(v.any(), v.description('The ARN of the group to which you are adding a thing.')),
    ]),
    thingName: v.intersect([
      ThingNameSchema,
      v.pipe(v.any(), v.description('The name of the thing to add to a group.')),
    ]),
    thingArn: v.intersect([
      ThingArnSchema,
      v.pipe(v.any(), v.description('The ARN of the thing to add to a group.')),
    ]),
    overrideDynamicGroups: v.intersect([
      OverrideDynamicGroupsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
        ),
      ),
    ]),
  }),
)

export type AddThingToThingGroupRequestSchema = v.InferOutput<
  typeof AddThingToThingGroupRequestSchema
>

export const AlertTargetTypeSchema = v.pipe(
  v.literal('SNS'),
  v.description('The type of alert target: one of "SNS".'),
)

export type AlertTargetTypeSchema = v.InferOutput<typeof AlertTargetTypeSchema>

export const AllowAutoRegistrationSchema = v.boolean()

export type AllowAutoRegistrationSchema = v.InferOutput<typeof AllowAutoRegistrationSchema>

export const AscendingOrderSchema = v.boolean()

export type AscendingOrderSchema = v.InferOutput<typeof AscendingOrderSchema>

export const AssociateTargetsWithJobRequestSchema = v.object({
  targets: v.intersect([
    JobTargetsSchema,
    v.pipe(
      v.any(),
      v.description('A list of thing group ARNs that define the targets of the job.'),
    ),
  ]),
  comment: v.optional(
    v.intersect([
      CommentSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional comment string describing why the job was associated with the targets.',
        ),
      ),
    ]),
  ),
})

export type AssociateTargetsWithJobRequestSchema = v.InferOutput<
  typeof AssociateTargetsWithJobRequestSchema
>

export const AttachPolicyRequestSchema = v.object({
  target: v.intersect([
    PolicyTargetSchema,
    v.pipe(
      v.any(),
      v.description(
        'The <a href="https://docs.aws.amazon.com/iot/latest/developerguide/security-iam.html">identity</a> to which the policy is attached. For example, a thing group or a certificate.',
      ),
    ),
  ]),
})

export type AttachPolicyRequestSchema = v.InferOutput<typeof AttachPolicyRequestSchema>

export const PrincipalSchema = v.string()

export type PrincipalSchema = v.InferOutput<typeof PrincipalSchema>

export const AttachPrincipalPolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the AttachPrincipalPolicy operation.'),
)

export type AttachPrincipalPolicyRequestSchema = v.InferOutput<
  typeof AttachPrincipalPolicyRequestSchema
>

export const AttachSecurityProfileRequestSchema = v.partial(v.object({}))

export type AttachSecurityProfileRequestSchema = v.InferOutput<
  typeof AttachSecurityProfileRequestSchema
>

export const AttachThingPrincipalRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the AttachThingPrincipal operation.'),
)

export type AttachThingPrincipalRequestSchema = v.InferOutput<
  typeof AttachThingPrincipalRequestSchema
>

export const AttributeKeySchema = v.string()

export type AttributeKeySchema = v.InferOutput<typeof AttributeKeySchema>

export const AuditNotificationTypeSchema = v.literal('SNS')

export type AuditNotificationTypeSchema = v.InferOutput<typeof AuditNotificationTypeSchema>

export const AuthInfosSchema = v.pipe(v.array(AuthInfoSchema), v.minLength(1), v.maxLength(10))

export type AuthInfosSchema = v.InferOutput<typeof AuthInfosSchema>

export const AwsJobAbortConfigSchema = v.pipe(
  v.object({
    abortCriteriaList: v.intersect([
      AwsJobAbortCriteriaListSchema,
      v.pipe(
        v.any(),
        v.description('The list of criteria that determine when and how to abort the job.'),
      ),
    ]),
  }),
  v.description('The criteria that determine when and how a job abort takes place.'),
)

export type AwsJobAbortConfigSchema = v.InferOutput<typeof AwsJobAbortConfigSchema>

export const AwsJobTimeoutConfigSchema = v.pipe(
  v.partial(
    v.object({
      inProgressTimeoutInMinutes: v.intersect([
        AwsJobTimeoutInProgressTimeoutInMinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
  ),
)

export type AwsJobTimeoutConfigSchema = v.InferOutput<typeof AwsJobTimeoutConfigSchema>

export const BehaviorCriteriaTypeSchema = v.picklist(['STATIC', 'STATISTICAL', 'MACHINE_LEARNING'])

export type BehaviorCriteriaTypeSchema = v.InferOutput<typeof BehaviorCriteriaTypeSchema>

export const BucketsAggregationTypeSchema = v.pipe(
  v.partial(
    v.object({
      termsAggregation: v.intersect([
        TermsAggregationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list of the number of occurrences of an aggregation field value.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The type of bucketed aggregation performed.'),
)

export type BucketsAggregationTypeSchema = v.InferOutput<typeof BucketsAggregationTypeSchema>

export const CancelAuditMitigationActionsTaskRequestSchema = v.partial(v.object({}))

export type CancelAuditMitigationActionsTaskRequestSchema = v.InferOutput<
  typeof CancelAuditMitigationActionsTaskRequestSchema
>

export const CancelAuditTaskRequestSchema = v.partial(v.object({}))

export type CancelAuditTaskRequestSchema = v.InferOutput<typeof CancelAuditTaskRequestSchema>

export const CancelCertificateTransferRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the CancelCertificateTransfer operation.'),
)

export type CancelCertificateTransferRequestSchema = v.InferOutput<
  typeof CancelCertificateTransferRequestSchema
>

export const CancelDetectMitigationActionsTaskRequestSchema = v.partial(v.object({}))

export type CancelDetectMitigationActionsTaskRequestSchema = v.InferOutput<
  typeof CancelDetectMitigationActionsTaskRequestSchema
>

export const ForceFlagSchema = v.boolean()

export type ForceFlagSchema = v.InferOutput<typeof ForceFlagSchema>

export const ExpectedVersionSchema = v.pipe(v.number(), v.integer())

export type ExpectedVersionSchema = v.InferOutput<typeof ExpectedVersionSchema>

export const CancelJobExecutionRequestSchema = v.partial(
  v.object({
    expectedVersion: v.intersect([
      ExpectedVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Optional) The expected current version of the job execution. Each time you update the job execution, its version is incremented. If the version of the job execution stored in Jobs does not match, the update is rejected with a VersionMismatch error, and an ErrorResponse that contains the current job execution status data is returned. (This makes it unnecessary to perform a separate DescribeJobExecution request in order to obtain the job execution status data.)',
        ),
      ),
    ]),
    statusDetails: v.intersect([
      DetailsMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged. You can specify at most 10 name/value pairs.',
        ),
      ),
    ]),
  }),
)

export type CancelJobExecutionRequestSchema = v.InferOutput<typeof CancelJobExecutionRequestSchema>

export const CancelJobRequestSchema = v.partial(
  v.object({
    reasonCode: v.intersect([
      ReasonCodeSchema,
      v.pipe(
        v.any(),
        v.description('(Optional)A reason code string that explains why the job was canceled.'),
      ),
    ]),
    comment: v.intersect([
      CommentSchema,
      v.pipe(
        v.any(),
        v.description('An optional comment string describing why the job was canceled.'),
      ),
    ]),
  }),
)

export type CancelJobRequestSchema = v.InferOutput<typeof CancelJobRequestSchema>

export const CertificateSigningRequestSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(4096),
)

export type CertificateSigningRequestSchema = v.InferOutput<typeof CertificateSigningRequestSchema>

export const ClearDefaultAuthorizerRequestSchema = v.partial(v.object({}))

export type ClearDefaultAuthorizerRequestSchema = v.InferOutput<
  typeof ClearDefaultAuthorizerRequestSchema
>

export const ClientRequestTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9-_]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ClientRequestTokenSchema = v.InferOutput<typeof ClientRequestTokenSchema>

export const ConfirmationTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type ConfirmationTokenSchema = v.InferOutput<typeof ConfirmationTokenSchema>

export const ConfirmTopicRuleDestinationRequestSchema = v.partial(v.object({}))

export type ConfirmTopicRuleDestinationRequestSchema = v.InferOutput<
  typeof ConfirmTopicRuleDestinationRequestSchema
>

export const CreateAuditSuppressionRequestSchema = v.object({
  checkName: AuditCheckNameSchema,
  resourceIdentifier: ResourceIdentifierSchema,
  expirationDate: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(' The epoch timestamp in seconds at which this suppression expires. '),
      ),
    ]),
  ),
  suppressIndefinitely: v.optional(
    v.intersect([
      SuppressIndefinitelySchema,
      v.pipe(
        v.any(),
        v.description(' Indicates whether a suppression should exist indefinitely or not. '),
      ),
    ]),
  ),
  description: v.optional(
    v.intersect([
      AuditDescriptionSchema,
      v.pipe(v.any(), v.description(' The description of the audit suppression. ')),
    ]),
  ),
  clientRequestToken: v.intersect([
    ClientRequestTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        ' Each audit supression must have a unique client request token. If you try to create a new audit suppression with the same token as one that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
      ),
    ),
  ]),
})

export type CreateAuditSuppressionRequestSchema = v.InferOutput<
  typeof CreateAuditSuppressionRequestSchema
>

export const CreateAuthorizerRequestSchema = v.object({
  authorizerFunctionArn: v.intersect([
    AuthorizerFunctionArnSchema,
    v.pipe(v.any(), v.description("The ARN of the authorizer's Lambda function.")),
  ]),
  tokenKeyName: v.optional(
    v.intersect([
      TokenKeyNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the token key used to extract the token from the HTTP headers.'),
      ),
    ]),
  ),
  tokenSigningPublicKeys: v.optional(
    v.intersect([
      PublicKeyMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The public keys used to verify the digital signature returned by your custom authentication service.',
        ),
      ),
    ]),
  ),
  status: v.optional(
    v.intersect([
      AuthorizerStatusSchema,
      v.pipe(v.any(), v.description('The status of the create authorizer request.')),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Metadata which can be used to manage the custom authorizer.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        ),
      ),
    ]),
  ),
  signingDisabled: v.optional(
    v.intersect([
      BooleanKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether IoT validates the token signature in an authorization request.',
        ),
      ),
    ]),
  ),
  enableCachingForHttp: v.optional(
    v.intersect([
      EnableCachingForHttpSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When <code>true</code>, the result from the authorizer’s Lambda function is cached for clients that use persistent HTTP connections. The results are cached for the time specified by the Lambda function in <code>refreshAfterInSeconds</code>. This value does not affect authorization of clients that use MQTT connections.</p> <p>The default value is <code>false</code>.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateAuthorizerRequestSchema = v.InferOutput<typeof CreateAuthorizerRequestSchema>

export const CreateBillingGroupRequestSchema = v.partial(
  v.object({
    billingGroupProperties: v.intersect([
      BillingGroupPropertiesSchema,
      v.pipe(v.any(), v.description('The properties of the billing group.')),
    ]),
    tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Metadata which can be used to manage the billing group.')),
    ]),
  }),
)

export type CreateBillingGroupRequestSchema = v.InferOutput<typeof CreateBillingGroupRequestSchema>

export const CreateCertificateFromCsrRequestSchema = v.pipe(
  v.object({
    certificateSigningRequest: v.intersect([
      CertificateSigningRequestSchema,
      v.pipe(v.any(), v.description('The certificate signing request (CSR).')),
    ]),
  }),
  v.description('The input for the CreateCertificateFromCsr operation.'),
)

export type CreateCertificateFromCsrRequestSchema = v.InferOutput<
  typeof CreateCertificateFromCsrRequestSchema
>

export const CreateCustomMetricRequestSchema = v.object({
  displayName: v.optional(
    v.intersect([
      CustomMetricDisplayNameSchema,
      v.pipe(
        v.any(),
        v.description(
          " The friendly name in the console for the custom metric. This name doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. You can update the friendly name after you define it.",
        ),
      ),
    ]),
  ),
  metricType: v.intersect([
    CustomMetricTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a single metric value as an input, but when you submit the metrics value in the DeviceMetrics report, you must pass it as an array with a single value.</p> </important>',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description(' Metadata that can be used to manage the custom metric. ')),
    ]),
  ),
  clientRequestToken: v.intersect([
    ClientRequestTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'Each custom metric must have a unique client request token. If you try to create a new custom metric that already exists with a different token, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
      ),
    ),
  ]),
})

export type CreateCustomMetricRequestSchema = v.InferOutput<typeof CreateCustomMetricRequestSchema>

export const CreateDimensionRequestSchema = v.object({
  type: v.intersect([
    DimensionTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the type of dimension. Supported types: <code>TOPIC_FILTER.</code> ',
      ),
    ),
  ]),
  stringValues: v.intersect([
    DimensionStringValuesSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Metadata that can be used to manage the dimension.')),
    ]),
  ),
  clientRequestToken: v.intersect([
    ClientRequestTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'Each dimension must have a unique client request token. If you try to create a new dimension with the same token as a dimension that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
      ),
    ),
  ]),
})

export type CreateDimensionRequestSchema = v.InferOutput<typeof CreateDimensionRequestSchema>

export const ServerCertificateArnsSchema = v.pipe(
  v.array(AcmCertificateArnSchema),
  v.minLength(0),
  v.maxLength(1),
)

export type ServerCertificateArnsSchema = v.InferOutput<typeof ServerCertificateArnsSchema>

export const CreateDomainConfigurationRequestSchema = v.partial(
  v.object({
    domainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain.')),
    ]),
    serverCertificateArns: v.intersect([
      ServerCertificateArnsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARNs of the certificates that IoT passes to the device during the TLS handshake. Currently you can specify only one certificate ARN. This value is not required for Amazon Web Services-managed domains.',
        ),
      ),
    ]),
    validationCertificateArn: v.intersect([
      AcmCertificateArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The certificate used to validate the server certificate and prove domain name ownership. This certificate must be signed by a public certificate authority. This value is not required for Amazon Web Services-managed domains.',
        ),
      ),
    ]),
    authorizerConfig: v.intersect([
      AuthorizerConfigSchema,
      v.pipe(
        v.any(),
        v.description('An object that specifies the authorization service for a domain.'),
      ),
    ]),
    serviceType: v.intersect([
      ServiceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of service delivered by the endpoint.</p> <note> <p>Amazon Web Services IoT Core currently supports only the <code>DATA</code> service type.</p> </note>',
        ),
      ),
    ]),
    tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Metadata which can be used to manage the domain configuration.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        ),
      ),
    ]),
  }),
)

export type CreateDomainConfigurationRequestSchema = v.InferOutput<
  typeof CreateDomainConfigurationRequestSchema
>

export const CreateDynamicThingGroupRequestSchema = v.object({
  thingGroupProperties: v.optional(
    v.intersect([
      ThingGroupPropertiesSchema,
      v.pipe(v.any(), v.description('The dynamic thing group properties.')),
    ]),
  ),
  indexName: v.optional(
    v.intersect([
      IndexNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The dynamic thing group index name.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
        ),
      ),
    ]),
  ),
  queryString: v.intersect([
    QueryStringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The dynamic thing group search query string.</p> <p>See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query Syntax</a> for information about query string syntax.</p>',
      ),
    ),
  ]),
  queryVersion: v.optional(
    v.intersect([
      QueryVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The dynamic thing group query version.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('Metadata which can be used to manage the dynamic thing group.'),
      ),
    ]),
  ),
})

export type CreateDynamicThingGroupRequestSchema = v.InferOutput<
  typeof CreateDynamicThingGroupRequestSchema
>

export const CreateFleetMetricRequestSchema = v.object({
  queryString: v.intersect([
    QueryStringSchema,
    v.pipe(v.any(), v.description('The search query string.')),
  ]),
  aggregationType: v.intersect([
    AggregationTypeSchema,
    v.pipe(v.any(), v.description('The type of the aggregation query.')),
  ]),
  period: v.intersect([
    FleetMetricPeriodSchema,
    v.pipe(
      v.any(),
      v.description(
        'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
      ),
    ),
  ]),
  aggregationField: v.intersect([
    AggregationFieldSchema,
    v.pipe(v.any(), v.description('The field to aggregate.')),
  ]),
  description: v.optional(
    v.intersect([
      FleetMetricDescriptionSchema,
      v.pipe(v.any(), v.description('The fleet metric description.')),
    ]),
  ),
  queryVersion: v.optional(
    v.intersect([QueryVersionSchema, v.pipe(v.any(), v.description('The query version.'))]),
  ),
  indexName: v.optional(
    v.intersect([
      IndexNameSchema,
      v.pipe(v.any(), v.description('The name of the index to search.')),
    ]),
  ),
  unit: v.optional(
    v.intersect([
      FleetMetricUnitSchema,
      v.pipe(
        v.any(),
        v.description(
          'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>. Default to null.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Metadata, which can be used to manage the fleet metric.')),
    ]),
  ),
})

export type CreateFleetMetricRequestSchema = v.InferOutput<typeof CreateFleetMetricRequestSchema>

export const CreateJobRequestSchema = v.object({
  targets: v.intersect([
    JobTargetsSchema,
    v.pipe(
      v.any(),
      v.description('A list of things and thing groups to which the job should be sent.'),
    ),
  ]),
  documentSource: v.optional(
    v.intersect([
      JobDocumentSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An S3 link to the job document. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
        ),
      ),
    ]),
  ),
  document: v.optional(
    v.intersect([
      JobDocumentSchema,
      v.pipe(
        v.any(),
        v.description(
          "The job document. Required if you don't specify a value for <code>documentSource</code>.",
        ),
      ),
    ]),
  ),
  description: v.optional(
    v.intersect([
      JobDescriptionSchema,
      v.pipe(v.any(), v.description('A short text description of the job.')),
    ]),
  ),
  presignedUrlConfig: v.optional(
    v.intersect([
      PresignedUrlConfigSchema,
      v.pipe(v.any(), v.description('Configuration information for pre-signed S3 URLs.')),
    ]),
  ),
  targetSelection: v.optional(
    v.intersect([
      TargetSelectionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may also be run on a thing when a change is detected in a target. For example, a job will run on a thing when the thing is added to a target group, even after the job was completed by all things originally in the group.</p> <note> <p>We recommend that you use continuous jobs instead of snapshot jobs for dynamic thing group targets. By using continuous jobs, devices that join the group receive the job execution even after the job has been created.</p> </note>',
        ),
      ),
    ]),
  ),
  jobExecutionsRolloutConfig: v.optional(
    v.intersect([
      JobExecutionsRolloutConfigSchema,
      v.pipe(v.any(), v.description('Allows you to create a staged rollout of the job.')),
    ]),
  ),
  abortConfig: v.optional(
    v.intersect([
      AbortConfigSchema,
      v.pipe(v.any(), v.description('Allows you to create the criteria to abort a job.')),
    ]),
  ),
  timeoutConfig: v.optional(
    v.intersect([
      TimeoutConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the amount of time each device has to finish its execution of the job. The timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the time expires, it will be automatically set to <code>TIMED_OUT</code>.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Metadata which can be used to manage the job.')),
    ]),
  ),
  namespaceId: v.optional(
    v.intersect([
      NamespaceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that contain the value in the following format.</p> <p> <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code> </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note>',
        ),
      ),
    ]),
  ),
  jobTemplateArn: v.optional(
    v.intersect([
      JobTemplateArnSchema,
      v.pipe(v.any(), v.description('The ARN of the job template used to create the job.')),
    ]),
  ),
  jobExecutionsRetryConfig: v.optional(
    v.intersect([
      JobExecutionsRetryConfigSchema,
      v.pipe(v.any(), v.description('Allows you to create the criteria to retry a job.')),
    ]),
  ),
  documentParameters: v.optional(
    v.intersect([
      ParameterMapSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Parameters of an Amazon Web Services managed template that you can specify to create the job document.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
        ),
      ),
    ]),
  ),
  schedulingConfig: v.optional(
    v.intersect([
      SchedulingConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration that allows you to schedule a job for a future date and time in addition to specifying the end behavior for each job execution.',
        ),
      ),
    ]),
  ),
})

export type CreateJobRequestSchema = v.InferOutput<typeof CreateJobRequestSchema>

export const CreateJobTemplateRequestSchema = v.object({
  jobArn: v.optional(
    v.intersect([
      JobArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the job to use as the basis for the job template.'),
      ),
    ]),
  ),
  documentSource: v.optional(
    v.intersect([
      JobDocumentSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An S3 link to the job document to use in the template. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
        ),
      ),
    ]),
  ),
  document: v.optional(
    v.intersect([
      JobDocumentSchema,
      v.pipe(
        v.any(),
        v.description(
          "The job document. Required if you don't specify a value for <code>documentSource</code>.",
        ),
      ),
    ]),
  ),
  description: v.intersect([
    JobDescriptionSchema,
    v.pipe(v.any(), v.description('A description of the job document.')),
  ]),
  presignedUrlConfig: v.optional(PresignedUrlConfigSchema),
  jobExecutionsRolloutConfig: v.optional(JobExecutionsRolloutConfigSchema),
  abortConfig: v.optional(AbortConfigSchema),
  timeoutConfig: v.optional(TimeoutConfigSchema),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Metadata that can be used to manage the job template.')),
    ]),
  ),
  jobExecutionsRetryConfig: v.optional(
    v.intersect([
      JobExecutionsRetryConfigSchema,
      v.pipe(v.any(), v.description('Allows you to create the criteria to retry a job.')),
    ]),
  ),
  maintenanceWindows: v.optional(
    v.intersect([
      MaintenanceWindowsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Allows you to configure an optional maintenance window for the rollout of a job document to all devices in the target group for a job.',
        ),
      ),
    ]),
  ),
})

export type CreateJobTemplateRequestSchema = v.InferOutput<typeof CreateJobTemplateRequestSchema>

export const CreateKeysAndCertificateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    '<p>The input for the CreateKeysAndCertificate operation.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateKeysAndCertificateRequest</a> action.</p>',
  ),
)

export type CreateKeysAndCertificateRequestSchema = v.InferOutput<
  typeof CreateKeysAndCertificateRequestSchema
>

export const CreateMitigationActionRequestSchema = v.object({
  roleArn: v.intersect([
    RoleArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of the IAM role that is used to apply the mitigation action.'),
    ),
  ]),
  actionParams: v.intersect([
    MitigationActionParamsSchema,
    v.pipe(
      v.any(),
      v.description('Defines the type of action and the parameters for that action.'),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Metadata that can be used to manage the mitigation action.')),
    ]),
  ),
})

export type CreateMitigationActionRequestSchema = v.InferOutput<
  typeof CreateMitigationActionRequestSchema
>

export const CreateOTAUpdateRequestSchema = v.object({
  description: v.optional(
    v.intersect([
      OTAUpdateDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the OTA update.')),
    ]),
  ),
  targets: v.intersect([
    TargetsSchema,
    v.pipe(v.any(), v.description('The devices targeted to receive OTA updates.')),
  ]),
  protocols: v.optional(
    v.intersect([
      ProtocolsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The protocol used to transfer the OTA update image. Valid values are [HTTP], [MQTT], [HTTP, MQTT]. When both HTTP and MQTT are specified, the target device can choose the protocol.',
        ),
      ),
    ]),
  ),
  targetSelection: v.optional(
    v.intersect([
      TargetSelectionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether the update will continue to run (CONTINUOUS), or will be complete after all the things specified as targets have completed the update (SNAPSHOT). If continuous, the update may also be run on a thing when a change is detected in a target. For example, an update will run on a thing when the thing is added to a target group, even after the update was completed by all things originally in the group. Valid values: CONTINUOUS | SNAPSHOT.',
        ),
      ),
    ]),
  ),
  awsJobExecutionsRolloutConfig: v.optional(
    v.intersect([
      AwsJobExecutionsRolloutConfigSchema,
      v.pipe(v.any(), v.description('Configuration for the rollout of OTA updates.')),
    ]),
  ),
  awsJobPresignedUrlConfig: v.optional(
    v.intersect([
      AwsJobPresignedUrlConfigSchema,
      v.pipe(v.any(), v.description('Configuration information for pre-signed URLs.')),
    ]),
  ),
  awsJobAbortConfig: v.optional(
    v.intersect([
      AwsJobAbortConfigSchema,
      v.pipe(
        v.any(),
        v.description('The criteria that determine when and how a job abort takes place.'),
      ),
    ]),
  ),
  awsJobTimeoutConfig: v.optional(
    v.intersect([
      AwsJobTimeoutConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
        ),
      ),
    ]),
  ),
  files: v.intersect([
    OTAUpdateFilesSchema,
    v.pipe(v.any(), v.description('The files to be streamed by the OTA update.')),
  ]),
  roleArn: v.intersect([
    RoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The IAM role that grants Amazon Web Services IoT Core access to the Amazon S3, IoT jobs and Amazon Web Services Code Signing resources to create an OTA update job.',
      ),
    ),
  ]),
  additionalParameters: v.optional(
    v.intersect([
      AdditionalParameterMapSchema,
      v.pipe(
        v.any(),
        v.description('A list of additional OTA update parameters which are name-value pairs.'),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Metadata which can be used to manage updates.')),
    ]),
  ),
})

export type CreateOTAUpdateRequestSchema = v.InferOutput<typeof CreateOTAUpdateRequestSchema>

export const CreatePolicyRequestSchema = v.pipe(
  v.object({
    policyDocument: v.intersect([
      PolicyDocumentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The JSON document that describes the policy. <b>policyDocument</b> must have a minimum length of 1, with a maximum length of 2048, excluding whitespace.',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Metadata which can be used to manage the policy.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.description('The input for the CreatePolicy operation.'),
)

export type CreatePolicyRequestSchema = v.InferOutput<typeof CreatePolicyRequestSchema>

export const SetAsDefaultSchema = v.boolean()

export type SetAsDefaultSchema = v.InferOutput<typeof SetAsDefaultSchema>

export const CreatePolicyVersionRequestSchema = v.pipe(
  v.object({
    policyDocument: v.intersect([
      PolicyDocumentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The JSON document that describes the policy. Minimum length of 1. Maximum length of 2048, excluding whitespace.',
        ),
      ),
    ]),
  }),
  v.description('The input for the CreatePolicyVersion operation.'),
)

export type CreatePolicyVersionRequestSchema = v.InferOutput<
  typeof CreatePolicyVersionRequestSchema
>

export const CreateProvisioningClaimRequestSchema = v.partial(v.object({}))

export type CreateProvisioningClaimRequestSchema = v.InferOutput<
  typeof CreateProvisioningClaimRequestSchema
>

export const CreateProvisioningTemplateRequestSchema = v.object({
  templateName: v.intersect([
    TemplateNameSchema,
    v.pipe(v.any(), v.description('The name of the provisioning template.')),
  ]),
  description: v.optional(
    v.intersect([
      TemplateDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the provisioning template.')),
    ]),
  ),
  templateBody: v.intersect([
    TemplateBodySchema,
    v.pipe(v.any(), v.description('The JSON formatted contents of the provisioning template.')),
  ]),
  enabled: v.optional(
    v.intersect([
      EnabledSchema,
      v.pipe(v.any(), v.description('True to enable the provisioning template, otherwise false.')),
    ]),
  ),
  provisioningRoleArn: v.intersect([
    RoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The role ARN for the role associated with the provisioning template. This IoT role grants permission to provision a device.',
      ),
    ),
  ]),
  preProvisioningHook: v.optional(
    v.intersect([
      ProvisioningHookSchema,
      v.pipe(
        v.any(),
        v.description(
          'Creates a pre-provisioning hook template. Only supports template of type <code>FLEET_PROVISIONING</code>. For more information about provisioning template types, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CreateProvisioningTemplate.html#iot-CreateProvisioningTemplate-request-type">type</a>.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Metadata which can be used to manage the provisioning template.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        ),
      ),
    ]),
  ),
  type: v.optional(
    v.intersect([
      TemplateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
        ),
      ),
    ]),
  ),
})

export type CreateProvisioningTemplateRequestSchema = v.InferOutput<
  typeof CreateProvisioningTemplateRequestSchema
>

export const CreateProvisioningTemplateVersionRequestSchema = v.object({
  templateBody: v.intersect([
    TemplateBodySchema,
    v.pipe(v.any(), v.description('The JSON formatted contents of the provisioning template.')),
  ]),
})

export type CreateProvisioningTemplateVersionRequestSchema = v.InferOutput<
  typeof CreateProvisioningTemplateVersionRequestSchema
>

export const CreateRoleAliasRequestSchema = v.object({
  roleArn: v.intersect([RoleArnSchema, v.pipe(v.any(), v.description('The role ARN.'))]),
  credentialDurationSeconds: v.optional(
    v.intersect([
      CredentialDurationSecondsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>How long (in seconds) the credentials will be valid. The default value is 3,600 seconds.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Metadata which can be used to manage the role alias.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        ),
      ),
    ]),
  ),
})

export type CreateRoleAliasRequestSchema = v.InferOutput<typeof CreateRoleAliasRequestSchema>

export const CreateScheduledAuditRequestSchema = v.object({
  frequency: v.intersect([
    AuditFrequencySchema,
    v.pipe(
      v.any(),
      v.description(
        'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code> or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
      ),
    ),
  ]),
  dayOfMonth: v.optional(
    v.intersect([
      DayOfMonthSchema,
      v.pipe(
        v.any(),
        v.description(
          'The day of the month on which the scheduled audit takes place. This can be "1" through "31" or "LAST". This field is required if the "frequency" parameter is set to <code>MONTHLY</code>. If days 29 to 31 are specified, and the month doesn\'t have that many days, the audit takes place on the <code>LAST</code> day of the month.',
        ),
      ),
    ]),
  ),
  dayOfWeek: v.optional(
    v.intersect([
      DayOfWeekSchema,
      v.pipe(
        v.any(),
        v.description(
          'The day of the week on which the scheduled audit takes place, either <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the <code>frequency</code> parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
        ),
      ),
    ]),
  ),
  targetCheckNames: v.intersect([
    TargetAuditCheckNamesSchema,
    v.pipe(
      v.any(),
      v.description(
        'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Metadata that can be used to manage the scheduled audit.')),
    ]),
  ),
})

export type CreateScheduledAuditRequestSchema = v.InferOutput<
  typeof CreateScheduledAuditRequestSchema
>

export const CreateSecurityProfileRequestSchema = v.partial(
  v.object({
    securityProfileDescription: v.intersect([
      SecurityProfileDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the security profile.')),
    ]),
    behaviors: v.intersect([
      BehaviorsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
        ),
      ),
    ]),
    alertTargets: v.intersect([
      AlertTargetsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the destinations to which alerts are sent. (Alerts are always sent to the console.) Alerts are generated when a device (thing) violates a behavior.',
        ),
      ),
    ]),
    additionalMetricsToRetain: v.intersect([
      AdditionalMetricsToRetainListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p> <i>Please use <a>CreateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>Use additionalMetricsToRetainV2.",
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    additionalMetricsToRetainV2: v.intersect([
      AdditionalMetricsToRetainV2ListSchema,
      v.pipe(
        v.any(),
        v.description(
          "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
        ),
      ),
    ]),
    tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Metadata that can be used to manage the security profile.')),
    ]),
  }),
)

export type CreateSecurityProfileRequestSchema = v.InferOutput<
  typeof CreateSecurityProfileRequestSchema
>

export const CreateStreamRequestSchema = v.object({
  description: v.optional(
    v.intersect([
      StreamDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the stream.')),
    ]),
  ),
  files: v.intersect([StreamFilesSchema, v.pipe(v.any(), v.description('The files to stream.'))]),
  roleArn: v.intersect([
    RoleArnSchema,
    v.pipe(
      v.any(),
      v.description('An IAM role that allows the IoT service principal to access your S3 files.'),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Metadata which can be used to manage streams.')),
    ]),
  ),
})

export type CreateStreamRequestSchema = v.InferOutput<typeof CreateStreamRequestSchema>

export const CreateThingGroupRequestSchema = v.partial(
  v.object({
    parentGroupName: v.intersect([
      ThingGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the parent thing group.')),
    ]),
    thingGroupProperties: v.intersect([
      ThingGroupPropertiesSchema,
      v.pipe(v.any(), v.description('The thing group properties.')),
    ]),
    tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Metadata which can be used to manage the thing group.')),
    ]),
  }),
)

export type CreateThingGroupRequestSchema = v.InferOutput<typeof CreateThingGroupRequestSchema>

export const CreateThingRequestSchema = v.pipe(
  v.partial(
    v.object({
      thingTypeName: v.intersect([
        ThingTypeNameSchema,
        v.pipe(v.any(), v.description('The name of the thing type associated with the new thing.')),
      ]),
      attributePayload: v.intersect([
        AttributePayloadSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The attribute payload, which consists of up to three name/value pairs in a JSON document. For example:</p> <p> <code>{\\"attributes\\":{\\"string1\\":\\"string2\\"}}</code> </p>',
          ),
        ),
      ]),
      billingGroupName: v.intersect([
        BillingGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the billing group the thing will be added to.')),
      ]),
    }),
  ),
  v.description('The input for the CreateThing operation.'),
)

export type CreateThingRequestSchema = v.InferOutput<typeof CreateThingRequestSchema>

export const CreateThingTypeRequestSchema = v.pipe(
  v.partial(
    v.object({
      thingTypeProperties: v.intersect([
        ThingTypePropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ThingTypeProperties for the thing type to create. It contains information about the new thing type including a description, and a list of searchable thing attribute names.',
          ),
        ),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('Metadata which can be used to manage the thing type.')),
      ]),
    }),
  ),
  v.description('The input for the CreateThingType operation.'),
)

export type CreateThingTypeRequestSchema = v.InferOutput<typeof CreateThingTypeRequestSchema>

export const TopicRuleDestinationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      httpUrlConfiguration: v.intersect([
        HttpUrlDestinationConfigurationSchema,
        v.pipe(v.any(), v.description('Configuration of the HTTP URL.')),
      ]),
      vpcConfiguration: v.intersect([
        VpcDestinationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Configuration of the virtual private cloud (VPC) connection.'),
        ),
      ]),
    }),
  ),
  v.description('Configuration of the topic rule destination.'),
)

export type TopicRuleDestinationConfigurationSchema = v.InferOutput<
  typeof TopicRuleDestinationConfigurationSchema
>

export const CreateTopicRuleDestinationRequestSchema = v.object({
  destinationConfiguration: v.intersect([
    TopicRuleDestinationConfigurationSchema,
    v.pipe(v.any(), v.description('The topic rule destination configuration.')),
  ]),
})

export type CreateTopicRuleDestinationRequestSchema = v.InferOutput<
  typeof CreateTopicRuleDestinationRequestSchema
>

export const TopicRulePayloadSchema = v.pipe(
  v.object({
    sql: v.intersect([
      SQLSchema,
      v.pipe(
        v.any(),
        v.description(
          'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the rule.')),
      ]),
    ),
    actions: v.intersect([
      ActionListSchema,
      v.pipe(v.any(), v.description('The actions associated with the rule.')),
    ]),
    ruleDisabled: v.optional(
      v.intersect([
        IsDisabledSchema,
        v.pipe(v.any(), v.description('Specifies whether the rule is disabled.')),
      ]),
    ),
    awsIotSqlVersion: v.optional(
      v.intersect([
        AwsIotSqlVersionSchema,
        v.pipe(
          v.any(),
          v.description('The version of the SQL rules engine to use when evaluating the rule.'),
        ),
      ]),
    ),
    errorAction: v.optional(
      v.intersect([
        ActionSchema,
        v.pipe(v.any(), v.description('The action to take when an error occurs.')),
      ]),
    ),
  }),
  v.description('Describes a rule.'),
)

export type TopicRulePayloadSchema = v.InferOutput<typeof TopicRulePayloadSchema>

export const CreateTopicRuleRequestSchema = v.pipe(
  v.object({
    topicRulePayload: v.intersect([
      TopicRulePayloadSchema,
      v.pipe(v.any(), v.description('The rule payload.')),
    ]),
  }),
  v.description('The input for the CreateTopicRule operation.'),
)

export type CreateTopicRuleRequestSchema = v.InferOutput<typeof CreateTopicRuleRequestSchema>

export const DeleteScheduledAuditsSchema = v.boolean()

export type DeleteScheduledAuditsSchema = v.InferOutput<typeof DeleteScheduledAuditsSchema>

export const DeleteAccountAuditConfigurationRequestSchema = v.partial(v.object({}))

export type DeleteAccountAuditConfigurationRequestSchema = v.InferOutput<
  typeof DeleteAccountAuditConfigurationRequestSchema
>

export const DeleteAdditionalMetricsToRetainSchema = v.boolean()

export type DeleteAdditionalMetricsToRetainSchema = v.InferOutput<
  typeof DeleteAdditionalMetricsToRetainSchema
>

export const DeleteAlertTargetsSchema = v.boolean()

export type DeleteAlertTargetsSchema = v.InferOutput<typeof DeleteAlertTargetsSchema>

export const DeleteAuditSuppressionRequestSchema = v.object({
  checkName: AuditCheckNameSchema,
  resourceIdentifier: ResourceIdentifierSchema,
})

export type DeleteAuditSuppressionRequestSchema = v.InferOutput<
  typeof DeleteAuditSuppressionRequestSchema
>

export const DeleteAuthorizerRequestSchema = v.partial(v.object({}))

export type DeleteAuthorizerRequestSchema = v.InferOutput<typeof DeleteAuthorizerRequestSchema>

export const DeleteBehaviorsSchema = v.boolean()

export type DeleteBehaviorsSchema = v.InferOutput<typeof DeleteBehaviorsSchema>

export const OptionalVersionSchema = v.pipe(v.number(), v.integer())

export type OptionalVersionSchema = v.InferOutput<typeof OptionalVersionSchema>

export const DeleteBillingGroupRequestSchema = v.partial(v.object({}))

export type DeleteBillingGroupRequestSchema = v.InferOutput<typeof DeleteBillingGroupRequestSchema>

export const DeleteCACertificateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Input for the DeleteCACertificate operation.'),
)

export type DeleteCACertificateRequestSchema = v.InferOutput<
  typeof DeleteCACertificateRequestSchema
>

export const ForceDeleteSchema = v.boolean()

export type ForceDeleteSchema = v.InferOutput<typeof ForceDeleteSchema>

export const DeleteCertificateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the DeleteCertificate operation.'),
)

export type DeleteCertificateRequestSchema = v.InferOutput<typeof DeleteCertificateRequestSchema>

export const DeleteCustomMetricRequestSchema = v.partial(v.object({}))

export type DeleteCustomMetricRequestSchema = v.InferOutput<typeof DeleteCustomMetricRequestSchema>

export const DeleteDimensionRequestSchema = v.partial(v.object({}))

export type DeleteDimensionRequestSchema = v.InferOutput<typeof DeleteDimensionRequestSchema>

export const DeleteDomainConfigurationRequestSchema = v.partial(v.object({}))

export type DeleteDomainConfigurationRequestSchema = v.InferOutput<
  typeof DeleteDomainConfigurationRequestSchema
>

export const DeleteDynamicThingGroupRequestSchema = v.partial(v.object({}))

export type DeleteDynamicThingGroupRequestSchema = v.InferOutput<
  typeof DeleteDynamicThingGroupRequestSchema
>

export const DeleteFleetMetricRequestSchema = v.partial(v.object({}))

export type DeleteFleetMetricRequestSchema = v.InferOutput<typeof DeleteFleetMetricRequestSchema>

export const DeleteJobExecutionRequestSchema = v.partial(v.object({}))

export type DeleteJobExecutionRequestSchema = v.InferOutput<typeof DeleteJobExecutionRequestSchema>

export const DeleteJobRequestSchema = v.partial(v.object({}))

export type DeleteJobRequestSchema = v.InferOutput<typeof DeleteJobRequestSchema>

export const DeleteJobTemplateRequestSchema = v.partial(v.object({}))

export type DeleteJobTemplateRequestSchema = v.InferOutput<typeof DeleteJobTemplateRequestSchema>

export const DeleteMitigationActionRequestSchema = v.partial(v.object({}))

export type DeleteMitigationActionRequestSchema = v.InferOutput<
  typeof DeleteMitigationActionRequestSchema
>

export const DeleteStreamSchema = v.boolean()

export type DeleteStreamSchema = v.InferOutput<typeof DeleteStreamSchema>

export const ForceDeleteAWSJobSchema = v.boolean()

export type ForceDeleteAWSJobSchema = v.InferOutput<typeof ForceDeleteAWSJobSchema>

export const DeleteOTAUpdateRequestSchema = v.partial(v.object({}))

export type DeleteOTAUpdateRequestSchema = v.InferOutput<typeof DeleteOTAUpdateRequestSchema>

export const DeletePolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the DeletePolicy operation.'),
)

export type DeletePolicyRequestSchema = v.InferOutput<typeof DeletePolicyRequestSchema>

export const DeletePolicyVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the DeletePolicyVersion operation.'),
)

export type DeletePolicyVersionRequestSchema = v.InferOutput<
  typeof DeletePolicyVersionRequestSchema
>

export const DeleteProvisioningTemplateRequestSchema = v.partial(v.object({}))

export type DeleteProvisioningTemplateRequestSchema = v.InferOutput<
  typeof DeleteProvisioningTemplateRequestSchema
>

export const DeleteProvisioningTemplateVersionRequestSchema = v.partial(v.object({}))

export type DeleteProvisioningTemplateVersionRequestSchema = v.InferOutput<
  typeof DeleteProvisioningTemplateVersionRequestSchema
>

export const DeleteRegistrationCodeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the DeleteRegistrationCode operation.'),
)

export type DeleteRegistrationCodeRequestSchema = v.InferOutput<
  typeof DeleteRegistrationCodeRequestSchema
>

export const DeleteRoleAliasRequestSchema = v.partial(v.object({}))

export type DeleteRoleAliasRequestSchema = v.InferOutput<typeof DeleteRoleAliasRequestSchema>

export const DeleteScheduledAuditRequestSchema = v.partial(v.object({}))

export type DeleteScheduledAuditRequestSchema = v.InferOutput<
  typeof DeleteScheduledAuditRequestSchema
>

export const DeleteSecurityProfileRequestSchema = v.partial(v.object({}))

export type DeleteSecurityProfileRequestSchema = v.InferOutput<
  typeof DeleteSecurityProfileRequestSchema
>

export const DeleteStreamRequestSchema = v.partial(v.object({}))

export type DeleteStreamRequestSchema = v.InferOutput<typeof DeleteStreamRequestSchema>

export const DeleteThingGroupRequestSchema = v.partial(v.object({}))

export type DeleteThingGroupRequestSchema = v.InferOutput<typeof DeleteThingGroupRequestSchema>

export const DeleteThingRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the DeleteThing operation.'),
)

export type DeleteThingRequestSchema = v.InferOutput<typeof DeleteThingRequestSchema>

export const DeleteThingTypeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the DeleteThingType operation.'),
)

export type DeleteThingTypeRequestSchema = v.InferOutput<typeof DeleteThingTypeRequestSchema>

export const DeleteTopicRuleDestinationRequestSchema = v.partial(v.object({}))

export type DeleteTopicRuleDestinationRequestSchema = v.InferOutput<
  typeof DeleteTopicRuleDestinationRequestSchema
>

export const DeleteTopicRuleRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the DeleteTopicRule operation.'),
)

export type DeleteTopicRuleRequestSchema = v.InferOutput<typeof DeleteTopicRuleRequestSchema>

export const DeleteV2LoggingLevelRequestSchema = v.partial(v.object({}))

export type DeleteV2LoggingLevelRequestSchema = v.InferOutput<
  typeof DeleteV2LoggingLevelRequestSchema
>

export const UndoDeprecateSchema = v.boolean()

export type UndoDeprecateSchema = v.InferOutput<typeof UndoDeprecateSchema>

export const DeprecateThingTypeRequestSchema = v.pipe(
  v.partial(
    v.object({
      undoDeprecate: v.intersect([
        UndoDeprecateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether to undeprecate a deprecated thing type. If <b>true</b>, the thing type will not be deprecated anymore and you can associate it with things.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The input for the DeprecateThingType operation.'),
)

export type DeprecateThingTypeRequestSchema = v.InferOutput<typeof DeprecateThingTypeRequestSchema>

export const DescribeAccountAuditConfigurationRequestSchema = v.partial(v.object({}))

export type DescribeAccountAuditConfigurationRequestSchema = v.InferOutput<
  typeof DescribeAccountAuditConfigurationRequestSchema
>

export const DescribeAuditFindingRequestSchema = v.partial(v.object({}))

export type DescribeAuditFindingRequestSchema = v.InferOutput<
  typeof DescribeAuditFindingRequestSchema
>

export const DescribeAuditMitigationActionsTaskRequestSchema = v.partial(v.object({}))

export type DescribeAuditMitigationActionsTaskRequestSchema = v.InferOutput<
  typeof DescribeAuditMitigationActionsTaskRequestSchema
>

export const DescribeAuditSuppressionRequestSchema = v.object({
  checkName: AuditCheckNameSchema,
  resourceIdentifier: ResourceIdentifierSchema,
})

export type DescribeAuditSuppressionRequestSchema = v.InferOutput<
  typeof DescribeAuditSuppressionRequestSchema
>

export const DescribeAuditTaskRequestSchema = v.partial(v.object({}))

export type DescribeAuditTaskRequestSchema = v.InferOutput<typeof DescribeAuditTaskRequestSchema>

export const DescribeAuthorizerRequestSchema = v.partial(v.object({}))

export type DescribeAuthorizerRequestSchema = v.InferOutput<typeof DescribeAuthorizerRequestSchema>

export const DescribeBillingGroupRequestSchema = v.partial(v.object({}))

export type DescribeBillingGroupRequestSchema = v.InferOutput<
  typeof DescribeBillingGroupRequestSchema
>

export const DescribeCACertificateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the DescribeCACertificate operation.'),
)

export type DescribeCACertificateRequestSchema = v.InferOutput<
  typeof DescribeCACertificateRequestSchema
>

export const DescribeCertificateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the DescribeCertificate operation.'),
)

export type DescribeCertificateRequestSchema = v.InferOutput<
  typeof DescribeCertificateRequestSchema
>

export const DescribeCustomMetricRequestSchema = v.partial(v.object({}))

export type DescribeCustomMetricRequestSchema = v.InferOutput<
  typeof DescribeCustomMetricRequestSchema
>

export const DescribeDefaultAuthorizerRequestSchema = v.partial(v.object({}))

export type DescribeDefaultAuthorizerRequestSchema = v.InferOutput<
  typeof DescribeDefaultAuthorizerRequestSchema
>

export const DescribeDetectMitigationActionsTaskRequestSchema = v.partial(v.object({}))

export type DescribeDetectMitigationActionsTaskRequestSchema = v.InferOutput<
  typeof DescribeDetectMitigationActionsTaskRequestSchema
>

export const DescribeDimensionRequestSchema = v.partial(v.object({}))

export type DescribeDimensionRequestSchema = v.InferOutput<typeof DescribeDimensionRequestSchema>

export const DescribeDomainConfigurationRequestSchema = v.partial(v.object({}))

export type DescribeDomainConfigurationRequestSchema = v.InferOutput<
  typeof DescribeDomainConfigurationRequestSchema
>

export const EndpointTypeSchema = v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(128))

export type EndpointTypeSchema = v.InferOutput<typeof EndpointTypeSchema>

export const DescribeEndpointRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the DescribeEndpoint operation.'),
)

export type DescribeEndpointRequestSchema = v.InferOutput<typeof DescribeEndpointRequestSchema>

export const DescribeEventConfigurationsRequestSchema = v.partial(v.object({}))

export type DescribeEventConfigurationsRequestSchema = v.InferOutput<
  typeof DescribeEventConfigurationsRequestSchema
>

export const DescribeFleetMetricRequestSchema = v.partial(v.object({}))

export type DescribeFleetMetricRequestSchema = v.InferOutput<
  typeof DescribeFleetMetricRequestSchema
>

export const DescribeIndexRequestSchema = v.partial(v.object({}))

export type DescribeIndexRequestSchema = v.InferOutput<typeof DescribeIndexRequestSchema>

export const DescribeJobExecutionRequestSchema = v.partial(v.object({}))

export type DescribeJobExecutionRequestSchema = v.InferOutput<
  typeof DescribeJobExecutionRequestSchema
>

export const DescribeJobRequestSchema = v.partial(v.object({}))

export type DescribeJobRequestSchema = v.InferOutput<typeof DescribeJobRequestSchema>

export const DescribeJobTemplateRequestSchema = v.partial(v.object({}))

export type DescribeJobTemplateRequestSchema = v.InferOutput<
  typeof DescribeJobTemplateRequestSchema
>

export const DescribeManagedJobTemplateRequestSchema = v.partial(v.object({}))

export type DescribeManagedJobTemplateRequestSchema = v.InferOutput<
  typeof DescribeManagedJobTemplateRequestSchema
>

export const DescribeMitigationActionRequestSchema = v.partial(v.object({}))

export type DescribeMitigationActionRequestSchema = v.InferOutput<
  typeof DescribeMitigationActionRequestSchema
>

export const DescribeProvisioningTemplateRequestSchema = v.partial(v.object({}))

export type DescribeProvisioningTemplateRequestSchema = v.InferOutput<
  typeof DescribeProvisioningTemplateRequestSchema
>

export const DescribeProvisioningTemplateVersionRequestSchema = v.partial(v.object({}))

export type DescribeProvisioningTemplateVersionRequestSchema = v.InferOutput<
  typeof DescribeProvisioningTemplateVersionRequestSchema
>

export const DescribeRoleAliasRequestSchema = v.partial(v.object({}))

export type DescribeRoleAliasRequestSchema = v.InferOutput<typeof DescribeRoleAliasRequestSchema>

export const DescribeScheduledAuditRequestSchema = v.partial(v.object({}))

export type DescribeScheduledAuditRequestSchema = v.InferOutput<
  typeof DescribeScheduledAuditRequestSchema
>

export const DescribeSecurityProfileRequestSchema = v.partial(v.object({}))

export type DescribeSecurityProfileRequestSchema = v.InferOutput<
  typeof DescribeSecurityProfileRequestSchema
>

export const DescribeStreamRequestSchema = v.partial(v.object({}))

export type DescribeStreamRequestSchema = v.InferOutput<typeof DescribeStreamRequestSchema>

export const DescribeThingGroupRequestSchema = v.partial(v.object({}))

export type DescribeThingGroupRequestSchema = v.InferOutput<typeof DescribeThingGroupRequestSchema>

export const DescribeThingRegistrationTaskRequestSchema = v.partial(v.object({}))

export type DescribeThingRegistrationTaskRequestSchema = v.InferOutput<
  typeof DescribeThingRegistrationTaskRequestSchema
>

export const DescribeThingRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the DescribeThing operation.'),
)

export type DescribeThingRequestSchema = v.InferOutput<typeof DescribeThingRequestSchema>

export const DescribeThingTypeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the DescribeThingType operation.'),
)

export type DescribeThingTypeRequestSchema = v.InferOutput<typeof DescribeThingTypeRequestSchema>

export const DetachPolicyRequestSchema = v.object({
  target: v.intersect([
    PolicyTargetSchema,
    v.pipe(v.any(), v.description('The target from which the policy will be detached.')),
  ]),
})

export type DetachPolicyRequestSchema = v.InferOutput<typeof DetachPolicyRequestSchema>

export const DetachPrincipalPolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the DetachPrincipalPolicy operation.'),
)

export type DetachPrincipalPolicyRequestSchema = v.InferOutput<
  typeof DetachPrincipalPolicyRequestSchema
>

export const DetachSecurityProfileRequestSchema = v.partial(v.object({}))

export type DetachSecurityProfileRequestSchema = v.InferOutput<
  typeof DetachSecurityProfileRequestSchema
>

export const DetachThingPrincipalRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the DetachThingPrincipal operation.'),
)

export type DetachThingPrincipalRequestSchema = v.InferOutput<
  typeof DetachThingPrincipalRequestSchema
>

export const DetailsKeySchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type DetailsKeySchema = v.InferOutput<typeof DetailsKeySchema>

export const DetectMitigationActionsToExecuteListSchema = v.pipe(
  v.array(MitigationActionNameSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type DetectMitigationActionsToExecuteListSchema = v.InferOutput<
  typeof DetectMitigationActionsToExecuteListSchema
>

export const DisableTopicRuleRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the DisableTopicRuleRequest operation.'),
)

export type DisableTopicRuleRequestSchema = v.InferOutput<typeof DisableTopicRuleRequestSchema>

export const EnableTopicRuleRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the EnableTopicRuleRequest operation.'),
)

export type EnableTopicRuleRequestSchema = v.InferOutput<typeof EnableTopicRuleRequestSchema>

export const EventTypeSchema = v.picklist([
  'THING',
  'THING_GROUP',
  'THING_TYPE',
  'THING_GROUP_MEMBERSHIP',
  'THING_GROUP_HIERARCHY',
  'THING_TYPE_ASSOCIATION',
  'JOB',
  'JOB_EXECUTION',
  'POLICY',
  'CERTIFICATE',
  'CA_CERTIFICATE',
])

export type EventTypeSchema = v.InferOutput<typeof EventTypeSchema>

export const TinyMaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10))

export type TinyMaxResultsSchema = v.InferOutput<typeof TinyMaxResultsSchema>

export const GetBehaviorModelTrainingSummariesRequestSchema = v.partial(v.object({}))

export type GetBehaviorModelTrainingSummariesRequestSchema = v.InferOutput<
  typeof GetBehaviorModelTrainingSummariesRequestSchema
>

export const GetBucketsAggregationRequestSchema = v.object({
  indexName: v.optional(
    v.intersect([
      IndexNameSchema,
      v.pipe(v.any(), v.description('The name of the index to search.')),
    ]),
  ),
  queryString: v.intersect([
    QueryStringSchema,
    v.pipe(v.any(), v.description('The search query string.')),
  ]),
  aggregationField: v.intersect([
    AggregationFieldSchema,
    v.pipe(v.any(), v.description('The aggregation field.')),
  ]),
  queryVersion: v.optional(
    v.intersect([QueryVersionSchema, v.pipe(v.any(), v.description('The version of the query.'))]),
  ),
  bucketsAggregationType: v.intersect([
    BucketsAggregationTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The basic control of the response shape and the bucket aggregation type to perform. ',
      ),
    ),
  ]),
})

export type GetBucketsAggregationRequestSchema = v.InferOutput<
  typeof GetBucketsAggregationRequestSchema
>

export const GetCardinalityRequestSchema = v.object({
  indexName: v.optional(
    v.intersect([
      IndexNameSchema,
      v.pipe(v.any(), v.description('The name of the index to search.')),
    ]),
  ),
  queryString: v.intersect([
    QueryStringSchema,
    v.pipe(v.any(), v.description('The search query string.')),
  ]),
  aggregationField: v.optional(
    v.intersect([
      AggregationFieldSchema,
      v.pipe(v.any(), v.description('The field to aggregate.')),
    ]),
  ),
  queryVersion: v.optional(
    v.intersect([QueryVersionSchema, v.pipe(v.any(), v.description('The query version.'))]),
  ),
})

export type GetCardinalityRequestSchema = v.InferOutput<typeof GetCardinalityRequestSchema>

export const GetEffectivePoliciesRequestSchema = v.partial(
  v.object({
    principal: v.intersect([
      PrincipalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
        ),
      ),
    ]),
    cognitoIdentityPoolId: v.intersect([
      CognitoIdentityPoolIdSchema,
      v.pipe(v.any(), v.description('The Cognito identity pool ID.')),
    ]),
  }),
)

export type GetEffectivePoliciesRequestSchema = v.InferOutput<
  typeof GetEffectivePoliciesRequestSchema
>

export const GetIndexingConfigurationRequestSchema = v.partial(v.object({}))

export type GetIndexingConfigurationRequestSchema = v.InferOutput<
  typeof GetIndexingConfigurationRequestSchema
>

export const GetJobDocumentRequestSchema = v.partial(v.object({}))

export type GetJobDocumentRequestSchema = v.InferOutput<typeof GetJobDocumentRequestSchema>

export const GetLoggingOptionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the GetLoggingOptions operation.'),
)

export type GetLoggingOptionsRequestSchema = v.InferOutput<typeof GetLoggingOptionsRequestSchema>

export const GetOTAUpdateRequestSchema = v.partial(v.object({}))

export type GetOTAUpdateRequestSchema = v.InferOutput<typeof GetOTAUpdateRequestSchema>

export const PercentListSchema = v.array(PercentSchema)

export type PercentListSchema = v.InferOutput<typeof PercentListSchema>

export const GetPercentilesRequestSchema = v.object({
  indexName: v.optional(
    v.intersect([
      IndexNameSchema,
      v.pipe(v.any(), v.description('The name of the index to search.')),
    ]),
  ),
  queryString: v.intersect([
    QueryStringSchema,
    v.pipe(v.any(), v.description('The search query string.')),
  ]),
  aggregationField: v.optional(
    v.intersect([
      AggregationFieldSchema,
      v.pipe(v.any(), v.description('The field to aggregate.')),
    ]),
  ),
  queryVersion: v.optional(
    v.intersect([QueryVersionSchema, v.pipe(v.any(), v.description('The query version.'))]),
  ),
  percents: v.optional(
    v.intersect([
      PercentListSchema,
      v.pipe(v.any(), v.description('The percentile groups returned.')),
    ]),
  ),
})

export type GetPercentilesRequestSchema = v.InferOutput<typeof GetPercentilesRequestSchema>

export const GetPolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the GetPolicy operation.'),
)

export type GetPolicyRequestSchema = v.InferOutput<typeof GetPolicyRequestSchema>

export const GetPolicyVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the GetPolicyVersion operation.'),
)

export type GetPolicyVersionRequestSchema = v.InferOutput<typeof GetPolicyVersionRequestSchema>

export const GetRegistrationCodeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input to the GetRegistrationCode operation.'),
)

export type GetRegistrationCodeRequestSchema = v.InferOutput<
  typeof GetRegistrationCodeRequestSchema
>

export const GetStatisticsRequestSchema = v.object({
  indexName: v.optional(
    v.intersect([
      IndexNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the index to search. The default value is <code>AWS_Things</code>.',
        ),
      ),
    ]),
  ),
  queryString: v.intersect([
    QueryStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The query used to search. You can specify "*" for the query string to get the count of all indexed things in your Amazon Web Services account.',
      ),
    ),
  ]),
  aggregationField: v.optional(
    v.intersect([
      AggregationFieldSchema,
      v.pipe(v.any(), v.description('The aggregation field name.')),
    ]),
  ),
  queryVersion: v.optional(
    v.intersect([
      QueryVersionSchema,
      v.pipe(v.any(), v.description('The version of the query used to search.')),
    ]),
  ),
})

export type GetStatisticsRequestSchema = v.InferOutput<typeof GetStatisticsRequestSchema>

export const GetTopicRuleDestinationRequestSchema = v.partial(v.object({}))

export type GetTopicRuleDestinationRequestSchema = v.InferOutput<
  typeof GetTopicRuleDestinationRequestSchema
>

export const GetTopicRuleRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the GetTopicRule operation.'),
)

export type GetTopicRuleRequestSchema = v.InferOutput<typeof GetTopicRuleRequestSchema>

export const GetV2LoggingOptionsRequestSchema = v.partial(v.object({}))

export type GetV2LoggingOptionsRequestSchema = v.InferOutput<
  typeof GetV2LoggingOptionsRequestSchema
>

export const HttpContextSchema = v.pipe(
  v.partial(
    v.object({
      headers: v.intersect([
        HttpHeadersSchema,
        v.pipe(
          v.any(),
          v.description('The header keys and values in an HTTP authorization request.'),
        ),
      ]),
      queryString: v.intersect([
        HttpQueryStringSchema,
        v.pipe(
          v.any(),
          v.description('The query string keys and values in an HTTP authorization request.'),
        ),
      ]),
    }),
  ),
  v.description('Specifies the HTTP context to use for the test authorizer request.'),
)

export type HttpContextSchema = v.InferOutput<typeof HttpContextSchema>

export const HttpHeaderNameSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(8192),
)

export type HttpHeaderNameSchema = v.InferOutput<typeof HttpHeaderNameSchema>

export const KeyNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type KeyNameSchema = v.InferOutput<typeof KeyNameSchema>

export const LaserMaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))

export type LaserMaxResultsSchema = v.InferOutput<typeof LaserMaxResultsSchema>

export const ListSuppressedAlertsSchema = v.boolean()

export type ListSuppressedAlertsSchema = v.InferOutput<typeof ListSuppressedAlertsSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))

export type MaxResultsSchema = v.InferOutput<typeof MaxResultsSchema>

export const ListActiveViolationsRequestSchema = v.partial(v.object({}))

export type ListActiveViolationsRequestSchema = v.InferOutput<
  typeof ListActiveViolationsRequestSchema
>

export const RecursiveSchema = v.boolean()

export type RecursiveSchema = v.InferOutput<typeof RecursiveSchema>

export const PageSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))

export type PageSizeSchema = v.InferOutput<typeof PageSizeSchema>

export const ListAttachedPoliciesRequestSchema = v.partial(v.object({}))

export type ListAttachedPoliciesRequestSchema = v.InferOutput<
  typeof ListAttachedPoliciesRequestSchema
>

export const ListSuppressedFindingsSchema = v.boolean()

export type ListSuppressedFindingsSchema = v.InferOutput<typeof ListSuppressedFindingsSchema>

export const ListAuditFindingsRequestSchema = v.partial(
  v.object({
    taskId: v.intersect([
      AuditTaskIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A filter to limit results to the audit with the specified ID. You must specify either the taskId or the startTime and endTime, but not both.',
        ),
      ),
    ]),
    checkName: v.intersect([
      AuditCheckNameSchema,
      v.pipe(
        v.any(),
        v.description('A filter to limit results to the findings for the specified audit check.'),
      ),
    ]),
    resourceIdentifier: v.intersect([
      ResourceIdentifierSchema,
      v.pipe(v.any(), v.description('Information identifying the noncompliant resource.')),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to return at one time. The default is 25.'),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next set of results.')),
    ]),
    startTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'A filter to limit results to those found after the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
        ),
      ),
    ]),
    endTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'A filter to limit results to those found before the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
        ),
      ),
    ]),
    listSuppressedFindings: v.intersect([
      ListSuppressedFindingsSchema,
      v.pipe(
        v.any(),
        v.description(
          " Boolean flag indicating whether only the suppressed findings or the unsuppressed findings should be listed. If this parameter isn't provided, the response will list both suppressed and unsuppressed findings. ",
        ),
      ),
    ]),
  }),
)

export type ListAuditFindingsRequestSchema = v.InferOutput<typeof ListAuditFindingsRequestSchema>

export const ListAuditMitigationActionsExecutionsRequestSchema = v.partial(v.object({}))

export type ListAuditMitigationActionsExecutionsRequestSchema = v.InferOutput<
  typeof ListAuditMitigationActionsExecutionsRequestSchema
>

export const ListAuditMitigationActionsTasksRequestSchema = v.partial(v.object({}))

export type ListAuditMitigationActionsTasksRequestSchema = v.InferOutput<
  typeof ListAuditMitigationActionsTasksRequestSchema
>

export const ListAuditSuppressionsRequestSchema = v.partial(
  v.object({
    checkName: AuditCheckNameSchema,
    resourceIdentifier: ResourceIdentifierSchema,
    ascendingOrder: v.intersect([
      AscendingOrderSchema,
      v.pipe(
        v.any(),
        v.description(
          " Determines whether suppressions are listed in ascending order by expiration date or not. If parameter isn't provided, <code>ascendingOrder=true</code>. ",
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description(' The token for the next set of results. ')),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(' The maximum number of results to return at one time. The default is 25. '),
      ),
    ]),
  }),
)

export type ListAuditSuppressionsRequestSchema = v.InferOutput<
  typeof ListAuditSuppressionsRequestSchema
>

export const ListAuditTasksRequestSchema = v.partial(v.object({}))

export type ListAuditTasksRequestSchema = v.InferOutput<typeof ListAuditTasksRequestSchema>

export const ListAuthorizersRequestSchema = v.partial(v.object({}))

export type ListAuthorizersRequestSchema = v.InferOutput<typeof ListAuthorizersRequestSchema>

export const RegistryMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(250),
)

export type RegistryMaxResultsSchema = v.InferOutput<typeof RegistryMaxResultsSchema>

export const ListBillingGroupsRequestSchema = v.partial(v.object({}))

export type ListBillingGroupsRequestSchema = v.InferOutput<typeof ListBillingGroupsRequestSchema>

export const ListCACertificatesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Input for the ListCACertificates operation.'),
)

export type ListCACertificatesRequestSchema = v.InferOutput<typeof ListCACertificatesRequestSchema>

export const ListCertificatesByCARequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input to the ListCertificatesByCA operation.'),
)

export type ListCertificatesByCARequestSchema = v.InferOutput<
  typeof ListCertificatesByCARequestSchema
>

export const ListCertificatesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the ListCertificates operation.'),
)

export type ListCertificatesRequestSchema = v.InferOutput<typeof ListCertificatesRequestSchema>

export const ListCustomMetricsRequestSchema = v.partial(v.object({}))

export type ListCustomMetricsRequestSchema = v.InferOutput<typeof ListCustomMetricsRequestSchema>

export const ListDetectMitigationActionsExecutionsRequestSchema = v.partial(v.object({}))

export type ListDetectMitigationActionsExecutionsRequestSchema = v.InferOutput<
  typeof ListDetectMitigationActionsExecutionsRequestSchema
>

export const ListDetectMitigationActionsTasksRequestSchema = v.partial(v.object({}))

export type ListDetectMitigationActionsTasksRequestSchema = v.InferOutput<
  typeof ListDetectMitigationActionsTasksRequestSchema
>

export const ListDimensionsRequestSchema = v.partial(v.object({}))

export type ListDimensionsRequestSchema = v.InferOutput<typeof ListDimensionsRequestSchema>

export const ListDomainConfigurationsRequestSchema = v.partial(v.object({}))

export type ListDomainConfigurationsRequestSchema = v.InferOutput<
  typeof ListDomainConfigurationsRequestSchema
>

export const ListFleetMetricsRequestSchema = v.partial(v.object({}))

export type ListFleetMetricsRequestSchema = v.InferOutput<typeof ListFleetMetricsRequestSchema>

export const QueryMaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))

export type QueryMaxResultsSchema = v.InferOutput<typeof QueryMaxResultsSchema>

export const ListIndicesRequestSchema = v.partial(v.object({}))

export type ListIndicesRequestSchema = v.InferOutput<typeof ListIndicesRequestSchema>

export const ListJobExecutionsForJobRequestSchema = v.partial(v.object({}))

export type ListJobExecutionsForJobRequestSchema = v.InferOutput<
  typeof ListJobExecutionsForJobRequestSchema
>

export const ListJobExecutionsForThingRequestSchema = v.partial(v.object({}))

export type ListJobExecutionsForThingRequestSchema = v.InferOutput<
  typeof ListJobExecutionsForThingRequestSchema
>

export const ListJobTemplatesRequestSchema = v.partial(v.object({}))

export type ListJobTemplatesRequestSchema = v.InferOutput<typeof ListJobTemplatesRequestSchema>

export const ListJobsRequestSchema = v.partial(v.object({}))

export type ListJobsRequestSchema = v.InferOutput<typeof ListJobsRequestSchema>

export const ListManagedJobTemplatesRequestSchema = v.partial(v.object({}))

export type ListManagedJobTemplatesRequestSchema = v.InferOutput<
  typeof ListManagedJobTemplatesRequestSchema
>

export const ListMetricValuesRequestSchema = v.partial(v.object({}))

export type ListMetricValuesRequestSchema = v.InferOutput<typeof ListMetricValuesRequestSchema>

export const ListMitigationActionsRequestSchema = v.partial(v.object({}))

export type ListMitigationActionsRequestSchema = v.InferOutput<
  typeof ListMitigationActionsRequestSchema
>

export const ListOTAUpdatesRequestSchema = v.partial(v.object({}))

export type ListOTAUpdatesRequestSchema = v.InferOutput<typeof ListOTAUpdatesRequestSchema>

export const ListOutgoingCertificatesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input to the ListOutgoingCertificates operation.'),
)

export type ListOutgoingCertificatesRequestSchema = v.InferOutput<
  typeof ListOutgoingCertificatesRequestSchema
>

export const ListPoliciesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the ListPolicies operation.'),
)

export type ListPoliciesRequestSchema = v.InferOutput<typeof ListPoliciesRequestSchema>

export const ListPolicyPrincipalsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the ListPolicyPrincipals operation.'),
)

export type ListPolicyPrincipalsRequestSchema = v.InferOutput<
  typeof ListPolicyPrincipalsRequestSchema
>

export const ListPolicyVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the ListPolicyVersions operation.'),
)

export type ListPolicyVersionsRequestSchema = v.InferOutput<typeof ListPolicyVersionsRequestSchema>

export const ListPrincipalPoliciesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the ListPrincipalPolicies operation.'),
)

export type ListPrincipalPoliciesRequestSchema = v.InferOutput<
  typeof ListPrincipalPoliciesRequestSchema
>

export const ListPrincipalThingsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the ListPrincipalThings operation.'),
)

export type ListPrincipalThingsRequestSchema = v.InferOutput<
  typeof ListPrincipalThingsRequestSchema
>

export const ListProvisioningTemplateVersionsRequestSchema = v.partial(v.object({}))

export type ListProvisioningTemplateVersionsRequestSchema = v.InferOutput<
  typeof ListProvisioningTemplateVersionsRequestSchema
>

export const ListProvisioningTemplatesRequestSchema = v.partial(v.object({}))

export type ListProvisioningTemplatesRequestSchema = v.InferOutput<
  typeof ListProvisioningTemplatesRequestSchema
>

export const ListRelatedResourcesForAuditFindingRequestSchema = v.partial(v.object({}))

export type ListRelatedResourcesForAuditFindingRequestSchema = v.InferOutput<
  typeof ListRelatedResourcesForAuditFindingRequestSchema
>

export const ListRoleAliasesRequestSchema = v.partial(v.object({}))

export type ListRoleAliasesRequestSchema = v.InferOutput<typeof ListRoleAliasesRequestSchema>

export const ListScheduledAuditsRequestSchema = v.partial(v.object({}))

export type ListScheduledAuditsRequestSchema = v.InferOutput<
  typeof ListScheduledAuditsRequestSchema
>

export const ListSecurityProfilesForTargetRequestSchema = v.partial(v.object({}))

export type ListSecurityProfilesForTargetRequestSchema = v.InferOutput<
  typeof ListSecurityProfilesForTargetRequestSchema
>

export const ListSecurityProfilesRequestSchema = v.partial(v.object({}))

export type ListSecurityProfilesRequestSchema = v.InferOutput<
  typeof ListSecurityProfilesRequestSchema
>

export const ListStreamsRequestSchema = v.partial(v.object({}))

export type ListStreamsRequestSchema = v.InferOutput<typeof ListStreamsRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const ListTargetsForPolicyRequestSchema = v.partial(v.object({}))

export type ListTargetsForPolicyRequestSchema = v.InferOutput<
  typeof ListTargetsForPolicyRequestSchema
>

export const ListTargetsForSecurityProfileRequestSchema = v.partial(v.object({}))

export type ListTargetsForSecurityProfileRequestSchema = v.InferOutput<
  typeof ListTargetsForSecurityProfileRequestSchema
>

export const ListThingGroupsForThingRequestSchema = v.partial(v.object({}))

export type ListThingGroupsForThingRequestSchema = v.InferOutput<
  typeof ListThingGroupsForThingRequestSchema
>

export const RecursiveWithoutDefaultSchema = v.boolean()

export type RecursiveWithoutDefaultSchema = v.InferOutput<typeof RecursiveWithoutDefaultSchema>

export const ListThingGroupsRequestSchema = v.partial(v.object({}))

export type ListThingGroupsRequestSchema = v.InferOutput<typeof ListThingGroupsRequestSchema>

export const ListThingPrincipalsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the ListThingPrincipal operation.'),
)

export type ListThingPrincipalsRequestSchema = v.InferOutput<
  typeof ListThingPrincipalsRequestSchema
>

export const ListThingRegistrationTaskReportsRequestSchema = v.partial(v.object({}))

export type ListThingRegistrationTaskReportsRequestSchema = v.InferOutput<
  typeof ListThingRegistrationTaskReportsRequestSchema
>

export const ListThingRegistrationTasksRequestSchema = v.partial(v.object({}))

export type ListThingRegistrationTasksRequestSchema = v.InferOutput<
  typeof ListThingRegistrationTasksRequestSchema
>

export const ListThingTypesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the ListThingTypes operation.'),
)

export type ListThingTypesRequestSchema = v.InferOutput<typeof ListThingTypesRequestSchema>

export const ListThingsInBillingGroupRequestSchema = v.partial(v.object({}))

export type ListThingsInBillingGroupRequestSchema = v.InferOutput<
  typeof ListThingsInBillingGroupRequestSchema
>

export const ListThingsInThingGroupRequestSchema = v.partial(v.object({}))

export type ListThingsInThingGroupRequestSchema = v.InferOutput<
  typeof ListThingsInThingGroupRequestSchema
>

export const UsePrefixAttributeValueSchema = v.boolean()

export type UsePrefixAttributeValueSchema = v.InferOutput<typeof UsePrefixAttributeValueSchema>

export const ListThingsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the ListThings operation.'),
)

export type ListThingsRequestSchema = v.InferOutput<typeof ListThingsRequestSchema>

export const TopicRuleDestinationMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1000),
)

export type TopicRuleDestinationMaxResultsSchema = v.InferOutput<
  typeof TopicRuleDestinationMaxResultsSchema
>

export const ListTopicRuleDestinationsRequestSchema = v.partial(v.object({}))

export type ListTopicRuleDestinationsRequestSchema = v.InferOutput<
  typeof ListTopicRuleDestinationsRequestSchema
>

export const TopicSchema = v.string()

export type TopicSchema = v.InferOutput<typeof TopicSchema>

export const TopicRuleMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(10000),
)

export type TopicRuleMaxResultsSchema = v.InferOutput<typeof TopicRuleMaxResultsSchema>

export const ListTopicRulesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the ListTopicRules operation.'),
)

export type ListTopicRulesRequestSchema = v.InferOutput<typeof ListTopicRulesRequestSchema>

export const SkyfallMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(250),
)

export type SkyfallMaxResultsSchema = v.InferOutput<typeof SkyfallMaxResultsSchema>

export const ListV2LoggingLevelsRequestSchema = v.partial(v.object({}))

export type ListV2LoggingLevelsRequestSchema = v.InferOutput<
  typeof ListV2LoggingLevelsRequestSchema
>

export const ListViolationEventsRequestSchema = v.partial(v.object({}))

export type ListViolationEventsRequestSchema = v.InferOutput<
  typeof ListViolationEventsRequestSchema
>

export const LoggingOptionsPayloadSchema = v.pipe(
  v.object({
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(v.any(), v.description('The ARN of the IAM role that grants access.')),
    ]),
    logLevel: v.optional(
      v.intersect([LogLevelSchema, v.pipe(v.any(), v.description('The log level.'))]),
    ),
  }),
  v.description('Describes the logging options payload.'),
)

export type LoggingOptionsPayloadSchema = v.InferOutput<typeof LoggingOptionsPayloadSchema>

export const MqttContextSchema = v.pipe(
  v.partial(
    v.object({
      username: v.intersect([
        MqttUsernameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the <code>username</code> key in an MQTT authorization request.',
          ),
        ),
      ]),
      password: v.intersect([
        MqttPasswordSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the <code>password</code> key in an MQTT authorization request.',
          ),
        ),
      ]),
      clientId: v.intersect([
        MqttClientIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the <code>clientId</code> key in an MQTT authorization request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the MQTT context to use for the test authorizer request'),
)

export type MqttContextSchema = v.InferOutput<typeof MqttContextSchema>

export const ParameterSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(2048),
)

export type ParameterSchema = v.InferOutput<typeof ParameterSchema>

export const ParametersSchema = v.record(v.string(), ValueSchema)

export type ParametersSchema = v.InferOutput<typeof ParametersSchema>

export const PolicyNamesSchema = v.array(PolicyNameSchema)

export type PolicyNamesSchema = v.InferOutput<typeof PolicyNamesSchema>

export const PutVerificationStateOnViolationRequestSchema = v.object({
  verificationState: v.intersect([
    VerificationStateSchema,
    v.pipe(v.any(), v.description('The verification state of the violation.')),
  ]),
  verificationStateDescription: v.optional(
    v.intersect([
      VerificationStateDescriptionSchema,
      v.pipe(
        v.any(),
        v.description('The description of the verification state of the violation (detect alarm).'),
      ),
    ]),
  ),
})

export type PutVerificationStateOnViolationRequestSchema = v.InferOutput<
  typeof PutVerificationStateOnViolationRequestSchema
>

export const RegisterCACertificateRequestSchema = v.pipe(
  v.object({
    caCertificate: v.intersect([
      CertificatePemSchema,
      v.pipe(v.any(), v.description('The CA certificate.')),
    ]),
    verificationCertificate: v.optional(
      v.intersect([
        CertificatePemSchema,
        v.pipe(
          v.any(),
          v.description(
            'The private key verification certificate. If <code>certificateMode</code> is <code>SNI_ONLY</code>, the <code>verificationCertificate</code> field must be empty. If <code>certificateMode</code> is <code>DEFAULT</code> or not provided, the <code>verificationCertificate</code> field must not be empty. ',
          ),
        ),
      ]),
    ),
    registrationConfig: v.optional(
      v.intersect([
        RegistrationConfigSchema,
        v.pipe(v.any(), v.description('Information about the registration configuration.')),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Metadata which can be used to manage the CA certificate.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          ),
        ),
      ]),
    ),
    certificateMode: v.optional(
      v.intersect([
        CertificateModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the certificate mode in which the Certificate Authority (CA) will be registered. If the <code>verificationCertificate</code> field is not provided, set <code>certificateMode</code> to be <code>SNI_ONLY</code>. If the <code>verificationCertificate</code> field is provided, set <code>certificateMode</code> to be <code>DEFAULT</code>. When <code>certificateMode</code> is not provided, it defaults to <code>DEFAULT</code>. All the device certificates that are registered using this CA will be registered in the same certificate mode as the CA. For more information about certificate mode for device certificates, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode"> certificate mode</a>. ',
          ),
        ),
      ]),
    ),
  }),
  v.description('The input to the RegisterCACertificate operation.'),
)

export type RegisterCACertificateRequestSchema = v.InferOutput<
  typeof RegisterCACertificateRequestSchema
>

export const SetAsActiveFlagSchema = v.boolean()

export type SetAsActiveFlagSchema = v.InferOutput<typeof SetAsActiveFlagSchema>

export const RegisterCertificateRequestSchema = v.pipe(
  v.object({
    certificatePem: v.intersect([
      CertificatePemSchema,
      v.pipe(v.any(), v.description('The certificate data, in PEM format.')),
    ]),
    caCertificatePem: v.optional(
      v.intersect([
        CertificatePemSchema,
        v.pipe(
          v.any(),
          v.description('The CA certificate used to sign the device certificate being registered.'),
        ),
      ]),
    ),
    status: v.optional(
      v.intersect([
        CertificateStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the register certificate request. Valid values that you can use include <code>ACTIVE</code>, <code>INACTIVE</code>, and <code>REVOKED</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The input to the RegisterCertificate operation.'),
)

export type RegisterCertificateRequestSchema = v.InferOutput<
  typeof RegisterCertificateRequestSchema
>

export const RegisterCertificateWithoutCARequestSchema = v.object({
  certificatePem: v.intersect([
    CertificatePemSchema,
    v.pipe(v.any(), v.description('The certificate data, in PEM format.')),
  ]),
  status: v.optional(
    v.intersect([
      CertificateStatusSchema,
      v.pipe(v.any(), v.description('The status of the register certificate request.')),
    ]),
  ),
})

export type RegisterCertificateWithoutCARequestSchema = v.InferOutput<
  typeof RegisterCertificateWithoutCARequestSchema
>

export const RegisterThingRequestSchema = v.object({
  templateBody: v.intersect([
    TemplateBodySchema,
    v.pipe(
      v.any(),
      v.description(
        'The provisioning template. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-w-cert.html">Provisioning Devices That Have Device Certificates</a> for more information.',
      ),
    ),
  ]),
  parameters: v.optional(
    v.intersect([
      ParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The parameters for provisioning a thing. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning Templates</a> for more information.',
        ),
      ),
    ]),
  ),
})

export type RegisterThingRequestSchema = v.InferOutput<typeof RegisterThingRequestSchema>

export const RejectCertificateTransferRequestSchema = v.pipe(
  v.partial(
    v.object({
      rejectReason: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description('The reason the certificate transfer was rejected.')),
      ]),
    }),
  ),
  v.description('The input for the RejectCertificateTransfer operation.'),
)

export type RejectCertificateTransferRequestSchema = v.InferOutput<
  typeof RejectCertificateTransferRequestSchema
>

export const RemoveAuthorizerConfigSchema = v.boolean()

export type RemoveAuthorizerConfigSchema = v.InferOutput<typeof RemoveAuthorizerConfigSchema>

export const RemoveAutoRegistrationSchema = v.boolean()

export type RemoveAutoRegistrationSchema = v.InferOutput<typeof RemoveAutoRegistrationSchema>

export const RemoveHookSchema = v.boolean()

export type RemoveHookSchema = v.InferOutput<typeof RemoveHookSchema>

export const RemoveThingFromBillingGroupRequestSchema = v.partial(
  v.object({
    billingGroupName: v.intersect([
      BillingGroupNameSchema,
      v.pipe(v.any(), v.description('The name of the billing group.')),
    ]),
    billingGroupArn: v.intersect([
      BillingGroupArnSchema,
      v.pipe(v.any(), v.description('The ARN of the billing group.')),
    ]),
    thingName: v.intersect([
      ThingNameSchema,
      v.pipe(v.any(), v.description('The name of the thing to be removed from the billing group.')),
    ]),
    thingArn: v.intersect([
      ThingArnSchema,
      v.pipe(v.any(), v.description('The ARN of the thing to be removed from the billing group.')),
    ]),
  }),
)

export type RemoveThingFromBillingGroupRequestSchema = v.InferOutput<
  typeof RemoveThingFromBillingGroupRequestSchema
>

export const RemoveThingFromThingGroupRequestSchema = v.partial(
  v.object({
    thingGroupName: v.intersect([
      ThingGroupNameSchema,
      v.pipe(v.any(), v.description('The group name.')),
    ]),
    thingGroupArn: v.intersect([
      ThingGroupArnSchema,
      v.pipe(v.any(), v.description('The group ARN.')),
    ]),
    thingName: v.intersect([
      ThingNameSchema,
      v.pipe(v.any(), v.description('The name of the thing to remove from the group.')),
    ]),
    thingArn: v.intersect([
      ThingArnSchema,
      v.pipe(v.any(), v.description('The ARN of the thing to remove from the group.')),
    ]),
  }),
)

export type RemoveThingFromThingGroupRequestSchema = v.InferOutput<
  typeof RemoveThingFromThingGroupRequestSchema
>

export const RemoveThingTypeSchema = v.boolean()

export type RemoveThingTypeSchema = v.InferOutput<typeof RemoveThingTypeSchema>

export const ReplaceTopicRuleRequestSchema = v.pipe(
  v.object({
    topicRulePayload: v.intersect([
      TopicRulePayloadSchema,
      v.pipe(v.any(), v.description('The rule payload.')),
    ]),
  }),
  v.description('The input for the ReplaceTopicRule operation.'),
)

export type ReplaceTopicRuleRequestSchema = v.InferOutput<typeof ReplaceTopicRuleRequestSchema>

export const ResourceLogicalIdSchema = v.string()

export type ResourceLogicalIdSchema = v.InferOutput<typeof ResourceLogicalIdSchema>

export const SearchIndexRequestSchema = v.object({
  indexName: v.optional(
    v.intersect([IndexNameSchema, v.pipe(v.any(), v.description('The search index name.'))]),
  ),
  queryString: v.intersect([
    QueryStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The search query string. For more information about the search query syntax, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query syntax</a>.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      QueryMaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return at one time.')),
    ]),
  ),
  queryVersion: v.optional(
    v.intersect([QueryVersionSchema, v.pipe(v.any(), v.description('The query version.'))]),
  ),
})

export type SearchIndexRequestSchema = v.InferOutput<typeof SearchIndexRequestSchema>

export const SetDefaultAuthorizerRequestSchema = v.object({
  authorizerName: v.intersect([
    AuthorizerNameSchema,
    v.pipe(v.any(), v.description('The authorizer name.')),
  ]),
})

export type SetDefaultAuthorizerRequestSchema = v.InferOutput<
  typeof SetDefaultAuthorizerRequestSchema
>

export const SetDefaultPolicyVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the SetDefaultPolicyVersion operation.'),
)

export type SetDefaultPolicyVersionRequestSchema = v.InferOutput<
  typeof SetDefaultPolicyVersionRequestSchema
>

export const SetLoggingOptionsRequestSchema = v.pipe(
  v.object({
    loggingOptionsPayload: v.intersect([
      LoggingOptionsPayloadSchema,
      v.pipe(v.any(), v.description('The logging options payload.')),
    ]),
  }),
  v.description('The input for the SetLoggingOptions operation.'),
)

export type SetLoggingOptionsRequestSchema = v.InferOutput<typeof SetLoggingOptionsRequestSchema>

export const SetV2LoggingLevelRequestSchema = v.object({
  logTarget: v.intersect([LogTargetSchema, v.pipe(v.any(), v.description('The log target.'))]),
  logLevel: v.intersect([LogLevelSchema, v.pipe(v.any(), v.description('The log level.'))]),
})

export type SetV2LoggingLevelRequestSchema = v.InferOutput<typeof SetV2LoggingLevelRequestSchema>

export const SetV2LoggingOptionsRequestSchema = v.partial(
  v.object({
    roleArn: v.intersect([
      AwsArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the role that allows IoT to write to Cloudwatch logs.'),
      ),
    ]),
    defaultLogLevel: v.intersect([
      LogLevelSchema,
      v.pipe(v.any(), v.description('The default logging level.')),
    ]),
    disableAllLogs: v.intersect([
      DisableAllLogsSchema,
      v.pipe(v.any(), v.description('If true all logs are disabled. The default is false.')),
    ]),
  }),
)

export type SetV2LoggingOptionsRequestSchema = v.InferOutput<
  typeof SetV2LoggingOptionsRequestSchema
>

export const StartAuditMitigationActionsTaskRequestSchema = v.object({
  target: v.intersect([
    AuditMitigationActionsTaskTargetSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the audit findings to which the mitigation actions are applied. You can apply them to a type of audit check, to all findings from an audit, or to a specific set of findings.',
      ),
    ),
  ]),
  auditCheckToActionsMapping: v.intersect([
    AuditCheckToActionsMappingSchema,
    v.pipe(
      v.any(),
      v.description(
        'For an audit check, specifies which mitigation actions to apply. Those actions must be defined in your Amazon Web Services accounts.',
      ),
    ),
  ]),
  clientRequestToken: v.intersect([
    ClientRequestTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'Each audit mitigation task must have a unique client request token. If you try to start a new task with the same token as a task that already exists, an exception occurs. If you omit this value, a unique client request token is generated automatically.',
      ),
    ),
  ]),
})

export type StartAuditMitigationActionsTaskRequestSchema = v.InferOutput<
  typeof StartAuditMitigationActionsTaskRequestSchema
>

export const StartDetectMitigationActionsTaskRequestSchema = v.object({
  target: v.intersect([
    DetectMitigationActionsTaskTargetSchema,
    v.pipe(
      v.any(),
      v.description(
        ' Specifies the ML Detect findings to which the mitigation actions are applied. ',
      ),
    ),
  ]),
  actions: v.intersect([
    DetectMitigationActionsToExecuteListSchema,
    v.pipe(
      v.any(),
      v.description(' The actions to be performed when a device has unexpected behavior. '),
    ),
  ]),
  violationEventOccurrenceRange: v.optional(
    v.intersect([
      ViolationEventOccurrenceRangeSchema,
      v.pipe(
        v.any(),
        v.description(' Specifies the time period of which violation events occurred between. '),
      ),
    ]),
  ),
  includeOnlyActiveViolations: v.optional(
    v.intersect([
      NullableBooleanSchema,
      v.pipe(v.any(), v.description(' Specifies to list only active violations. ')),
    ]),
  ),
  includeSuppressedAlerts: v.optional(
    v.intersect([
      NullableBooleanSchema,
      v.pipe(v.any(), v.description(' Specifies to include suppressed alerts. ')),
    ]),
  ),
  clientRequestToken: v.intersect([
    ClientRequestTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        ' Each mitigation action task must have a unique client request token. If you try to create a new task with the same token as a task that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
      ),
    ),
  ]),
})

export type StartDetectMitigationActionsTaskRequestSchema = v.InferOutput<
  typeof StartDetectMitigationActionsTaskRequestSchema
>

export const StartOnDemandAuditTaskRequestSchema = v.object({
  targetCheckNames: v.intersect([
    TargetAuditCheckNamesSchema,
    v.pipe(
      v.any(),
      v.description(
        'Which checks are performed during the audit. The checks you specify must be enabled for your account or an exception occurs. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.',
      ),
    ),
  ]),
})

export type StartOnDemandAuditTaskRequestSchema = v.InferOutput<
  typeof StartOnDemandAuditTaskRequestSchema
>

export const StartThingRegistrationTaskRequestSchema = v.object({
  templateBody: v.intersect([
    TemplateBodySchema,
    v.pipe(v.any(), v.description('The provisioning template.')),
  ]),
  inputFileBucket: v.intersect([
    RegistryS3BucketNameSchema,
    v.pipe(v.any(), v.description('The S3 bucket that contains the input file.')),
  ]),
  inputFileKey: v.intersect([
    RegistryS3KeyNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of input file within the S3 bucket. This file contains a newline delimited JSON file. Each line contains the parameter values to provision one device (thing).',
      ),
    ),
  ]),
  roleArn: v.intersect([
    RoleArnSchema,
    v.pipe(v.any(), v.description('The IAM role ARN that grants permission the input file.')),
  ]),
})

export type StartThingRegistrationTaskRequestSchema = v.InferOutput<
  typeof StartThingRegistrationTaskRequestSchema
>

export const StopThingRegistrationTaskRequestSchema = v.partial(v.object({}))

export type StopThingRegistrationTaskRequestSchema = v.InferOutput<
  typeof StopThingRegistrationTaskRequestSchema
>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyListSchema = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  resourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(v.any(), v.description('The ARN of the resource.')),
  ]),
  tags: v.intersect([
    TagListSchema,
    v.pipe(v.any(), v.description('The new or modified tags for the resource.')),
  ]),
})

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const TestAuthorizationRequestSchema = v.object({
  principal: v.optional(
    v.intersect([
      PrincipalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
        ),
      ),
    ]),
  ),
  cognitoIdentityPoolId: v.optional(
    v.intersect([
      CognitoIdentityPoolIdSchema,
      v.pipe(v.any(), v.description('The Cognito identity pool ID.')),
    ]),
  ),
  authInfos: v.intersect([
    AuthInfosSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of authorization info objects. Simulating authorization will create a response for each <code>authInfo</code> object in the list.',
      ),
    ),
  ]),
  policyNamesToAdd: v.optional(
    v.intersect([
      PolicyNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          'When testing custom authorization, the policies specified here are treated as if they are attached to the principal being authorized.',
        ),
      ),
    ]),
  ),
  policyNamesToSkip: v.optional(
    v.intersect([
      PolicyNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          'When testing custom authorization, the policies specified here are treated as if they are not attached to the principal being authorized.',
        ),
      ),
    ]),
  ),
})

export type TestAuthorizationRequestSchema = v.InferOutput<typeof TestAuthorizationRequestSchema>

export const TokenSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(6144),
)

export type TokenSchema = v.InferOutput<typeof TokenSchema>

export const TokenSignatureSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9+\/]+={0,2}/),
  v.minCodePoints(1),
  v.maxCodePoints(2560),
)

export type TokenSignatureSchema = v.InferOutput<typeof TokenSignatureSchema>

export const TlsContextSchema = v.pipe(
  v.partial(
    v.object({
      serverName: v.intersect([
        ServerNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the <code>serverName</code> key in a TLS authorization request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the TLS context to use for the test authorizer request.'),
)

export type TlsContextSchema = v.InferOutput<typeof TlsContextSchema>

export const TestInvokeAuthorizerRequestSchema = v.partial(
  v.object({
    token: v.intersect([
      TokenSchema,
      v.pipe(v.any(), v.description('The token returned by your custom authentication service.')),
    ]),
    tokenSignature: v.intersect([
      TokenSignatureSchema,
      v.pipe(
        v.any(),
        v.description(
          "The signature made with the token and your custom authentication service's private key. This value must be Base-64-encoded.",
        ),
      ),
    ]),
    httpContext: v.intersect([
      HttpContextSchema,
      v.pipe(v.any(), v.description('Specifies a test HTTP authorization request.')),
    ]),
    mqttContext: v.intersect([
      MqttContextSchema,
      v.pipe(v.any(), v.description('Specifies a test MQTT authorization request.')),
    ]),
    tlsContext: v.intersect([
      TlsContextSchema,
      v.pipe(v.any(), v.description('Specifies a test TLS authorization request.')),
    ]),
  }),
)

export type TestInvokeAuthorizerRequestSchema = v.InferOutput<
  typeof TestInvokeAuthorizerRequestSchema
>

export const ThingGroupListSchema = v.array(ThingGroupNameSchema)

export type ThingGroupListSchema = v.InferOutput<typeof ThingGroupListSchema>

export const TransferCertificateRequestSchema = v.pipe(
  v.partial(
    v.object({
      transferMessage: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description('The transfer message.')),
      ]),
    }),
  ),
  v.description('The input for the TransferCertificate operation.'),
)

export type TransferCertificateRequestSchema = v.InferOutput<
  typeof TransferCertificateRequestSchema
>

export const UntagResourceRequestSchema = v.object({
  resourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(v.any(), v.description('The ARN of the resource.')),
  ]),
  tagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(
      v.any(),
      v.description('A list of the keys of the tags to be removed from the resource.'),
    ),
  ]),
})

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAccountAuditConfigurationRequestSchema = v.partial(
  v.object({
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the role that grants permission to IoT to access information about your devices, policies, certificates, and other items as required when performing an audit.',
        ),
      ),
    ]),
    auditNotificationTargetConfigurations: v.intersect([
      AuditNotificationTargetConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description('Information about the targets to which audit notifications are sent.'),
      ),
    ]),
    auditCheckConfigurations: v.intersect([
      AuditCheckConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies which audit checks are enabled and disabled for this account. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are currently enabled.</p> <p>Some data collection might start immediately when certain checks are enabled. When a check is disabled, any data collected so far in relation to the check is deleted.</p> <p>You cannot disable a check if it's used by any scheduled audit. You must first delete the check from the scheduled audit or delete the scheduled audit itself.</p> <p>On the first call to <code>UpdateAccountAuditConfiguration</code>, this parameter is required and must specify at least one enabled check.</p>",
        ),
      ),
    ]),
  }),
)

export type UpdateAccountAuditConfigurationRequestSchema = v.InferOutput<
  typeof UpdateAccountAuditConfigurationRequestSchema
>

export const UpdateAuditSuppressionRequestSchema = v.object({
  checkName: AuditCheckNameSchema,
  resourceIdentifier: ResourceIdentifierSchema,
  expirationDate: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The expiration date (epoch timestamp in seconds) that you want the suppression to adhere to. ',
        ),
      ),
    ]),
  ),
  suppressIndefinitely: v.optional(
    v.intersect([
      SuppressIndefinitelySchema,
      v.pipe(
        v.any(),
        v.description(' Indicates whether a suppression should exist indefinitely or not. '),
      ),
    ]),
  ),
  description: v.optional(
    v.intersect([
      AuditDescriptionSchema,
      v.pipe(v.any(), v.description(' The description of the audit suppression. ')),
    ]),
  ),
})

export type UpdateAuditSuppressionRequestSchema = v.InferOutput<
  typeof UpdateAuditSuppressionRequestSchema
>

export const UpdateAuthorizerRequestSchema = v.partial(
  v.object({
    authorizerFunctionArn: v.intersect([
      AuthorizerFunctionArnSchema,
      v.pipe(v.any(), v.description("The ARN of the authorizer's Lambda function.")),
    ]),
    tokenKeyName: v.intersect([
      TokenKeyNameSchema,
      v.pipe(v.any(), v.description('The key used to extract the token from the HTTP headers. ')),
    ]),
    tokenSigningPublicKeys: v.intersect([
      PublicKeyMapSchema,
      v.pipe(v.any(), v.description('The public keys used to verify the token signature.')),
    ]),
    status: v.intersect([
      AuthorizerStatusSchema,
      v.pipe(v.any(), v.description('The status of the update authorizer request.')),
    ]),
    enableCachingForHttp: v.intersect([
      EnableCachingForHttpSchema,
      v.pipe(
        v.any(),
        v.description(
          'When <code>true</code>, the result from the authorizer’s Lambda function is cached for the time specified in <code>refreshAfterInSeconds</code>. The cached result is used while the device reuses the same HTTP connection.',
        ),
      ),
    ]),
  }),
)

export type UpdateAuthorizerRequestSchema = v.InferOutput<typeof UpdateAuthorizerRequestSchema>

export const UpdateBillingGroupRequestSchema = v.object({
  billingGroupProperties: v.intersect([
    BillingGroupPropertiesSchema,
    v.pipe(v.any(), v.description('The properties of the billing group.')),
  ]),
  expectedVersion: v.optional(
    v.intersect([
      OptionalVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The expected version of the billing group. If the version of the billing group does not match the expected version specified in the request, the <code>UpdateBillingGroup</code> request is rejected with a <code>VersionConflictException</code>.',
        ),
      ),
    ]),
  ),
})

export type UpdateBillingGroupRequestSchema = v.InferOutput<typeof UpdateBillingGroupRequestSchema>

export const UpdateCACertificateRequestSchema = v.pipe(
  v.partial(
    v.object({
      registrationConfig: v.intersect([
        RegistrationConfigSchema,
        v.pipe(v.any(), v.description('Information about the registration configuration.')),
      ]),
      removeAutoRegistration: v.intersect([
        RemoveAutoRegistrationSchema,
        v.pipe(v.any(), v.description('If true, removes auto registration.')),
      ]),
    }),
  ),
  v.description('The input to the UpdateCACertificate operation.'),
)

export type UpdateCACertificateRequestSchema = v.InferOutput<
  typeof UpdateCACertificateRequestSchema
>

export const UpdateCertificateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the UpdateCertificate operation.'),
)

export type UpdateCertificateRequestSchema = v.InferOutput<typeof UpdateCertificateRequestSchema>

export const UpdateCustomMetricRequestSchema = v.object({
  displayName: v.intersect([
    CustomMetricDisplayNameSchema,
    v.pipe(
      v.any(),
      v.description(
        " Field represents a friendly name in the console for the custom metric, it doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. Can be updated. ",
      ),
    ),
  ]),
})

export type UpdateCustomMetricRequestSchema = v.InferOutput<typeof UpdateCustomMetricRequestSchema>

export const UpdateDimensionRequestSchema = v.object({
  stringValues: v.intersect([
    DimensionStringValuesSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
      ),
    ),
  ]),
})

export type UpdateDimensionRequestSchema = v.InferOutput<typeof UpdateDimensionRequestSchema>

export const UpdateDomainConfigurationRequestSchema = v.partial(
  v.object({
    authorizerConfig: v.intersect([
      AuthorizerConfigSchema,
      v.pipe(
        v.any(),
        v.description('An object that specifies the authorization service for a domain.'),
      ),
    ]),
    domainConfigurationStatus: v.intersect([
      DomainConfigurationStatusSchema,
      v.pipe(
        v.any(),
        v.description('The status to which the domain configuration should be updated.'),
      ),
    ]),
    removeAuthorizerConfig: v.intersect([
      RemoveAuthorizerConfigSchema,
      v.pipe(v.any(), v.description('Removes the authorization configuration from a domain.')),
    ]),
  }),
)

export type UpdateDomainConfigurationRequestSchema = v.InferOutput<
  typeof UpdateDomainConfigurationRequestSchema
>

export const UpdateDynamicThingGroupRequestSchema = v.object({
  thingGroupProperties: v.intersect([
    ThingGroupPropertiesSchema,
    v.pipe(v.any(), v.description('The dynamic thing group properties to update.')),
  ]),
  expectedVersion: v.optional(
    v.intersect([
      OptionalVersionSchema,
      v.pipe(v.any(), v.description('The expected version of the dynamic thing group to update.')),
    ]),
  ),
  indexName: v.optional(
    v.intersect([
      IndexNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The dynamic thing group index to update.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
        ),
      ),
    ]),
  ),
  queryString: v.optional(
    v.intersect([
      QueryStringSchema,
      v.pipe(v.any(), v.description('The dynamic thing group search query string to update.')),
    ]),
  ),
  queryVersion: v.optional(
    v.intersect([
      QueryVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The dynamic thing group query version to update.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
        ),
      ),
    ]),
  ),
})

export type UpdateDynamicThingGroupRequestSchema = v.InferOutput<
  typeof UpdateDynamicThingGroupRequestSchema
>

export const UpdateEventConfigurationsRequestSchema = v.partial(
  v.object({
    eventConfigurations: v.intersect([
      EventConfigurationsSchema,
      v.pipe(v.any(), v.description('The new event configuration values.')),
    ]),
  }),
)

export type UpdateEventConfigurationsRequestSchema = v.InferOutput<
  typeof UpdateEventConfigurationsRequestSchema
>

export const UpdateFleetMetricRequestSchema = v.object({
  queryString: v.optional(
    v.intersect([QueryStringSchema, v.pipe(v.any(), v.description('The search query string.'))]),
  ),
  aggregationType: v.optional(
    v.intersect([
      AggregationTypeSchema,
      v.pipe(v.any(), v.description('The type of the aggregation query.')),
    ]),
  ),
  period: v.optional(
    v.intersect([
      FleetMetricPeriodSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
        ),
      ),
    ]),
  ),
  aggregationField: v.optional(
    v.intersect([
      AggregationFieldSchema,
      v.pipe(v.any(), v.description('The field to aggregate.')),
    ]),
  ),
  description: v.optional(
    v.intersect([
      FleetMetricDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the fleet metric.')),
    ]),
  ),
  queryVersion: v.optional(
    v.intersect([QueryVersionSchema, v.pipe(v.any(), v.description('The version of the query.'))]),
  ),
  indexName: v.intersect([
    IndexNameSchema,
    v.pipe(v.any(), v.description('The name of the index to search.')),
  ]),
  unit: v.optional(
    v.intersect([
      FleetMetricUnitSchema,
      v.pipe(
        v.any(),
        v.description(
          'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>.',
        ),
      ),
    ]),
  ),
  expectedVersion: v.optional(
    v.intersect([
      OptionalVersionSchema,
      v.pipe(
        v.any(),
        v.description('The expected version of the fleet metric record in the registry.'),
      ),
    ]),
  ),
})

export type UpdateFleetMetricRequestSchema = v.InferOutput<typeof UpdateFleetMetricRequestSchema>

export const UpdateIndexingConfigurationRequestSchema = v.partial(
  v.object({
    thingIndexingConfiguration: v.intersect([
      ThingIndexingConfigurationSchema,
      v.pipe(v.any(), v.description('Thing indexing configuration.')),
    ]),
    thingGroupIndexingConfiguration: v.intersect([
      ThingGroupIndexingConfigurationSchema,
      v.pipe(v.any(), v.description('Thing group indexing configuration.')),
    ]),
  }),
)

export type UpdateIndexingConfigurationRequestSchema = v.InferOutput<
  typeof UpdateIndexingConfigurationRequestSchema
>

export const UpdateJobRequestSchema = v.partial(
  v.object({
    description: v.intersect([
      JobDescriptionSchema,
      v.pipe(v.any(), v.description('A short text description of the job.')),
    ]),
    presignedUrlConfig: v.intersect([
      PresignedUrlConfigSchema,
      v.pipe(v.any(), v.description('Configuration information for pre-signed S3 URLs.')),
    ]),
    jobExecutionsRolloutConfig: v.intersect([
      JobExecutionsRolloutConfigSchema,
      v.pipe(v.any(), v.description('Allows you to create a staged rollout of the job.')),
    ]),
    abortConfig: v.intersect([
      AbortConfigSchema,
      v.pipe(v.any(), v.description('Allows you to create criteria to abort a job.')),
    ]),
    timeoutConfig: v.intersect([
      TimeoutConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the amount of time each device has to finish its execution of the job. The timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the time expires, it will be automatically set to <code>TIMED_OUT</code>. ',
        ),
      ),
    ]),
    jobExecutionsRetryConfig: v.intersect([
      JobExecutionsRetryConfigSchema,
      v.pipe(v.any(), v.description('Allows you to create the criteria to retry a job.')),
    ]),
  }),
)

export type UpdateJobRequestSchema = v.InferOutput<typeof UpdateJobRequestSchema>

export const UpdateMitigationActionRequestSchema = v.partial(
  v.object({
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the IAM role that is used to apply the mitigation action.'),
      ),
    ]),
    actionParams: v.intersect([
      MitigationActionParamsSchema,
      v.pipe(
        v.any(),
        v.description('Defines the type of action and the parameters for that action.'),
      ),
    ]),
  }),
)

export type UpdateMitigationActionRequestSchema = v.InferOutput<
  typeof UpdateMitigationActionRequestSchema
>

export const UpdateProvisioningTemplateRequestSchema = v.partial(
  v.object({
    description: v.intersect([
      TemplateDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the provisioning template.')),
    ]),
    enabled: v.intersect([
      EnabledSchema,
      v.pipe(v.any(), v.description('True to enable the provisioning template, otherwise false.')),
    ]),
    defaultVersionId: v.intersect([
      TemplateVersionIdSchema,
      v.pipe(v.any(), v.description('The ID of the default provisioning template version.')),
    ]),
    provisioningRoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the role associated with the provisioning template. This IoT role grants permission to provision a device.',
        ),
      ),
    ]),
    preProvisioningHook: v.intersect([
      ProvisioningHookSchema,
      v.pipe(
        v.any(),
        v.description(
          'Updates the pre-provisioning hook template. Only supports template of type <code>FLEET_PROVISIONING</code>. For more information about provisioning template types, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CreateProvisioningTemplate.html#iot-CreateProvisioningTemplate-request-type">type</a>.',
        ),
      ),
    ]),
    removePreProvisioningHook: v.intersect([
      RemoveHookSchema,
      v.pipe(v.any(), v.description('Removes pre-provisioning hook template.')),
    ]),
  }),
)

export type UpdateProvisioningTemplateRequestSchema = v.InferOutput<
  typeof UpdateProvisioningTemplateRequestSchema
>

export const UpdateRoleAliasRequestSchema = v.partial(
  v.object({
    roleArn: v.intersect([RoleArnSchema, v.pipe(v.any(), v.description('The role ARN.'))]),
    credentialDurationSeconds: v.intersect([
      CredentialDurationSecondsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The number of seconds the credential will be valid.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
        ),
      ),
    ]),
  }),
)

export type UpdateRoleAliasRequestSchema = v.InferOutput<typeof UpdateRoleAliasRequestSchema>

export const UpdateScheduledAuditRequestSchema = v.partial(
  v.object({
    frequency: v.intersect([
      AuditFrequencySchema,
      v.pipe(
        v.any(),
        v.description(
          'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code>, or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
        ),
      ),
    ]),
    dayOfMonth: v.intersect([
      DayOfMonthSchema,
      v.pipe(
        v.any(),
        v.description(
          'The day of the month on which the scheduled audit takes place. This can be <code>1</code> through <code>31</code> or <code>LAST</code>. This field is required if the <code>frequency</code> parameter is set to <code>MONTHLY</code>. If days 29-31 are specified, and the month does not have that many days, the audit takes place on the "LAST" day of the month.',
        ),
      ),
    ]),
    dayOfWeek: v.intersect([
      DayOfWeekSchema,
      v.pipe(
        v.any(),
        v.description(
          'The day of the week on which the scheduled audit takes place. This can be one of <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the "frequency" parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
        ),
      ),
    ]),
    targetCheckNames: v.intersect([
      TargetAuditCheckNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
        ),
      ),
    ]),
  }),
)

export type UpdateScheduledAuditRequestSchema = v.InferOutput<
  typeof UpdateScheduledAuditRequestSchema
>

export const UpdateSecurityProfileRequestSchema = v.partial(
  v.object({
    securityProfileDescription: v.intersect([
      SecurityProfileDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the security profile.')),
    ]),
    behaviors: v.intersect([
      BehaviorsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
        ),
      ),
    ]),
    alertTargets: v.intersect([
      AlertTargetsSchema,
      v.pipe(
        v.any(),
        v.description('Where the alerts are sent. (Alerts are always sent to the console.)'),
      ),
    ]),
    additionalMetricsToRetain: v.intersect([
      AdditionalMetricsToRetainListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p> <i>Please use <a>UpdateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>Use additionalMetricsToRetainV2.",
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    additionalMetricsToRetainV2: v.intersect([
      AdditionalMetricsToRetainV2ListSchema,
      v.pipe(
        v.any(),
        v.description(
          "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's behaviors, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
        ),
      ),
    ]),
    deleteBehaviors: v.intersect([
      DeleteBehaviorsSchema,
      v.pipe(
        v.any(),
        v.description(
          'If true, delete all <code>behaviors</code> defined for this security profile. If any <code>behaviors</code> are defined in the current invocation, an exception occurs.',
        ),
      ),
    ]),
    deleteAlertTargets: v.intersect([
      DeleteAlertTargetsSchema,
      v.pipe(
        v.any(),
        v.description(
          'If true, delete all <code>alertTargets</code> defined for this security profile. If any <code>alertTargets</code> are defined in the current invocation, an exception occurs.',
        ),
      ),
    ]),
    deleteAdditionalMetricsToRetain: v.intersect([
      DeleteAdditionalMetricsToRetainSchema,
      v.pipe(
        v.any(),
        v.description(
          'If true, delete all <code>additionalMetricsToRetain</code> defined for this security profile. If any <code>additionalMetricsToRetain</code> are defined in the current invocation, an exception occurs.',
        ),
      ),
    ]),
  }),
)

export type UpdateSecurityProfileRequestSchema = v.InferOutput<
  typeof UpdateSecurityProfileRequestSchema
>

export const UpdateStreamRequestSchema = v.partial(
  v.object({
    description: v.intersect([
      StreamDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the stream.')),
    ]),
    files: v.intersect([
      StreamFilesSchema,
      v.pipe(v.any(), v.description('The files associated with the stream.')),
    ]),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'An IAM role that allows the IoT service principal assumes to access your S3 files.',
        ),
      ),
    ]),
  }),
)

export type UpdateStreamRequestSchema = v.InferOutput<typeof UpdateStreamRequestSchema>

export const UpdateThingGroupRequestSchema = v.object({
  thingGroupProperties: v.intersect([
    ThingGroupPropertiesSchema,
    v.pipe(v.any(), v.description('The thing group properties.')),
  ]),
  expectedVersion: v.optional(
    v.intersect([
      OptionalVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The expected version of the thing group. If this does not match the version of the thing group being updated, the update will fail.',
        ),
      ),
    ]),
  ),
})

export type UpdateThingGroupRequestSchema = v.InferOutput<typeof UpdateThingGroupRequestSchema>

export const UpdateThingGroupsForThingRequestSchema = v.partial(
  v.object({
    thingName: v.intersect([
      ThingNameSchema,
      v.pipe(v.any(), v.description('The thing whose group memberships will be updated.')),
    ]),
    thingGroupsToAdd: v.intersect([
      ThingGroupListSchema,
      v.pipe(v.any(), v.description('The groups to which the thing will be added.')),
    ]),
    thingGroupsToRemove: v.intersect([
      ThingGroupListSchema,
      v.pipe(v.any(), v.description('The groups from which the thing will be removed.')),
    ]),
    overrideDynamicGroups: v.intersect([
      OverrideDynamicGroupsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
        ),
      ),
    ]),
  }),
)

export type UpdateThingGroupsForThingRequestSchema = v.InferOutput<
  typeof UpdateThingGroupsForThingRequestSchema
>

export const UpdateThingRequestSchema = v.pipe(
  v.partial(
    v.object({
      thingTypeName: v.intersect([
        ThingTypeNameSchema,
        v.pipe(v.any(), v.description('The name of the thing type.')),
      ]),
      attributePayload: v.intersect([
        AttributePayloadSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of thing attributes, a JSON string containing name-value pairs. For example:</p> <p> <code>{\\"attributes\\":{\\"name1\\":\\"value2\\"}}</code> </p> <p>This data is used to add new attributes or update existing attributes.</p>',
          ),
        ),
      ]),
      expectedVersion: v.intersect([
        OptionalVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The expected version of the thing record in the registry. If the version of the record in the registry does not match the expected version specified in the request, the <code>UpdateThing</code> request is rejected with a <code>VersionConflictException</code>.',
          ),
        ),
      ]),
      removeThingType: v.intersect([
        RemoveThingTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Remove a thing type association. If <b>true</b>, the association is removed.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The input for the UpdateThing operation.'),
)

export type UpdateThingRequestSchema = v.InferOutput<typeof UpdateThingRequestSchema>

export const UpdateTopicRuleDestinationRequestSchema = v.object({
  arn: v.intersect([
    AwsArnSchema,
    v.pipe(v.any(), v.description('The ARN of the topic rule destination.')),
  ]),
  status: v.intersect([
    TopicRuleDestinationStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The status of the topic rule destination. Valid values are:</p> <dl> <dt>IN_PROGRESS</dt> <dd> <p>A topic rule destination was created but has not been confirmed. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> <dt>ENABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is allowed. You can set <code>status</code> to <code>DISABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>DISABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is not allowed. You can set <code>status</code> to <code>ENABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>ERROR</dt> <dd> <p>Confirmation could not be completed, for example if the confirmation timed out. You can call <code>GetTopicRuleDestination</code> for details about the error. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> </dl>',
      ),
    ),
  ]),
})

export type UpdateTopicRuleDestinationRequestSchema = v.InferOutput<
  typeof UpdateTopicRuleDestinationRequestSchema
>

export const ValidateSecurityProfileBehaviorsRequestSchema = v.object({
  behaviors: v.intersect([
    BehaviorsSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
      ),
    ),
  ]),
})

export type ValidateSecurityProfileBehaviorsRequestSchema = v.InferOutput<
  typeof ValidateSecurityProfileBehaviorsRequestSchema
>
