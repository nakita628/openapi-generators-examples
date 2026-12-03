import { type } from 'arktype'

export const AssociateDRTLogBucketResponseSchema = type({})

export type AssociateDRTLogBucketResponseSchema = typeof AssociateDRTLogBucketResponseSchema.infer

export const LogBucketSchema = type('string')
  .and(
    /^([a-z]|(\d(?!\d{0,2}\.\d{1,3}\.\d{1,3}\.\d{1,3})))([a-z\d]|(\.(?!(\.|-)))|(-(?!\.))){1,61}[a-z\d]$/,
  )
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type LogBucketSchema = typeof LogBucketSchema.infer

export const AssociateDRTLogBucketRequestSchema = type({
  LogBucket: type(LogBucketSchema).and(
    type('unknown').describe('The Amazon S3 bucket that contains the logs that you want to share.'),
  ),
})

export type AssociateDRTLogBucketRequestSchema = typeof AssociateDRTLogBucketRequestSchema.infer

export const InternalErrorExceptionSchema = type('unknown')

export type InternalErrorExceptionSchema = typeof InternalErrorExceptionSchema.infer

export const InvalidOperationExceptionSchema = type('unknown')

export type InvalidOperationExceptionSchema = typeof InvalidOperationExceptionSchema.infer

export const NoAssociatedRoleExceptionSchema = type('unknown')

export type NoAssociatedRoleExceptionSchema = typeof NoAssociatedRoleExceptionSchema.infer

export const LimitsExceededExceptionSchema = type('unknown')

export type LimitsExceededExceptionSchema = typeof LimitsExceededExceptionSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterExceptionSchema = typeof InvalidParameterExceptionSchema.infer

export const AccessDeniedForDependencyExceptionSchema = type('unknown')

export type AccessDeniedForDependencyExceptionSchema =
  typeof AccessDeniedForDependencyExceptionSchema.infer

export const OptimisticLockExceptionSchema = type('unknown')

export type OptimisticLockExceptionSchema = typeof OptimisticLockExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const AssociateDRTRoleResponseSchema = type({})

export type AssociateDRTRoleResponseSchema = typeof AssociateDRTRoleResponseSchema.infer

export const RoleArnSchema = type('string')
  .and(/^arn:aws:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RoleArnSchema = typeof RoleArnSchema.infer

export const AssociateDRTRoleRequestSchema = type({
  RoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the role the SRT will use to access your Amazon Web Services account.</p> <p>Prior to making the <code>AssociateDRTRole</code> request, you must attach the <a href="https://console.aws.amazon.com/iam/home?#/policies/arn:aws:iam::aws:policy/service-role/AWSShieldDRTAccessPolicy">AWSShieldDRTAccessPolicy</a> managed policy to this role. For more information see <a href=" https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_manage-attach-detach.html">Attaching and Detaching IAM Policies</a>.</p>',
    ),
  ),
})

export type AssociateDRTRoleRequestSchema = typeof AssociateDRTRoleRequestSchema.infer

export const AssociateHealthCheckResponseSchema = type({})

export type AssociateHealthCheckResponseSchema = typeof AssociateHealthCheckResponseSchema.infer

export const ProtectionIdSchema = type('string')
  .and(/[a-zA-Z0-9\\-]*/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type ProtectionIdSchema = typeof ProtectionIdSchema.infer

export const HealthCheckArnSchema = type('string')
  .and(/^arn:aws:route53:::healthcheck\/\S{36}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type HealthCheckArnSchema = typeof HealthCheckArnSchema.infer

export const AssociateHealthCheckRequestSchema = type({
  ProtectionId: type(ProtectionIdSchema).and(
    type('unknown').describe(
      'The unique identifier (ID) for the <a>Protection</a> object to add the health check association to. ',
    ),
  ),
  HealthCheckArn: type(HealthCheckArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the health check to associate with the protection.',
    ),
  ),
})

export type AssociateHealthCheckRequestSchema = typeof AssociateHealthCheckRequestSchema.infer

export const InvalidResourceExceptionSchema = type('unknown')

export type InvalidResourceExceptionSchema = typeof InvalidResourceExceptionSchema.infer

export const AssociateProactiveEngagementDetailsResponseSchema = type({})

export type AssociateProactiveEngagementDetailsResponseSchema =
  typeof AssociateProactiveEngagementDetailsResponseSchema.infer

export const EmailAddressSchema = type('string')
  .and(/^\S+@\S+\.\S+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))

export type EmailAddressSchema = typeof EmailAddressSchema.infer

export const PhoneNumberSchema = type('string')
  .and(/^\+[1-9]\d{1,14}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))

export type PhoneNumberSchema = typeof PhoneNumberSchema.infer

export const ContactNotesSchema = type('string')
  .and(/^[\w\s\.\-,:\/()+@]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ContactNotesSchema = typeof ContactNotesSchema.infer

export const EmergencyContactSchema = type({
  EmailAddress: type(EmailAddressSchema).and(
    type('unknown').describe('The email address for the contact.'),
  ),
  'PhoneNumber?': type(PhoneNumberSchema).and(
    type('unknown').describe('The phone number for the contact.'),
  ),
  'ContactNotes?': type(ContactNotesSchema).and(
    type('unknown').describe('Additional notes regarding the contact. '),
  ),
}).describe(
  'Contact information that the SRT can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.',
)

export type EmergencyContactSchema = typeof EmergencyContactSchema.infer

export const EmergencyContactListSchema = type(type(EmergencyContactSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type EmergencyContactListSchema = typeof EmergencyContactListSchema.infer

export const AssociateProactiveEngagementDetailsRequestSchema = type({
  EmergencyContactList: type(EmergencyContactListSchema).and(
    type('unknown').describe(
      '<p>A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you for escalations to the SRT and to initiate proactive customer support. </p> <p>To enable proactive engagement, the contact list must include at least one phone number.</p> <note> <p>The contacts that you provide here replace any contacts that were already defined. If you already have contacts defined and want to use them, retrieve the list using <code>DescribeEmergencyContactSettings</code> and then provide it here. </p> </note>',
    ),
  ),
})

export type AssociateProactiveEngagementDetailsRequestSchema =
  typeof AssociateProactiveEngagementDetailsRequestSchema.infer

export const CreateProtectionResponseSchema = type({
  'ProtectionId?': type(ProtectionIdSchema).and(
    type('unknown').describe(
      'The unique identifier (ID) for the <a>Protection</a> object that is created.',
    ),
  ),
})

export type CreateProtectionResponseSchema = typeof CreateProtectionResponseSchema.infer

export const ProtectionNameSchema = type('string')
  .and(/[ a-zA-Z0-9_\\.\\-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ProtectionNameSchema = typeof ProtectionNameSchema.infer

export const ResourceArnSchema = type('string')
  .and(/^arn:aws.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ResourceArnSchema = typeof ResourceArnSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeySchema = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueSchema = typeof TagValueSchema.infer

export const TagSchema = type({
  'Key?': type(TagKeySchema).and(
    type('unknown').describe(
      'Part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
    ),
  ),
  'Value?': type(TagValueSchema).and(
    type('unknown').describe(
      'Part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive.',
    ),
  ),
}).describe(
  'A tag associated with an Amazon Web Services resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing or other management. Typically, the tag key represents a category, such as "environment", and the tag value represents a specific value within that category, such as "test," "development," or "production". Or you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.',
)

export type TagSchema = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagListSchema = typeof TagListSchema.infer

export const CreateProtectionRequestSchema = type({
  Name: type(ProtectionNameSchema).and(
    type('unknown').describe('Friendly name for the <code>Protection</code> you are creating.'),
  ),
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The ARN (Amazon Resource Name) of the resource to be protected.</p> <p>The ARN should be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:aws:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Elastic Load Balancer (Classic Load Balancer): <code>arn:aws:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/<i>load-balancer-name</i> </code> </p> </li> <li> <p>For an Amazon CloudFront distribution: <code>arn:aws:cloudfront::<i>account-id</i>:distribution/<i>distribution-id</i> </code> </p> </li> <li> <p>For an Global Accelerator standard accelerator: <code>arn:aws:globalaccelerator::<i>account-id</i>:accelerator/<i>accelerator-id</i> </code> </p> </li> <li> <p>For Amazon Route 53: <code>arn:aws:route53:::hostedzone/<i>hosted-zone-id</i> </code> </p> </li> <li> <p>For an Elastic IP address: <code>arn:aws:ec2:<i>region</i>:<i>account-id</i>:eip-allocation/<i>allocation-id</i> </code> </p> </li> </ul>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'One or more tag key-value pairs for the <a>Protection</a> object that is created.',
    ),
  ),
})

export type CreateProtectionRequestSchema = typeof CreateProtectionRequestSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown')

export type ResourceAlreadyExistsExceptionSchema = typeof ResourceAlreadyExistsExceptionSchema.infer

export const CreateProtectionGroupResponseSchema = type({})

export type CreateProtectionGroupResponseSchema = typeof CreateProtectionGroupResponseSchema.infer

export const ProtectionGroupIdSchema = type('string')
  .and(/[a-zA-Z0-9\\-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type ProtectionGroupIdSchema = typeof ProtectionGroupIdSchema.infer

export const ProtectionGroupAggregationSchema = type("'SUM' | 'MEAN' | 'MAX'")

export type ProtectionGroupAggregationSchema = typeof ProtectionGroupAggregationSchema.infer

export const ProtectionGroupPatternSchema = type("'ALL' | 'ARBITRARY' | 'BY_RESOURCE_TYPE'")

export type ProtectionGroupPatternSchema = typeof ProtectionGroupPatternSchema.infer

export const ProtectedResourceTypeSchema = type(
  "'CLOUDFRONT_DISTRIBUTION' | 'ROUTE_53_HOSTED_ZONE' | 'ELASTIC_IP_ALLOCATION' | 'CLASSIC_LOAD_BALANCER' | 'APPLICATION_LOAD_BALANCER' | 'GLOBAL_ACCELERATOR'",
)

export type ProtectedResourceTypeSchema = typeof ProtectedResourceTypeSchema.infer

export const ProtectionGroupMembersSchema = type(type(ResourceArnSchema).array()).and(
  type('0 <= unknown[] <= 10000'),
)

export type ProtectionGroupMembersSchema = typeof ProtectionGroupMembersSchema.infer

export const CreateProtectionGroupRequestSchema = type({
  ProtectionGroupId: type(ProtectionGroupIdSchema).and(
    type('unknown').describe(
      'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
    ),
  ),
  Aggregation: type(ProtectionGroupAggregationSchema).and(
    type('unknown').describe(
      "<p>Defines how Shield combines resource data for the group in order to detect, mitigate, and report events.</p> <ul> <li> <p>Sum - Use the total traffic across the group. This is a good choice for most cases. Examples include Elastic IP addresses for EC2 instances that scale manually or automatically.</p> </li> <li> <p>Mean - Use the average of the traffic across the group. This is a good choice for resources that share traffic uniformly. Examples include accelerators and load balancers.</p> </li> <li> <p>Max - Use the highest traffic from each resource. This is useful for resources that don't share traffic and for resources that share that traffic in a non-uniform way. Examples include Amazon CloudFront and origin resources for CloudFront distributions.</p> </li> </ul>",
    ),
  ),
  Pattern: type(ProtectionGroupPatternSchema).and(
    type('unknown').describe(
      'The criteria to use to choose the protected resources for inclusion in the group. You can include all resources that have protections, provide a list of resource Amazon Resource Names (ARNs), or include all resources of a specified resource type. ',
    ),
  ),
  'ResourceType?': type(ProtectedResourceTypeSchema).and(
    type('unknown').describe(
      'The resource type to include in the protection group. All protected resources of this type are included in the protection group. Newly protected resources of this type are automatically added to the group. You must set this when you set <code>Pattern</code> to <code>BY_RESOURCE_TYPE</code> and you must not set it for any other <code>Pattern</code> setting. ',
    ),
  ),
  'Members?': type(ProtectionGroupMembersSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the resources to include in the protection group. You must set this when you set <code>Pattern</code> to <code>ARBITRARY</code> and you must not set it for any other <code>Pattern</code> setting. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('One or more tag key-value pairs for the protection group.'),
  ),
})

export type CreateProtectionGroupRequestSchema = typeof CreateProtectionGroupRequestSchema.infer

export const CreateSubscriptionResponseSchema = type({})

export type CreateSubscriptionResponseSchema = typeof CreateSubscriptionResponseSchema.infer

export const CreateSubscriptionRequestSchema = type({})

export type CreateSubscriptionRequestSchema = typeof CreateSubscriptionRequestSchema.infer

export const DeleteProtectionResponseSchema = type({})

export type DeleteProtectionResponseSchema = typeof DeleteProtectionResponseSchema.infer

export const DeleteProtectionRequestSchema = type({
  ProtectionId: type(ProtectionIdSchema).and(
    type('unknown').describe(
      'The unique identifier (ID) for the <a>Protection</a> object to be deleted.',
    ),
  ),
})

export type DeleteProtectionRequestSchema = typeof DeleteProtectionRequestSchema.infer

export const DeleteProtectionGroupResponseSchema = type({})

export type DeleteProtectionGroupResponseSchema = typeof DeleteProtectionGroupResponseSchema.infer

export const DeleteProtectionGroupRequestSchema = type({
  ProtectionGroupId: type(ProtectionGroupIdSchema).and(
    type('unknown').describe(
      'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
    ),
  ),
})

export type DeleteProtectionGroupRequestSchema = typeof DeleteProtectionGroupRequestSchema.infer

export const DeleteSubscriptionResponseSchema = type({})

export type DeleteSubscriptionResponseSchema = typeof DeleteSubscriptionResponseSchema.infer

export const DeleteSubscriptionRequestSchema = type({})

export type DeleteSubscriptionRequestSchema = typeof DeleteSubscriptionRequestSchema.infer

export const LockedSubscriptionExceptionSchema = type('unknown')

export type LockedSubscriptionExceptionSchema = typeof LockedSubscriptionExceptionSchema.infer

export const AttackIdSchema = type('string')
  .and(/[a-zA-Z0-9\\-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type AttackIdSchema = typeof AttackIdSchema.infer

export const SubResourceTypeSchema = type("'IP' | 'URL'")

export type SubResourceTypeSchema = typeof SubResourceTypeSchema.infer

export const StringSchema = type('string')

export type StringSchema = typeof StringSchema.infer

export const DoubleSchema = type('number')

export type DoubleSchema = typeof DoubleSchema.infer

export const IntegerSchema = type('number.integer')

export type IntegerSchema = typeof IntegerSchema.infer

export const SummarizedCounterSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The counter name.')),
  'Max?': type(DoubleSchema).and(
    type('unknown').describe('The maximum value of the counter for a specified time period.'),
  ),
  'Average?': type(DoubleSchema).and(
    type('unknown').describe('The average value of the counter for a specified time period.'),
  ),
  'Sum?': type(DoubleSchema).and(
    type('unknown').describe('The total of counter values for a specified time period.'),
  ),
  'N?': type(IntegerSchema).and(
    type('unknown').describe('The number of counters for a specified time period.'),
  ),
  'Unit?': type(StringSchema).and(type('unknown').describe('The unit of the counters.')),
}).describe('The counter that describes a DDoS attack.')

export type SummarizedCounterSchema = typeof SummarizedCounterSchema.infer

export const SummarizedCounterListSchema = type(SummarizedCounterSchema).array()

export type SummarizedCounterListSchema = typeof SummarizedCounterListSchema.infer

export const SummarizedAttackVectorSchema = type({
  VectorType: type(StringSchema).and(
    type('unknown').describe('The attack type, for example, SNMP reflection or SYN flood.'),
  ),
  'VectorCounters?': type(SummarizedCounterListSchema).and(
    type('unknown').describe('The list of counters that describe the details of the attack.'),
  ),
}).describe('A summary of information about the attack.')

export type SummarizedAttackVectorSchema = typeof SummarizedAttackVectorSchema.infer

export const SummarizedAttackVectorListSchema = type(SummarizedAttackVectorSchema).array()

export type SummarizedAttackVectorListSchema = typeof SummarizedAttackVectorListSchema.infer

export const SubResourceSummarySchema = type({
  'Type?': type(SubResourceTypeSchema).and(
    type('unknown').describe('The <code>SubResource</code> type.'),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe('The unique identifier (ID) of the <code>SubResource</code>.'),
  ),
  'AttackVectors?': type(SummarizedAttackVectorListSchema).and(
    type('unknown').describe('The list of attack types and associated counters.'),
  ),
  'Counters?': type(SummarizedCounterListSchema).and(
    type('unknown').describe('The counters that describe the details of the attack.'),
  ),
}).describe('The attack information for the specified SubResource.')

export type SubResourceSummarySchema = typeof SubResourceSummarySchema.infer

export const SubResourceSummaryListSchema = type(SubResourceSummarySchema).array()

export type SubResourceSummaryListSchema = typeof SubResourceSummaryListSchema.infer

export const AttackTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type AttackTimestampSchema = typeof AttackTimestampSchema.infer

export const AttackLayerSchema = type("'NETWORK' | 'APPLICATION'")

export type AttackLayerSchema = typeof AttackLayerSchema.infer

export const AttackPropertyIdentifierSchema = type(
  "'DESTINATION_URL' | 'REFERRER' | 'SOURCE_ASN' | 'SOURCE_COUNTRY' | 'SOURCE_IP_ADDRESS' | 'SOURCE_USER_AGENT' | 'WORDPRESS_PINGBACK_REFLECTOR' | 'WORDPRESS_PINGBACK_SOURCE'",
)

export type AttackPropertyIdentifierSchema = typeof AttackPropertyIdentifierSchema.infer

export const LongSchema = type('number.integer')

export type LongSchema = typeof LongSchema.infer

export const ContributorSchema = type({
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      "The name of the contributor. The type of name that you'll find here depends on the <code>AttackPropertyIdentifier</code> setting in the <code>AttackProperty</code> where this contributor is defined. For example, if the <code>AttackPropertyIdentifier</code> is <code>SOURCE_COUNTRY</code>, the <code>Name</code> could be <code>United States</code>.",
    ),
  ),
  'Value?': type(LongSchema).and(
    type('unknown').describe(
      'The contribution of this contributor expressed in <a>Protection</a> units. For example <code>10,000</code>.',
    ),
  ),
}).describe('A contributor to the attack and their contribution. ')

export type ContributorSchema = typeof ContributorSchema.infer

export const TopContributorsSchema = type(ContributorSchema).array()

export type TopContributorsSchema = typeof TopContributorsSchema.infer

export const UnitSchema = type("'BITS' | 'BYTES' | 'PACKETS' | 'REQUESTS'")

export type UnitSchema = typeof UnitSchema.infer

export const AttackPropertySchema = type({
  'AttackLayer?': type(AttackLayerSchema).and(
    type('unknown').describe(
      '<p>The type of Shield event that was observed. <code>NETWORK</code> indicates layer 3 and layer 4 events and <code>APPLICATION</code> indicates layer 7 events.</p> <p>For infrastructure layer events (L3 and L4 events), you can view metrics for top contributors in Amazon CloudWatch metrics. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/monitoring-cloudwatch.html#set-ddos-alarms">Shield metrics and alarms</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
  'AttackPropertyIdentifier?': type(AttackPropertyIdentifierSchema).and(
    type('unknown').describe(
      'Defines the Shield event property information that is provided. The <code>WORDPRESS_PINGBACK_REFLECTOR</code> and <code>WORDPRESS_PINGBACK_SOURCE</code> values are valid only for WordPress reflective pingback events.',
    ),
  ),
  'TopContributors?': type(TopContributorsSchema).and(
    type('unknown').describe(
      'Contributor objects for the top five contributors to a Shield event. A contributor is a source of traffic that Shield Advanced identifies as responsible for some or all of an event.',
    ),
  ),
  'Unit?': type(UnitSchema).and(
    type('unknown').describe(
      'The unit used for the <code>Contributor</code> <code>Value</code> property. ',
    ),
  ),
  'Total?': type(LongSchema).and(
    type('unknown').describe(
      'The total contributions made to this Shield event by all contributors.',
    ),
  ),
}).describe('Details of a Shield event. This is provided as part of an <a>AttackDetail</a>.')

export type AttackPropertySchema = typeof AttackPropertySchema.infer

export const AttackPropertiesSchema = type(AttackPropertySchema).array()

export type AttackPropertiesSchema = typeof AttackPropertiesSchema.infer

export const MitigationSchema = type({
  'MitigationName?': type(StringSchema).and(
    type('unknown').describe('The name of the mitigation taken for this attack.'),
  ),
}).describe('The mitigation applied to a DDoS attack.')

export type MitigationSchema = typeof MitigationSchema.infer

export const MitigationListSchema = type(MitigationSchema).array()

export type MitigationListSchema = typeof MitigationListSchema.infer

export const AttackDetailSchema = type({
  'AttackId?': type(AttackIdSchema).and(
    type('unknown').describe('The unique identifier (ID) of the attack.'),
  ),
  'ResourceArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the resource that was attacked.'),
  ),
  'SubResources?': type(SubResourceSummaryListSchema).and(
    type('unknown').describe(
      'If applicable, additional detail about the resource being attacked, for example, IP address or URL.',
    ),
  ),
  'StartTime?': type(AttackTimestampSchema).and(
    type('unknown').describe('The time the attack started, in Unix time in seconds. '),
  ),
  'EndTime?': type(AttackTimestampSchema).and(
    type('unknown').describe('The time the attack ended, in Unix time in seconds. '),
  ),
  'AttackCounters?': type(SummarizedCounterListSchema).and(
    type('unknown').describe(
      'List of counters that describe the attack for the specified time period.',
    ),
  ),
  'AttackProperties?': type(AttackPropertiesSchema).and(
    type('unknown').describe(
      '<p>The array of objects that provide details of the Shield event. </p> <p>For infrastructure layer events (L3 and L4 events), you can view metrics for top contributors in Amazon CloudWatch metrics. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/monitoring-cloudwatch.html#set-ddos-alarms">Shield metrics and alarms</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
  'Mitigations?': type(MitigationListSchema).and(
    type('unknown').describe('List of mitigation actions taken for the attack.'),
  ),
}).describe('The details of a DDoS attack.')

export type AttackDetailSchema = typeof AttackDetailSchema.infer

export const DescribeAttackResponseSchema = type({
  'Attack?': type(AttackDetailSchema).and(
    type('unknown').describe('The attack that you requested. '),
  ),
})

export type DescribeAttackResponseSchema = typeof DescribeAttackResponseSchema.infer

export const DescribeAttackRequestSchema = type({
  AttackId: type(AttackIdSchema).and(
    type('unknown').describe('The unique identifier (ID) for the attack.'),
  ),
})

export type DescribeAttackRequestSchema = typeof DescribeAttackRequestSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedExceptionSchema = typeof AccessDeniedExceptionSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampSchema = typeof TimestampSchema.infer

export const TimeRangeSchema = type({
  'FromInclusive?': type(TimestampSchema).and(
    type('unknown').describe('The start time, in Unix time in seconds. '),
  ),
  'ToExclusive?': type(TimestampSchema).and(
    type('unknown').describe('The end time, in Unix time in seconds. '),
  ),
}).describe('The time range. ')

export type TimeRangeSchema = typeof TimeRangeSchema.infer

export const AttackVolumeStatisticsSchema = type({
  Max: type(DoubleSchema).and(
    type('unknown').describe('The maximum attack volume observed for the given unit.'),
  ),
}).describe('Statistics objects for the various data types in <a>AttackVolume</a>. ')

export type AttackVolumeStatisticsSchema = typeof AttackVolumeStatisticsSchema.infer

export const AttackVolumeSchema = type({
  'BitsPerSecond?': type(AttackVolumeStatisticsSchema).and(
    type('unknown').describe(
      'A statistics object that uses bits per second as the unit. This is included for network level attacks. ',
    ),
  ),
  'PacketsPerSecond?': type(AttackVolumeStatisticsSchema).and(
    type('unknown').describe(
      'A statistics object that uses packets per second as the unit. This is included for network level attacks. ',
    ),
  ),
  'RequestsPerSecond?': type(AttackVolumeStatisticsSchema).and(
    type('unknown').describe(
      'A statistics object that uses requests per second as the unit. This is included for application level attacks, and is only available for accounts that are subscribed to Shield Advanced.',
    ),
  ),
}).describe(
  'Information about the volume of attacks during the time period, included in an <a>AttackStatisticsDataItem</a>. If the accompanying <code>AttackCount</code> in the statistics object is zero, this setting might be empty.',
)

export type AttackVolumeSchema = typeof AttackVolumeSchema.infer

export const AttackStatisticsDataItemSchema = type({
  'AttackVolume?': type(AttackVolumeSchema).and(
    type('unknown').describe(
      'Information about the volume of attacks during the time period. If the accompanying <code>AttackCount</code> is zero, this setting might be empty.',
    ),
  ),
  AttackCount: type(LongSchema).and(
    type('unknown').describe(
      'The number of attacks detected during the time period. This is always present, but might be zero. ',
    ),
  ),
}).describe(
  'A single attack statistics data record. This is returned by <a>DescribeAttackStatistics</a> along with a time range indicating the time period that the attack statistics apply to. ',
)

export type AttackStatisticsDataItemSchema = typeof AttackStatisticsDataItemSchema.infer

export const AttackStatisticsDataListSchema = type(AttackStatisticsDataItemSchema).array()

export type AttackStatisticsDataListSchema = typeof AttackStatisticsDataListSchema.infer

export const DescribeAttackStatisticsResponseSchema = type({
  TimeRange: type(TimeRangeSchema).and(type('unknown').describe('The time range of the attack.')),
  DataItems: type(AttackStatisticsDataListSchema).and(
    type('unknown').describe(
      'The data that describes the attacks detected during the time period.',
    ),
  ),
})

export type DescribeAttackStatisticsResponseSchema =
  typeof DescribeAttackStatisticsResponseSchema.infer

export const DescribeAttackStatisticsRequestSchema = type({})

export type DescribeAttackStatisticsRequestSchema =
  typeof DescribeAttackStatisticsRequestSchema.infer

export const LogBucketListSchema = type(type(LogBucketSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type LogBucketListSchema = typeof LogBucketListSchema.infer

export const DescribeDRTAccessResponseSchema = type({
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role the SRT used to access your Amazon Web Services account.',
    ),
  ),
  'LogBucketList?': type(LogBucketListSchema).and(
    type('unknown').describe('The list of Amazon S3 buckets accessed by the SRT.'),
  ),
})

export type DescribeDRTAccessResponseSchema = typeof DescribeDRTAccessResponseSchema.infer

export const DescribeDRTAccessRequestSchema = type({})

export type DescribeDRTAccessRequestSchema = typeof DescribeDRTAccessRequestSchema.infer

export const DescribeEmergencyContactSettingsResponseSchema = type({
  'EmergencyContactList?': type(EmergencyContactListSchema).and(
    type('unknown').describe(
      'A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.',
    ),
  ),
})

export type DescribeEmergencyContactSettingsResponseSchema =
  typeof DescribeEmergencyContactSettingsResponseSchema.infer

export const DescribeEmergencyContactSettingsRequestSchema = type({})

export type DescribeEmergencyContactSettingsRequestSchema =
  typeof DescribeEmergencyContactSettingsRequestSchema.infer

export const HealthCheckIdSchema = type('string')

export type HealthCheckIdSchema = typeof HealthCheckIdSchema.infer

export const HealthCheckIdsSchema = type(HealthCheckIdSchema).array()

export type HealthCheckIdsSchema = typeof HealthCheckIdsSchema.infer

export const ApplicationLayerAutomaticResponseStatusSchema = type("'ENABLED' | 'DISABLED'")

export type ApplicationLayerAutomaticResponseStatusSchema =
  typeof ApplicationLayerAutomaticResponseStatusSchema.infer

export const BlockActionSchema = type({}).describe(
  '<p>Specifies that Shield Advanced should configure its WAF rules with the WAF <code>Block</code> action. </p> <p>This is only used in the context of the <code>ResponseAction</code> setting. </p> <p>JSON specification: <code>"Block": {}</code> </p>',
)

export type BlockActionSchema = typeof BlockActionSchema.infer

export const CountActionSchema = type({}).describe(
  '<p>Specifies that Shield Advanced should configure its WAF rules with the WAF <code>Count</code> action. </p> <p>This is only used in the context of the <code>ResponseAction</code> setting. </p> <p>JSON specification: <code>"Count": {}</code> </p>',
)

export type CountActionSchema = typeof CountActionSchema.infer

export const ResponseActionSchema = type({
  'Block?': type(BlockActionSchema).and(
    type('unknown').describe(
      '<p>Specifies that Shield Advanced should configure its WAF rules with the WAF <code>Block</code> action. </p> <p>You must specify exactly one action, either <code>Block</code> or <code>Count</code>.</p>',
    ),
  ),
  'Count?': type(CountActionSchema).and(
    type('unknown').describe(
      '<p>Specifies that Shield Advanced should configure its WAF rules with the WAF <code>Count</code> action. </p> <p>You must specify exactly one action, either <code>Block</code> or <code>Count</code>.</p>',
    ),
  ),
}).describe(
  'Specifies the action setting that Shield Advanced should use in the WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource. ',
)

export type ResponseActionSchema = typeof ResponseActionSchema.infer

export const ApplicationLayerAutomaticResponseConfigurationSchema = type({
  Status: type(ApplicationLayerAutomaticResponseStatusSchema).and(
    type('unknown').describe(
      'Indicates whether automatic application layer DDoS mitigation is enabled for the protection. ',
    ),
  ),
  Action: type(ResponseActionSchema).and(
    type('unknown').describe(
      'Specifies the action setting that Shield Advanced should use in the WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource. ',
    ),
  ),
}).describe(
  'The automatic application layer DDoS mitigation settings for a <a>Protection</a>. This configuration determines whether Shield Advanced automatically manages rules in the web ACL in order to respond to application layer events that Shield Advanced determines to be DDoS attacks. ',
)

export type ApplicationLayerAutomaticResponseConfigurationSchema =
  typeof ApplicationLayerAutomaticResponseConfigurationSchema.infer

export const ProtectionSchema = type({
  'Id?': type(ProtectionIdSchema).and(
    type('unknown').describe('The unique identifier (ID) of the protection.'),
  ),
  'Name?': type(ProtectionNameSchema).and(
    type('unknown').describe(
      'The name of the protection. For example, <code>My CloudFront distributions</code>.',
    ),
  ),
  'ResourceArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      'The ARN (Amazon Resource Name) of the Amazon Web Services resource that is protected.',
    ),
  ),
  'HealthCheckIds?': type(HealthCheckIdsSchema).and(
    type('unknown').describe(
      "The unique identifier (ID) for the Route 53 health check that's associated with the protection. ",
    ),
  ),
  'ProtectionArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the protection.'),
  ),
  'ApplicationLayerAutomaticResponseConfiguration?': type(
    ApplicationLayerAutomaticResponseConfigurationSchema,
  ).and(
    type('unknown').describe(
      'The automatic application layer DDoS mitigation settings for the protection. This configuration determines whether Shield Advanced automatically manages rules in the web ACL in order to respond to application layer events that Shield Advanced determines to be DDoS attacks. ',
    ),
  ),
}).describe('An object that represents a resource that is under DDoS protection.')

export type ProtectionSchema = typeof ProtectionSchema.infer

export const DescribeProtectionResponseSchema = type({
  'Protection?': type(ProtectionSchema).and(
    type('unknown').describe('The <a>Protection</a> that you requested. '),
  ),
})

export type DescribeProtectionResponseSchema = typeof DescribeProtectionResponseSchema.infer

export const DescribeProtectionRequestSchema = type({
  'ProtectionId?': type(ProtectionIdSchema).and(
    type('unknown').describe(
      'The unique identifier (ID) for the <a>Protection</a> object to describe. You must provide either the <code>ResourceArn</code> of the protected resource or the <code>ProtectionID</code> of the protection, but not both.',
    ),
  ),
  'ResourceArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      'The ARN (Amazon Resource Name) of the protected Amazon Web Services resource. You must provide either the <code>ResourceArn</code> of the protected resource or the <code>ProtectionID</code> of the protection, but not both.',
    ),
  ),
})

export type DescribeProtectionRequestSchema = typeof DescribeProtectionRequestSchema.infer

export const ProtectionGroupSchema = type({
  ProtectionGroupId: type(ProtectionGroupIdSchema).and(
    type('unknown').describe(
      'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
    ),
  ),
  Aggregation: type(ProtectionGroupAggregationSchema).and(
    type('unknown').describe(
      "<p>Defines how Shield combines resource data for the group in order to detect, mitigate, and report events.</p> <ul> <li> <p>Sum - Use the total traffic across the group. This is a good choice for most cases. Examples include Elastic IP addresses for EC2 instances that scale manually or automatically.</p> </li> <li> <p>Mean - Use the average of the traffic across the group. This is a good choice for resources that share traffic uniformly. Examples include accelerators and load balancers.</p> </li> <li> <p>Max - Use the highest traffic from each resource. This is useful for resources that don't share traffic and for resources that share that traffic in a non-uniform way. Examples include Amazon CloudFront distributions and origin resources for CloudFront distributions.</p> </li> </ul>",
    ),
  ),
  Pattern: type(ProtectionGroupPatternSchema).and(
    type('unknown').describe(
      'The criteria to use to choose the protected resources for inclusion in the group. You can include all resources that have protections, provide a list of resource ARNs (Amazon Resource Names), or include all resources of a specified resource type.',
    ),
  ),
  'ResourceType?': type(ProtectedResourceTypeSchema).and(
    type('unknown').describe(
      'The resource type to include in the protection group. All protected resources of this type are included in the protection group. You must set this when you set <code>Pattern</code> to <code>BY_RESOURCE_TYPE</code> and you must not set it for any other <code>Pattern</code> setting. ',
    ),
  ),
  Members: type(ProtectionGroupMembersSchema).and(
    type('unknown').describe(
      'The ARNs (Amazon Resource Names) of the resources to include in the protection group. You must set this when you set <code>Pattern</code> to <code>ARBITRARY</code> and you must not set it for any other <code>Pattern</code> setting. ',
    ),
  ),
  'ProtectionGroupArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the protection group.'),
  ),
}).describe(
  'A grouping of protected resources that you and Shield Advanced can monitor as a collective. This resource grouping improves the accuracy of detection and reduces false positives. ',
)

export type ProtectionGroupSchema = typeof ProtectionGroupSchema.infer

export const DescribeProtectionGroupResponseSchema = type({
  ProtectionGroup: type(ProtectionGroupSchema).and(
    type('unknown').describe(
      'A grouping of protected resources that you and Shield Advanced can monitor as a collective. This resource grouping improves the accuracy of detection and reduces false positives. ',
    ),
  ),
})

export type DescribeProtectionGroupResponseSchema =
  typeof DescribeProtectionGroupResponseSchema.infer

export const DescribeProtectionGroupRequestSchema = type({
  ProtectionGroupId: type(ProtectionGroupIdSchema).and(
    type('unknown').describe(
      'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
    ),
  ),
})

export type DescribeProtectionGroupRequestSchema = typeof DescribeProtectionGroupRequestSchema.infer

export const DurationInSecondsSchema = type('number.integer >= 0')

export type DurationInSecondsSchema = typeof DurationInSecondsSchema.infer

export const AutoRenewSchema = type("'ENABLED' | 'DISABLED'")

export type AutoRenewSchema = typeof AutoRenewSchema.infer

export const LimitSchema = type({
  'Type?': type(StringSchema).and(type('unknown').describe('The type of protection.')),
  'Max?': type(LongSchema).and(
    type('unknown').describe(
      'The maximum number of protections that can be created for the specified <code>Type</code>.',
    ),
  ),
}).describe('Specifies how many protections of a given type you can create.')

export type LimitSchema = typeof LimitSchema.infer

export const LimitsSchema = type(LimitSchema).array()

export type LimitsSchema = typeof LimitsSchema.infer

export const ProactiveEngagementStatusSchema = type("'ENABLED' | 'DISABLED' | 'PENDING'")

export type ProactiveEngagementStatusSchema = typeof ProactiveEngagementStatusSchema.infer

export const ProtectionLimitsSchema = type({
  ProtectedResourceTypeLimits: type(LimitsSchema).and(
    type('unknown').describe(
      'The maximum number of resource types that you can specify in a protection.',
    ),
  ),
}).describe('Limits settings on protections for your subscription. ')

export type ProtectionLimitsSchema = typeof ProtectionLimitsSchema.infer

export const ProtectionGroupArbitraryPatternLimitsSchema = type({
  MaxMembers: type(LongSchema).and(
    type('unknown').describe(
      'The maximum number of resources you can specify for a single arbitrary pattern in a protection group.',
    ),
  ),
}).describe('Limits settings on protection groups with arbitrary pattern type. ')

export type ProtectionGroupArbitraryPatternLimitsSchema =
  typeof ProtectionGroupArbitraryPatternLimitsSchema.infer

export const ProtectionGroupPatternTypeLimitsSchema = type({
  ArbitraryPatternLimits: type(ProtectionGroupArbitraryPatternLimitsSchema).and(
    type('unknown').describe('Limits settings on protection groups with arbitrary pattern type. '),
  ),
}).describe('Limits settings by pattern type in the protection groups for your subscription. ')

export type ProtectionGroupPatternTypeLimitsSchema =
  typeof ProtectionGroupPatternTypeLimitsSchema.infer

export const ProtectionGroupLimitsSchema = type({
  MaxProtectionGroups: type(LongSchema).and(
    type('unknown').describe(
      'The maximum number of protection groups that you can have at one time. ',
    ),
  ),
  PatternTypeLimits: type(ProtectionGroupPatternTypeLimitsSchema).and(
    type('unknown').describe(
      'Limits settings by pattern type in the protection groups for your subscription. ',
    ),
  ),
}).describe('Limits settings on protection groups for your subscription. ')

export type ProtectionGroupLimitsSchema = typeof ProtectionGroupLimitsSchema.infer

export const SubscriptionLimitsSchema = type({
  ProtectionLimits: type(ProtectionLimitsSchema).and(
    type('unknown').describe('Limits settings on protections for your subscription. '),
  ),
  ProtectionGroupLimits: type(ProtectionGroupLimitsSchema).and(
    type('unknown').describe('Limits settings on protection groups for your subscription. '),
  ),
}).describe('Limits settings for your subscription. ')

export type SubscriptionLimitsSchema = typeof SubscriptionLimitsSchema.infer

export const SubscriptionSchema = type({
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe('The start time of the subscription, in Unix time in seconds. '),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time your subscription will end.'),
  ),
  'TimeCommitmentInSeconds?': type(DurationInSecondsSchema).and(
    type('unknown').describe(
      'The length, in seconds, of the Shield Advanced subscription for the account.',
    ),
  ),
  'AutoRenew?': type(AutoRenewSchema).and(
    type('unknown').describe(
      '<p>If <code>ENABLED</code>, the subscription will be automatically renewed at the end of the existing subscription period.</p> <p>When you initally create a subscription, <code>AutoRenew</code> is set to <code>ENABLED</code>. You can change this by submitting an <code>UpdateSubscription</code> request. If the <code>UpdateSubscription</code> request does not included a value for <code>AutoRenew</code>, the existing value for <code>AutoRenew</code> remains unchanged.</p>',
    ),
  ),
  'Limits?': type(LimitsSchema).and(
    type('unknown').describe('Specifies how many protections of a given type you can create.'),
  ),
  'ProactiveEngagementStatus?': type(ProactiveEngagementStatusSchema).and(
    type('unknown').describe(
      '<p>If <code>ENABLED</code>, the Shield Response Team (SRT) will use email and phone to notify contacts about escalations to the SRT and to initiate proactive customer support.</p> <p>If <code>PENDING</code>, you have requested proactive engagement and the request is pending. The status changes to <code>ENABLED</code> when your request is fully processed.</p> <p>If <code>DISABLED</code>, the SRT will not proactively notify contacts about escalations or to initiate proactive customer support. </p>',
    ),
  ),
  SubscriptionLimits: type(SubscriptionLimitsSchema).and(
    type('unknown').describe('Limits settings for your subscription. '),
  ),
  'SubscriptionArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the subscription.'),
  ),
}).describe('Information about the Shield Advanced subscription for an account.')

export type SubscriptionSchema = typeof SubscriptionSchema.infer

export const DescribeSubscriptionResponseSchema = type({
  'Subscription?': type(SubscriptionSchema).and(
    type('unknown').describe('The Shield Advanced subscription details for an account.'),
  ),
})

export type DescribeSubscriptionResponseSchema = typeof DescribeSubscriptionResponseSchema.infer

export const DescribeSubscriptionRequestSchema = type({})

export type DescribeSubscriptionRequestSchema = typeof DescribeSubscriptionRequestSchema.infer

export const DisableApplicationLayerAutomaticResponseResponseSchema = type({})

export type DisableApplicationLayerAutomaticResponseResponseSchema =
  typeof DisableApplicationLayerAutomaticResponseResponseSchema.infer

export const DisableApplicationLayerAutomaticResponseRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the protected resource.'),
  ),
})

export type DisableApplicationLayerAutomaticResponseRequestSchema =
  typeof DisableApplicationLayerAutomaticResponseRequestSchema.infer

export const DisableProactiveEngagementResponseSchema = type({})

export type DisableProactiveEngagementResponseSchema =
  typeof DisableProactiveEngagementResponseSchema.infer

export const DisableProactiveEngagementRequestSchema = type({})

export type DisableProactiveEngagementRequestSchema =
  typeof DisableProactiveEngagementRequestSchema.infer

export const DisassociateDRTLogBucketResponseSchema = type({})

export type DisassociateDRTLogBucketResponseSchema =
  typeof DisassociateDRTLogBucketResponseSchema.infer

export const DisassociateDRTLogBucketRequestSchema = type({
  LogBucket: type(LogBucketSchema).and(
    type('unknown').describe('The Amazon S3 bucket that contains the logs that you want to share.'),
  ),
})

export type DisassociateDRTLogBucketRequestSchema =
  typeof DisassociateDRTLogBucketRequestSchema.infer

export const DisassociateDRTRoleResponseSchema = type({})

export type DisassociateDRTRoleResponseSchema = typeof DisassociateDRTRoleResponseSchema.infer

export const DisassociateDRTRoleRequestSchema = type({})

export type DisassociateDRTRoleRequestSchema = typeof DisassociateDRTRoleRequestSchema.infer

export const DisassociateHealthCheckResponseSchema = type({})

export type DisassociateHealthCheckResponseSchema =
  typeof DisassociateHealthCheckResponseSchema.infer

export const DisassociateHealthCheckRequestSchema = type({
  ProtectionId: type(ProtectionIdSchema).and(
    type('unknown').describe(
      'The unique identifier (ID) for the <a>Protection</a> object to remove the health check association from. ',
    ),
  ),
  HealthCheckArn: type(HealthCheckArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the health check that is associated with the protection.',
    ),
  ),
})

export type DisassociateHealthCheckRequestSchema = typeof DisassociateHealthCheckRequestSchema.infer

export const EnableApplicationLayerAutomaticResponseResponseSchema = type({})

export type EnableApplicationLayerAutomaticResponseResponseSchema =
  typeof EnableApplicationLayerAutomaticResponseResponseSchema.infer

export const EnableApplicationLayerAutomaticResponseRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the protected resource.'),
  ),
  Action: type(ResponseActionSchema).and(
    type('unknown').describe(
      'Specifies the action setting that Shield Advanced should use in the WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource. ',
    ),
  ),
})

export type EnableApplicationLayerAutomaticResponseRequestSchema =
  typeof EnableApplicationLayerAutomaticResponseRequestSchema.infer

export const EnableProactiveEngagementResponseSchema = type({})

export type EnableProactiveEngagementResponseSchema =
  typeof EnableProactiveEngagementResponseSchema.infer

export const EnableProactiveEngagementRequestSchema = type({})

export type EnableProactiveEngagementRequestSchema =
  typeof EnableProactiveEngagementRequestSchema.infer

export const SubscriptionStateSchema = type("'ACTIVE' | 'INACTIVE'")

export type SubscriptionStateSchema = typeof SubscriptionStateSchema.infer

export const GetSubscriptionStateResponseSchema = type({
  SubscriptionState: type(SubscriptionStateSchema).and(
    type('unknown').describe('The status of the subscription.'),
  ),
})

export type GetSubscriptionStateResponseSchema = typeof GetSubscriptionStateResponseSchema.infer

export const GetSubscriptionStateRequestSchema = type({})

export type GetSubscriptionStateRequestSchema = typeof GetSubscriptionStateRequestSchema.infer

export const AttackVectorDescriptionSchema = type({
  VectorType: type(StringSchema).and(
    type('unknown').describe(
      '<p>The attack type. Valid values:</p> <ul> <li> <p>UDP_TRAFFIC</p> </li> <li> <p>UDP_FRAGMENT</p> </li> <li> <p>GENERIC_UDP_REFLECTION</p> </li> <li> <p>DNS_REFLECTION</p> </li> <li> <p>NTP_REFLECTION</p> </li> <li> <p>CHARGEN_REFLECTION</p> </li> <li> <p>SSDP_REFLECTION</p> </li> <li> <p>PORT_MAPPER</p> </li> <li> <p>RIP_REFLECTION</p> </li> <li> <p>SNMP_REFLECTION</p> </li> <li> <p>MSSQL_REFLECTION</p> </li> <li> <p>NET_BIOS_REFLECTION</p> </li> <li> <p>SYN_FLOOD</p> </li> <li> <p>ACK_FLOOD</p> </li> <li> <p>REQUEST_FLOOD</p> </li> <li> <p>HTTP_REFLECTION</p> </li> <li> <p>UDS_REFLECTION</p> </li> <li> <p>MEMCACHED_REFLECTION</p> </li> </ul>',
    ),
  ),
}).describe('Describes the attack.')

export type AttackVectorDescriptionSchema = typeof AttackVectorDescriptionSchema.infer

export const AttackVectorDescriptionListSchema = type(AttackVectorDescriptionSchema).array()

export type AttackVectorDescriptionListSchema = typeof AttackVectorDescriptionListSchema.infer

export const AttackSummarySchema = type({
  'AttackId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier (ID) of the attack.'),
  ),
  'ResourceArn?': type(StringSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the resource that was attacked.'),
  ),
  'StartTime?': type(AttackTimestampSchema).and(
    type('unknown').describe('The start time of the attack, in Unix time in seconds. '),
  ),
  'EndTime?': type(AttackTimestampSchema).and(
    type('unknown').describe('The end time of the attack, in Unix time in seconds. '),
  ),
  'AttackVectors?': type(AttackVectorDescriptionListSchema).and(
    type('unknown').describe('The list of attacks for a specified time period.'),
  ),
}).describe('Summarizes all DDoS attacks for a specified time period.')

export type AttackSummarySchema = typeof AttackSummarySchema.infer

export const AttackSummariesSchema = type(AttackSummarySchema).array()

export type AttackSummariesSchema = typeof AttackSummariesSchema.infer

export const TokenSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type TokenSchema = typeof TokenSchema.infer

export const ListAttacksResponseSchema = type({
  'AttackSummaries?': type(AttackSummariesSchema).and(
    type('unknown').describe('The attack information for the specified time range.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p>',
    ),
  ),
})

export type ListAttacksResponseSchema = typeof ListAttacksResponseSchema.infer

export const ResourceArnFilterListSchema = type(ResourceArnSchema).array()

export type ResourceArnFilterListSchema = typeof ResourceArnFilterListSchema.infer

export const MaxResultsSchema = type('number.integer >= 0 & number.integer <= 10000')

export type MaxResultsSchema = typeof MaxResultsSchema.infer

export const ListAttacksRequestSchema = type({
  'ResourceArns?': type(ResourceArnFilterListSchema).and(
    type('unknown').describe(
      'The ARNs (Amazon Resource Names) of the resources that were attacked. If you leave this blank, all applicable resources for this account will be included.',
    ),
  ),
  'StartTime?': type(TimeRangeSchema).and(
    type('unknown').describe(
      'The start of the time period for the attacks. This is a <code>timestamp</code> type. The request syntax listing for this call indicates a <code>number</code> type, but you can provide the time in any valid <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-types.html#parameter-type-timestamp">timestamp format</a> setting. ',
    ),
  ),
  'EndTime?': type(TimeRangeSchema).and(
    type('unknown').describe(
      'The end of the time period for the attacks. This is a <code>timestamp</code> type. The request syntax listing for this call indicates a <code>number</code> type, but you can provide the time in any valid <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-types.html#parameter-type-timestamp">timestamp format</a> setting. ',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p> <p>On your first call to a list operation, leave this setting empty.</p>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      '<p>The greatest number of objects that you want Shield Advanced to return to the list request. Shield Advanced might return fewer objects than you indicate in this setting, even if more objects are available. If there are more objects remaining, Shield Advanced will always also return a <code>NextToken</code> value in the response.</p> <p>The default setting is 20.</p>',
    ),
  ),
})

export type ListAttacksRequestSchema = typeof ListAttacksRequestSchema.infer

export const ProtectionGroupsSchema = type(ProtectionGroupSchema).array()

export type ProtectionGroupsSchema = typeof ProtectionGroupsSchema.infer

export const ListProtectionGroupsResponseSchema = type({
  ProtectionGroups: type(ProtectionGroupsSchema).and(type('unknown').describe('<p/>')),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p>',
    ),
  ),
})

export type ListProtectionGroupsResponseSchema = typeof ListProtectionGroupsResponseSchema.infer

export const ProtectionGroupIdFiltersSchema = type(type(ProtectionGroupIdSchema).array()).and(
  type('unknown[] == 1'),
)

export type ProtectionGroupIdFiltersSchema = typeof ProtectionGroupIdFiltersSchema.infer

export const ProtectionGroupPatternFiltersSchema = type(
  type(ProtectionGroupPatternSchema).array(),
).and(type('unknown[] == 1'))

export type ProtectionGroupPatternFiltersSchema = typeof ProtectionGroupPatternFiltersSchema.infer

export const ProtectedResourceTypeFiltersSchema = type(
  type(ProtectedResourceTypeSchema).array(),
).and(type('unknown[] == 1'))

export type ProtectedResourceTypeFiltersSchema = typeof ProtectedResourceTypeFiltersSchema.infer

export const ProtectionGroupAggregationFiltersSchema = type(
  type(ProtectionGroupAggregationSchema).array(),
).and(type('unknown[] == 1'))

export type ProtectionGroupAggregationFiltersSchema =
  typeof ProtectionGroupAggregationFiltersSchema.infer

export const InclusionProtectionGroupFiltersSchema = type({
  'ProtectionGroupIds?': type(ProtectionGroupIdFiltersSchema).and(
    type('unknown').describe('The ID of the protection group that you want to retrieve. '),
  ),
  'Patterns?': type(ProtectionGroupPatternFiltersSchema).and(
    type('unknown').describe(
      'The pattern specification of the protection groups that you want to retrieve. ',
    ),
  ),
  'ResourceTypes?': type(ProtectedResourceTypeFiltersSchema).and(
    type('unknown').describe(
      "The resource type configuration of the protection groups that you want to retrieve. In the protection group configuration, you specify the resource type when you set the group's <code>Pattern</code> to <code>BY_RESOURCE_TYPE</code>. ",
    ),
  ),
  'Aggregations?': type(ProtectionGroupAggregationFiltersSchema).and(
    type('unknown').describe(
      'The aggregation setting of the protection groups that you want to retrieve. ',
    ),
  ),
}).describe(
  'Narrows the set of protection groups that the call retrieves. You can retrieve a single protection group by its name and you can retrieve all protection groups that are configured with a specific pattern, aggregation, or resource type. You can provide up to one criteria per filter type. Shield Advanced returns the protection groups that exactly match all of the search criteria that you provide.',
)

export type InclusionProtectionGroupFiltersSchema =
  typeof InclusionProtectionGroupFiltersSchema.infer

export const ListProtectionGroupsRequestSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p> <p>On your first call to a list operation, leave this setting empty.</p>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      '<p>The greatest number of objects that you want Shield Advanced to return to the list request. Shield Advanced might return fewer objects than you indicate in this setting, even if more objects are available. If there are more objects remaining, Shield Advanced will always also return a <code>NextToken</code> value in the response.</p> <p>The default setting is 20.</p>',
    ),
  ),
  'InclusionFilters?': type(InclusionProtectionGroupFiltersSchema).and(
    type('unknown').describe(
      'Narrows the set of protection groups that the call retrieves. You can retrieve a single protection group by its name and you can retrieve all protection groups that are configured with specific pattern or aggregation settings. You can provide up to one criteria per filter type. Shield Advanced returns the protection groups that exactly match all of the search criteria that you provide.',
    ),
  ),
})

export type ListProtectionGroupsRequestSchema = typeof ListProtectionGroupsRequestSchema.infer

export const InvalidPaginationTokenExceptionSchema = type('unknown')

export type InvalidPaginationTokenExceptionSchema =
  typeof InvalidPaginationTokenExceptionSchema.infer

export const ProtectionsSchema = type(ProtectionSchema).array()

export type ProtectionsSchema = typeof ProtectionsSchema.infer

export const ListProtectionsResponseSchema = type({
  'Protections?': type(ProtectionsSchema).and(
    type('unknown').describe('The array of enabled <a>Protection</a> objects.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p>',
    ),
  ),
})

export type ListProtectionsResponseSchema = typeof ListProtectionsResponseSchema.infer

export const ResourceArnFiltersSchema = type(type(ResourceArnSchema).array()).and(
  type('unknown[] == 1'),
)

export type ResourceArnFiltersSchema = typeof ResourceArnFiltersSchema.infer

export const ProtectionNameFiltersSchema = type(type(ProtectionNameSchema).array()).and(
  type('unknown[] == 1'),
)

export type ProtectionNameFiltersSchema = typeof ProtectionNameFiltersSchema.infer

export const InclusionProtectionFiltersSchema = type({
  'ResourceArns?': type(ResourceArnFiltersSchema).and(
    type('unknown').describe(
      'The ARN (Amazon Resource Name) of the resource whose protection you want to retrieve. ',
    ),
  ),
  'ProtectionNames?': type(ProtectionNameFiltersSchema).and(
    type('unknown').describe('The name of the protection that you want to retrieve. '),
  ),
  'ResourceTypes?': type(ProtectedResourceTypeFiltersSchema).and(
    type('unknown').describe(
      'The type of protected resource whose protections you want to retrieve. ',
    ),
  ),
}).describe(
  'Narrows the set of protections that the call retrieves. You can retrieve a single protection by providing its name or the ARN (Amazon Resource Name) of its protected resource. You can also retrieve all protections for a specific resource type. You can provide up to one criteria per filter type. Shield Advanced returns protections that exactly match all of the filter criteria that you provide.',
)

export type InclusionProtectionFiltersSchema = typeof InclusionProtectionFiltersSchema.infer

export const ListProtectionsRequestSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p> <p>On your first call to a list operation, leave this setting empty.</p>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      '<p>The greatest number of objects that you want Shield Advanced to return to the list request. Shield Advanced might return fewer objects than you indicate in this setting, even if more objects are available. If there are more objects remaining, Shield Advanced will always also return a <code>NextToken</code> value in the response.</p> <p>The default setting is 20.</p>',
    ),
  ),
  'InclusionFilters?': type(InclusionProtectionFiltersSchema).and(
    type('unknown').describe(
      'Narrows the set of protections that the call retrieves. You can retrieve a single protection by providing its name or the ARN (Amazon Resource Name) of its protected resource. You can also retrieve all protections for a specific resource type. You can provide up to one criteria per filter type. Shield Advanced returns protections that exactly match all of the filter criteria that you provide.',
    ),
  ),
})

export type ListProtectionsRequestSchema = typeof ListProtectionsRequestSchema.infer

export const ResourceArnListSchema = type(ResourceArnSchema).array()

export type ResourceArnListSchema = typeof ResourceArnListSchema.infer

export const ListResourcesInProtectionGroupResponseSchema = type({
  ResourceArns: type(ResourceArnListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the resources that are included in the protection group.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p>',
    ),
  ),
})

export type ListResourcesInProtectionGroupResponseSchema =
  typeof ListResourcesInProtectionGroupResponseSchema.infer

export const ListResourcesInProtectionGroupRequestSchema = type({
  ProtectionGroupId: type(ProtectionGroupIdSchema).and(
    type('unknown').describe(
      'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '<p>When you request a list of objects from Shield Advanced, if the response does not include all of the remaining available objects, Shield Advanced includes a <code>NextToken</code> value in the response. You can retrieve the next batch of objects by requesting the list again and providing the token that was returned by the prior call in your request. </p> <p>You can indicate the maximum number of objects that you want Shield Advanced to return for a single call with the <code>MaxResults</code> setting. Shield Advanced will not return more than <code>MaxResults</code> objects, but may return fewer, even if more objects are still available.</p> <p>Whenever more objects remain that Shield Advanced has not yet returned to you, the response will include a <code>NextToken</code> value.</p> <p>On your first call to a list operation, leave this setting empty.</p>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      '<p>The greatest number of objects that you want Shield Advanced to return to the list request. Shield Advanced might return fewer objects than you indicate in this setting, even if more objects are available. If there are more objects remaining, Shield Advanced will always also return a <code>NextToken</code> value in the response.</p> <p>The default setting is 20.</p>',
    ),
  ),
})

export type ListResourcesInProtectionGroupRequestSchema =
  typeof ListResourcesInProtectionGroupRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of tag key and value pairs associated with the specified resource.',
    ),
  ),
})

export type ListTagsForResourceResponseSchema = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceARN: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource to get tags for.'),
  ),
})

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponseSchema = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource that you want to add or update tags for.',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe('The tags that you want to modify or add to the resource.'),
  ),
})

export type TagResourceRequestSchema = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponseSchema = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyListSchema = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceARN: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource that you want to remove tags from.',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The tag key for each tag that you want to remove from the resource.'),
  ),
})

export type UntagResourceRequestSchema = typeof UntagResourceRequestSchema.infer

export const UpdateApplicationLayerAutomaticResponseResponseSchema = type({})

export type UpdateApplicationLayerAutomaticResponseResponseSchema =
  typeof UpdateApplicationLayerAutomaticResponseResponseSchema.infer

export const UpdateApplicationLayerAutomaticResponseRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe('The ARN (Amazon Resource Name) of the resource.'),
  ),
  Action: type(ResponseActionSchema).and(
    type('unknown').describe(
      'Specifies the action setting that Shield Advanced should use in the WAF rules that it creates on behalf of the protected resource in response to DDoS attacks. You specify this as part of the configuration for the automatic application layer DDoS mitigation feature, when you enable or update automatic mitigation. Shield Advanced creates the WAF rules in a Shield Advanced-managed rule group, inside the web ACL that you have associated with the resource. ',
    ),
  ),
})

export type UpdateApplicationLayerAutomaticResponseRequestSchema =
  typeof UpdateApplicationLayerAutomaticResponseRequestSchema.infer

export const UpdateEmergencyContactSettingsResponseSchema = type({})

export type UpdateEmergencyContactSettingsResponseSchema =
  typeof UpdateEmergencyContactSettingsResponseSchema.infer

export const UpdateEmergencyContactSettingsRequestSchema = type({
  'EmergencyContactList?': type(EmergencyContactListSchema).and(
    type('unknown').describe(
      '<p>A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.</p> <p>If you have proactive engagement enabled, the contact list must include at least one phone number.</p>',
    ),
  ),
})

export type UpdateEmergencyContactSettingsRequestSchema =
  typeof UpdateEmergencyContactSettingsRequestSchema.infer

export const UpdateProtectionGroupResponseSchema = type({})

export type UpdateProtectionGroupResponseSchema = typeof UpdateProtectionGroupResponseSchema.infer

export const UpdateProtectionGroupRequestSchema = type({
  ProtectionGroupId: type(ProtectionGroupIdSchema).and(
    type('unknown').describe(
      'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
    ),
  ),
  Aggregation: type(ProtectionGroupAggregationSchema).and(
    type('unknown').describe(
      "<p>Defines how Shield combines resource data for the group in order to detect, mitigate, and report events.</p> <ul> <li> <p>Sum - Use the total traffic across the group. This is a good choice for most cases. Examples include Elastic IP addresses for EC2 instances that scale manually or automatically.</p> </li> <li> <p>Mean - Use the average of the traffic across the group. This is a good choice for resources that share traffic uniformly. Examples include accelerators and load balancers.</p> </li> <li> <p>Max - Use the highest traffic from each resource. This is useful for resources that don't share traffic and for resources that share that traffic in a non-uniform way. Examples include Amazon CloudFront distributions and origin resources for CloudFront distributions.</p> </li> </ul>",
    ),
  ),
  Pattern: type(ProtectionGroupPatternSchema).and(
    type('unknown').describe(
      'The criteria to use to choose the protected resources for inclusion in the group. You can include all resources that have protections, provide a list of resource Amazon Resource Names (ARNs), or include all resources of a specified resource type.',
    ),
  ),
  'ResourceType?': type(ProtectedResourceTypeSchema).and(
    type('unknown').describe(
      'The resource type to include in the protection group. All protected resources of this type are included in the protection group. You must set this when you set <code>Pattern</code> to <code>BY_RESOURCE_TYPE</code> and you must not set it for any other <code>Pattern</code> setting. ',
    ),
  ),
  'Members?': type(ProtectionGroupMembersSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the resources to include in the protection group. You must set this when you set <code>Pattern</code> to <code>ARBITRARY</code> and you must not set it for any other <code>Pattern</code> setting. ',
    ),
  ),
})

export type UpdateProtectionGroupRequestSchema = typeof UpdateProtectionGroupRequestSchema.infer

export const UpdateSubscriptionResponseSchema = type({})

export type UpdateSubscriptionResponseSchema = typeof UpdateSubscriptionResponseSchema.infer

export const UpdateSubscriptionRequestSchema = type({
  'AutoRenew?': type(AutoRenewSchema).and(
    type('unknown').describe(
      'When you initally create a subscription, <code>AutoRenew</code> is set to <code>ENABLED</code>. If <code>ENABLED</code>, the subscription will be automatically renewed at the end of the existing subscription period. You can change this by submitting an <code>UpdateSubscription</code> request. If the <code>UpdateSubscription</code> request does not included a value for <code>AutoRenew</code>, the existing value for <code>AutoRenew</code> remains unchanged.',
    ),
  ),
})

export type UpdateSubscriptionRequestSchema = typeof UpdateSubscriptionRequestSchema.infer
