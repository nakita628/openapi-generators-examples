import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AssociateDRTLogBucketRequestSchema,
  AssociateDRTLogBucketResponseSchema,
  AssociateDRTRoleRequestSchema,
  AssociateDRTRoleResponseSchema,
  AssociateHealthCheckRequestSchema,
  AssociateHealthCheckResponseSchema,
  AssociateProactiveEngagementDetailsRequestSchema,
  AssociateProactiveEngagementDetailsResponseSchema,
  CreateProtectionGroupRequestSchema,
  CreateProtectionGroupResponseSchema,
  CreateProtectionRequestSchema,
  CreateProtectionResponseSchema,
  CreateSubscriptionRequestSchema,
  CreateSubscriptionResponseSchema,
  DeleteProtectionGroupRequestSchema,
  DeleteProtectionGroupResponseSchema,
  DeleteProtectionRequestSchema,
  DeleteProtectionResponseSchema,
  DeleteSubscriptionRequestSchema,
  DeleteSubscriptionResponseSchema,
  DescribeAttackRequestSchema,
  DescribeAttackResponseSchema,
  DescribeAttackStatisticsRequestSchema,
  DescribeAttackStatisticsResponseSchema,
  DescribeDRTAccessRequestSchema,
  DescribeDRTAccessResponseSchema,
  DescribeEmergencyContactSettingsRequestSchema,
  DescribeEmergencyContactSettingsResponseSchema,
  DescribeProtectionGroupRequestSchema,
  DescribeProtectionGroupResponseSchema,
  DescribeProtectionRequestSchema,
  DescribeProtectionResponseSchema,
  DescribeSubscriptionRequestSchema,
  DescribeSubscriptionResponseSchema,
  DisableApplicationLayerAutomaticResponseRequestSchema,
  DisableApplicationLayerAutomaticResponseResponseSchema,
  DisableProactiveEngagementRequestSchema,
  DisableProactiveEngagementResponseSchema,
  DisassociateDRTLogBucketRequestSchema,
  DisassociateDRTLogBucketResponseSchema,
  DisassociateDRTRoleRequestSchema,
  DisassociateDRTRoleResponseSchema,
  DisassociateHealthCheckRequestSchema,
  DisassociateHealthCheckResponseSchema,
  EnableApplicationLayerAutomaticResponseRequestSchema,
  EnableApplicationLayerAutomaticResponseResponseSchema,
  EnableProactiveEngagementRequestSchema,
  EnableProactiveEngagementResponseSchema,
  GetSubscriptionStateRequestSchema,
  GetSubscriptionStateResponseSchema,
  InclusionProtectionFiltersSchema,
  InclusionProtectionGroupFiltersSchema,
  ListAttacksResponseSchema,
  ListProtectionGroupsResponseSchema,
  ListProtectionsResponseSchema,
  ListResourcesInProtectionGroupResponseSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ProtectionGroupIdSchema,
  ResourceArnFilterListSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TimeRangeSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateApplicationLayerAutomaticResponseRequestSchema,
  UpdateApplicationLayerAutomaticResponseResponseSchema,
  UpdateEmergencyContactSettingsRequestSchema,
  UpdateEmergencyContactSettingsResponseSchema,
  UpdateProtectionGroupRequestSchema,
  UpdateProtectionGroupResponseSchema,
  UpdateSubscriptionRequestSchema,
  UpdateSubscriptionResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSShield20160616AssociateDRTLogBucket: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.AssociateDRTLogBucket',
      description:
        '<p>Authorizes the Shield Response Team (SRT) to access the specified Amazon S3 bucket containing log data such as Application Load Balancer access logs, CloudFront logs, or logs from third party sources. You can associate up to 10 Amazon S3 buckets with your subscription.</p> <p>To use the services of the SRT and make an <code>AssociateDRTLogBucket</code> request, you must be subscribed to the <a href="http://aws.amazon.com/premiumsupport/business-support/">Business Support plan</a> or the <a href="http://aws.amazon.com/premiumsupport/enterprise-support/">Enterprise Support plan</a>.</p>',
      successDescription: 'Success',
    })
    .input(AssociateDRTLogBucketRequestSchema)
    .output(AssociateDRTLogBucketResponseSchema),
  postXAmzTargetAWSShield20160616AssociateDRTRole: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.AssociateDRTRole',
      description:
        '<p>Authorizes the Shield Response Team (SRT) using the specified role, to access your Amazon Web Services account to assist with DDoS attack mitigation during potential attacks. This enables the SRT to inspect your WAF configuration and create or update WAF rules and web ACLs.</p> <p>You can associate only one <code>RoleArn</code> with your subscription. If you submit an <code>AssociateDRTRole</code> request for an account that already has an associated role, the new <code>RoleArn</code> will replace the existing <code>RoleArn</code>. </p> <p>Prior to making the <code>AssociateDRTRole</code> request, you must attach the <code>AWSShieldDRTAccessPolicy</code> managed policy to the role that you\'ll specify in the request. You can access this policy in the IAM console at <a href="https://console.aws.amazon.com/iam/home?#/policies/arn:aws:iam::aws:policy/service-role/AWSShieldDRTAccessPolicy">AWSShieldDRTAccessPolicy</a>. For more information see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_manage-attach-detach.html">Adding and removing IAM identity permissions</a>. The role must also trust the service principal <code>drt.shield.amazonaws.com</code>. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html">IAM JSON policy elements: Principal</a>.</p> <p>The SRT will have access only to your WAF and Shield resources. By submitting this request, you authorize the SRT to inspect your WAF and Shield configuration and create and update WAF rules and web ACLs on your behalf. The SRT takes these actions only if explicitly authorized by you.</p> <p>You must have the <code>iam:PassRole</code> permission to make an <code>AssociateDRTRole</code> request. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_passrole.html">Granting a user permissions to pass a role to an Amazon Web Services service</a>. </p> <p>To use the services of the SRT and make an <code>AssociateDRTRole</code> request, you must be subscribed to the <a href="http://aws.amazon.com/premiumsupport/business-support/">Business Support plan</a> or the <a href="http://aws.amazon.com/premiumsupport/enterprise-support/">Enterprise Support plan</a>.</p>',
      successDescription: 'Success',
    })
    .input(AssociateDRTRoleRequestSchema)
    .output(AssociateDRTRoleResponseSchema),
  postXAmzTargetAWSShield20160616AssociateHealthCheck: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck',
      description:
        '<p>Adds health-based detection to the Shield Advanced protection for a resource. Shield Advanced health-based detection uses the health of your Amazon Web Services resource to improve responsiveness and accuracy in attack detection and response. </p> <p>You define the health check in Route 53 and then associate it with your Shield Advanced protection. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html#ddos-advanced-health-check-option">Shield Advanced Health-Based Detection</a> in the <i>WAF Developer Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(AssociateHealthCheckRequestSchema)
    .output(AssociateHealthCheckResponseSchema),
  postXAmzTargetAWSShield20160616AssociateProactiveEngagementDetails: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails',
      description:
        '<p>Initializes proactive engagement and sets the list of contacts for the Shield Response Team (SRT) to use. You must provide at least one phone number in the emergency contact list. </p> <p>After you have initialized proactive engagement using this call, to disable or enable proactive engagement, use the calls <code>DisableProactiveEngagement</code> and <code>EnableProactiveEngagement</code>. </p> <note> <p>This call defines the list of email addresses and phone numbers that the SRT can use to contact you for escalations to the SRT and to initiate proactive customer support.</p> <p>The contacts that you provide in the request replace any contacts that were already defined. If you already have contacts defined and want to use them, retrieve the list using <code>DescribeEmergencyContactSettings</code> and then provide it to this call. </p> </note>',
      successDescription: 'Success',
    })
    .input(AssociateProactiveEngagementDetailsRequestSchema)
    .output(AssociateProactiveEngagementDetailsResponseSchema),
  postXAmzTargetAWSShield20160616CreateProtection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.CreateProtection',
      description:
        '<p>Enables Shield Advanced for a specific Amazon Web Services resource. The resource can be an Amazon CloudFront distribution, Amazon Route 53 hosted zone, Global Accelerator standard accelerator, Elastic IP Address, Application Load Balancer, or a Classic Load Balancer. You can protect Amazon EC2 instances and Network Load Balancers by association with protected Amazon EC2 Elastic IP addresses.</p> <p>You can add protection to only a single resource with each <code>CreateProtection</code> request. You can add protection to multiple resources at once through the Shield Advanced console at <a href="https://console.aws.amazon.com/wafv2/shieldv2#/">https://console.aws.amazon.com/wafv2/shieldv2#/</a>. For more information see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/getting-started-ddos.html">Getting Started with Shield Advanced</a> and <a href="https://docs.aws.amazon.com/waf/latest/developerguide/configure-new-protection.html">Adding Shield Advanced protection to Amazon Web Services resources</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateProtectionRequestSchema)
    .output(CreateProtectionResponseSchema),
  postXAmzTargetAWSShield20160616CreateProtectionGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup',
      description:
        'Creates a grouping of protected resources so they can be handled as a collective. This resource grouping improves the accuracy of detection and reduces false positives. ',
      successDescription: 'Success',
    })
    .input(CreateProtectionGroupRequestSchema)
    .output(CreateProtectionGroupResponseSchema),
  postXAmzTargetAWSShield20160616CreateSubscription: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.CreateSubscription',
      description:
        "<p>Activates Shield Advanced for an account.</p> <note> <p>For accounts that are members of an Organizations organization, Shield Advanced subscriptions are billed against the organization's payer account, regardless of whether the payer account itself is subscribed. </p> </note> <p>When you initially create a subscription, your subscription is set to be automatically renewed at the end of the existing subscription period. You can change this by submitting an <code>UpdateSubscription</code> request. </p>",
      successDescription: 'Success',
    })
    .input(CreateSubscriptionRequestSchema)
    .output(CreateSubscriptionResponseSchema),
  postXAmzTargetAWSShield20160616DeleteProtection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.DeleteProtection',
      description: 'Deletes an Shield Advanced <a>Protection</a>.',
      successDescription: 'Success',
    })
    .input(DeleteProtectionRequestSchema)
    .output(DeleteProtectionResponseSchema),
  postXAmzTargetAWSShield20160616DeleteProtectionGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup',
      description: 'Removes the specified protection group.',
      successDescription: 'Success',
    })
    .input(DeleteProtectionGroupRequestSchema)
    .output(DeleteProtectionGroupResponseSchema),
  postXAmzTargetAWSShield20160616DeleteSubscription: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.DeleteSubscription',
      description:
        'Removes Shield Advanced from an account. Shield Advanced requires a 1-year subscription commitment. You cannot delete a subscription prior to the completion of that commitment. ',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(DeleteSubscriptionRequestSchema)
    .output(DeleteSubscriptionResponseSchema),
  postXAmzTargetAWSShield20160616DescribeAttack: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.DescribeAttack',
      description: 'Describes the details of a DDoS attack. ',
      successDescription: 'Success',
    })
    .input(DescribeAttackRequestSchema)
    .output(DescribeAttackResponseSchema),
  postXAmzTargetAWSShield20160616DescribeAttackStatistics: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics',
      description:
        "<p>Provides information about the number and type of attacks Shield has detected in the last year for all resources that belong to your account, regardless of whether you've defined Shield protections for them. This operation is available to Shield customers as well as to Shield Advanced customers.</p> <p>The operation returns data for the time range of midnight UTC, one year ago, to midnight UTC, today. For example, if the current time is <code>2020-10-26 15:39:32 PDT</code>, equal to <code>2020-10-26 22:39:32 UTC</code>, then the time range for the attack data returned is from <code>2019-10-26 00:00:00 UTC</code> to <code>2020-10-26 00:00:00 UTC</code>. </p> <p>The time range indicates the period covered by the attack statistics data items.</p>",
      successDescription: 'Success',
    })
    .input(DescribeAttackStatisticsRequestSchema)
    .output(DescribeAttackStatisticsResponseSchema),
  postXAmzTargetAWSShield20160616DescribeDRTAccess: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess',
      description:
        'Returns the current role and list of Amazon S3 log buckets used by the Shield Response Team (SRT) to access your Amazon Web Services account while assisting with attack mitigation.',
      successDescription: 'Success',
    })
    .input(DescribeDRTAccessRequestSchema)
    .output(DescribeDRTAccessResponseSchema),
  postXAmzTargetAWSShield20160616DescribeEmergencyContactSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings',
      description:
        'A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.',
      successDescription: 'Success',
    })
    .input(DescribeEmergencyContactSettingsRequestSchema)
    .output(DescribeEmergencyContactSettingsResponseSchema),
  postXAmzTargetAWSShield20160616DescribeProtection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.DescribeProtection',
      description: 'Lists the details of a <a>Protection</a> object.',
      successDescription: 'Success',
    })
    .input(DescribeProtectionRequestSchema)
    .output(DescribeProtectionResponseSchema),
  postXAmzTargetAWSShield20160616DescribeProtectionGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.DescribeProtectionGroup',
      description: 'Returns the specification for the specified protection group.',
      successDescription: 'Success',
    })
    .input(DescribeProtectionGroupRequestSchema)
    .output(DescribeProtectionGroupResponseSchema),
  postXAmzTargetAWSShield20160616DescribeSubscription: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.DescribeSubscription',
      description: 'Provides details about the Shield Advanced subscription for an account.',
      successDescription: 'Success',
    })
    .input(DescribeSubscriptionRequestSchema)
    .output(DescribeSubscriptionResponseSchema),
  postXAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponse: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse',
      description:
        'Disable the Shield Advanced automatic application layer DDoS mitigation feature for the protected resource. This stops Shield Advanced from creating, verifying, and applying WAF rules for attacks that it detects for the resource. ',
      successDescription: 'Success',
    })
    .input(DisableApplicationLayerAutomaticResponseRequestSchema)
    .output(DisableApplicationLayerAutomaticResponseResponseSchema),
  postXAmzTargetAWSShield20160616DisableProactiveEngagement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement',
      description:
        'Removes authorization from the Shield Response Team (SRT) to notify contacts about escalations to the SRT and to initiate proactive customer support.',
      successDescription: 'Success',
    })
    .input(DisableProactiveEngagementRequestSchema)
    .output(DisableProactiveEngagementResponseSchema),
  postXAmzTargetAWSShield20160616DisassociateDRTLogBucket: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.DisassociateDRTLogBucket',
      description:
        "Removes the Shield Response Team's (SRT) access to the specified Amazon S3 bucket containing the logs that you shared previously.",
      successDescription: 'Success',
    })
    .input(DisassociateDRTLogBucketRequestSchema)
    .output(DisassociateDRTLogBucketResponseSchema),
  postXAmzTargetAWSShield20160616DisassociateDRTRole: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole',
      description:
        "Removes the Shield Response Team's (SRT) access to your Amazon Web Services account.",
      successDescription: 'Success',
    })
    .input(DisassociateDRTRoleRequestSchema)
    .output(DisassociateDRTRoleResponseSchema),
  postXAmzTargetAWSShield20160616DisassociateHealthCheck: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck',
      description:
        '<p>Removes health-based detection from the Shield Advanced protection for a resource. Shield Advanced health-based detection uses the health of your Amazon Web Services resource to improve responsiveness and accuracy in attack detection and response. </p> <p>You define the health check in Route 53 and then associate or disassociate it with your Shield Advanced protection. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html#ddos-advanced-health-check-option">Shield Advanced Health-Based Detection</a> in the <i>WAF Developer Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(DisassociateHealthCheckRequestSchema)
    .output(DisassociateHealthCheckResponseSchema),
  postXAmzTargetAWSShield20160616EnableApplicationLayerAutomaticResponse: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse',
      description:
        '<p>Enable the Shield Advanced automatic application layer DDoS mitigation for the protected resource. </p> <note> <p>This feature is available for Amazon CloudFront distributions and Application Load Balancers only.</p> </note> <p>This causes Shield Advanced to create, verify, and apply WAF rules for DDoS attacks that it detects for the resource. Shield Advanced applies the rules in a Shield rule group inside the web ACL that you\'ve associated with the resource. For information about how automatic mitigation works and the requirements for using it, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/ddos-advanced-automatic-app-layer-response.html">Shield Advanced automatic application layer DDoS mitigation</a>.</p> <note> <p>Don\'t use this action to make changes to automatic mitigation settings when it\'s already enabled for a resource. Instead, use <a>UpdateApplicationLayerAutomaticResponse</a>.</p> </note> <p>To use this feature, you must associate a web ACL with the protected resource. The web ACL must be created using the latest version of WAF (v2). You can associate the web ACL through the Shield Advanced console at <a href="https://console.aws.amazon.com/wafv2/shieldv2#/">https://console.aws.amazon.com/wafv2/shieldv2#/</a>. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/getting-started-ddos.html">Getting Started with Shield Advanced</a>. You can also associate the web ACL to the resource through the WAF console or the WAF API, but you must manage Shield Advanced automatic mitigation through Shield Advanced. For information about WAF, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/">WAF Developer Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(EnableApplicationLayerAutomaticResponseRequestSchema)
    .output(EnableApplicationLayerAutomaticResponseResponseSchema),
  postXAmzTargetAWSShield20160616EnableProactiveEngagement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement',
      description:
        'Authorizes the Shield Response Team (SRT) to use email and phone to notify contacts about escalations to the SRT and to initiate proactive customer support.',
      successDescription: 'Success',
    })
    .input(EnableProactiveEngagementRequestSchema)
    .output(EnableProactiveEngagementResponseSchema),
  postXAmzTargetAWSShield20160616GetSubscriptionState: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.GetSubscriptionState',
      description:
        'Returns the <code>SubscriptionState</code>, either <code>Active</code> or <code>Inactive</code>.',
      successDescription: 'Success',
    })
    .input(GetSubscriptionStateRequestSchema)
    .output(GetSubscriptionStateResponseSchema),
  postXAmzTargetAWSShield20160616ListAttacks: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.ListAttacks',
      description:
        'Returns all ongoing DDoS attacks or all DDoS attacks during a specified time period.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceArns: z
          .intersection(
            ResourceArnFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'The ARNs (Amazon Resource Names) of the resources that were attacked. If you leave this blank, all applicable resources for this account will be included.',
              }),
          )
          .exactOptional(),
        StartTime: z
          .intersection(
            TimeRangeSchema,
            z
              .any()
              .meta({
                description:
                  'The start of the time period for the attacks. This is a <code>timestamp</code> type. The request syntax listing for this call indicates a <code>number</code> type, but you can provide the time in any valid <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-types.html#parameter-type-timestamp">timestamp format</a> setting. ',
              }),
          )
          .exactOptional(),
        EndTime: z
          .intersection(
            TimeRangeSchema,
            z
              .any()
              .meta({
                description:
                  'The end of the time period for the attacks. This is a <code>timestamp</code> type. The request syntax listing for this call indicates a <code>number</code> type, but you can provide the time in any valid <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-types.html#parameter-type-timestamp">timestamp format</a> setting. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAttacksResponseSchema),
  postXAmzTargetAWSShield20160616ListProtectionGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.ListProtectionGroups',
      description:
        'Retrieves <a>ProtectionGroup</a> objects for the account. You can retrieve all protection groups or you can provide filtering criteria and retrieve just the subset of protection groups that match the criteria. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        InclusionFilters: z
          .intersection(
            InclusionProtectionGroupFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'Narrows the set of protection groups that the call retrieves. You can retrieve a single protection group by its name and you can retrieve all protection groups that are configured with specific pattern or aggregation settings. You can provide up to one criteria per filter type. Shield Advanced returns the protection groups that exactly match all of the search criteria that you provide.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListProtectionGroupsResponseSchema),
  postXAmzTargetAWSShield20160616ListProtections: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.ListProtections',
      description:
        'Retrieves <a>Protection</a> objects for the account. You can retrieve all protections or you can provide filtering criteria and retrieve just the subset of protections that match the criteria. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        InclusionFilters: z
          .intersection(
            InclusionProtectionFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'Narrows the set of protections that the call retrieves. You can retrieve a single protection by providing its name or the ARN (Amazon Resource Name) of its protected resource. You can also retrieve all protections for a specific resource type. You can provide up to one criteria per filter type. Shield Advanced returns protections that exactly match all of the filter criteria that you provide.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListProtectionsResponseSchema),
  postXAmzTargetAWSShield20160616ListResourcesInProtectionGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup',
      description: 'Retrieves the resources that are included in the protection group. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ProtectionGroupId: z.intersection(
          ProtectionGroupIdSchema,
          z
            .any()
            .meta({
              description:
                'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
            }),
        ),
      }),
    )
    .output(ListResourcesInProtectionGroupResponseSchema),
  postXAmzTargetAWSShield20160616ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.ListTagsForResource',
      description:
        'Gets information about Amazon Web Services tags for a specified Amazon Resource Name (ARN) in Shield.',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetAWSShield20160616TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.TagResource',
      description: 'Adds or updates tags for a resource in Shield.',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetAWSShield20160616UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.UntagResource',
      description: 'Removes tags from a resource in Shield.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetAWSShield20160616UpdateApplicationLayerAutomaticResponse: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse',
      description:
        'Updates an existing Shield Advanced automatic application layer DDoS mitigation configuration for the specified resource.',
      successDescription: 'Success',
    })
    .input(UpdateApplicationLayerAutomaticResponseRequestSchema)
    .output(UpdateApplicationLayerAutomaticResponseResponseSchema),
  postXAmzTargetAWSShield20160616UpdateEmergencyContactSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings',
      description:
        'Updates the details of the list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.',
      successDescription: 'Success',
    })
    .input(UpdateEmergencyContactSettingsRequestSchema)
    .output(UpdateEmergencyContactSettingsResponseSchema),
  postXAmzTargetAWSShield20160616UpdateProtectionGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup',
      description:
        'Updates an existing protection group. A protection group is a grouping of protected resources so they can be handled as a collective. This resource grouping improves the accuracy of detection and reduces false positives. ',
      successDescription: 'Success',
    })
    .input(UpdateProtectionGroupRequestSchema)
    .output(UpdateProtectionGroupResponseSchema),
  postXAmzTargetAWSShield20160616UpdateSubscription: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSShield_20160616.UpdateSubscription',
      description:
        "<p>Updates the details of an existing subscription. Only enter values for parameters you want to change. Empty parameters are not updated.</p> <note> <p>For accounts that are members of an Organizations organization, Shield Advanced subscriptions are billed against the organization's payer account, regardless of whether the payer account itself is subscribed. </p> </note>",
      successDescription: 'Success',
    })
    .input(UpdateSubscriptionRequestSchema)
    .output(UpdateSubscriptionResponseSchema),
}
