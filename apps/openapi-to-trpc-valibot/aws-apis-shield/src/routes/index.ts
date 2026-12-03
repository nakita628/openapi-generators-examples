import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSShield20160616AssociateDRTLogBucketRouter } from './x-amz-target-aws-shield20160616-associate-drt-log-bucket'
import { XAmzTargetAWSShield20160616AssociateDRTRoleRouter } from './x-amz-target-aws-shield20160616-associate-drt-role'
import { XAmzTargetAWSShield20160616AssociateHealthCheckRouter } from './x-amz-target-aws-shield20160616-associate-health-check'
import { XAmzTargetAWSShield20160616AssociateProactiveEngagementDetailsRouter } from './x-amz-target-aws-shield20160616-associate-proactive-engagement-details'
import { XAmzTargetAWSShield20160616CreateProtectionRouter } from './x-amz-target-aws-shield20160616-create-protection'
import { XAmzTargetAWSShield20160616CreateProtectionGroupRouter } from './x-amz-target-aws-shield20160616-create-protection-group'
import { XAmzTargetAWSShield20160616CreateSubscriptionRouter } from './x-amz-target-aws-shield20160616-create-subscription'
import { XAmzTargetAWSShield20160616DeleteProtectionRouter } from './x-amz-target-aws-shield20160616-delete-protection'
import { XAmzTargetAWSShield20160616DeleteProtectionGroupRouter } from './x-amz-target-aws-shield20160616-delete-protection-group'
import { XAmzTargetAWSShield20160616DeleteSubscriptionRouter } from './x-amz-target-aws-shield20160616-delete-subscription'
import { XAmzTargetAWSShield20160616DescribeAttackRouter } from './x-amz-target-aws-shield20160616-describe-attack'
import { XAmzTargetAWSShield20160616DescribeAttackStatisticsRouter } from './x-amz-target-aws-shield20160616-describe-attack-statistics'
import { XAmzTargetAWSShield20160616DescribeDRTAccessRouter } from './x-amz-target-aws-shield20160616-describe-drt-access'
import { XAmzTargetAWSShield20160616DescribeEmergencyContactSettingsRouter } from './x-amz-target-aws-shield20160616-describe-emergency-contact-settings'
import { XAmzTargetAWSShield20160616DescribeProtectionRouter } from './x-amz-target-aws-shield20160616-describe-protection'
import { XAmzTargetAWSShield20160616DescribeProtectionGroupRouter } from './x-amz-target-aws-shield20160616-describe-protection-group'
import { XAmzTargetAWSShield20160616DescribeSubscriptionRouter } from './x-amz-target-aws-shield20160616-describe-subscription'
import { XAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponseRouter } from './x-amz-target-aws-shield20160616-disable-application-layer-automatic-response'
import { XAmzTargetAWSShield20160616DisableProactiveEngagementRouter } from './x-amz-target-aws-shield20160616-disable-proactive-engagement'
import { XAmzTargetAWSShield20160616DisassociateDRTLogBucketRouter } from './x-amz-target-aws-shield20160616-disassociate-drt-log-bucket'
import { XAmzTargetAWSShield20160616DisassociateDRTRoleRouter } from './x-amz-target-aws-shield20160616-disassociate-drt-role'
import { XAmzTargetAWSShield20160616DisassociateHealthCheckRouter } from './x-amz-target-aws-shield20160616-disassociate-health-check'
import { XAmzTargetAWSShield20160616EnableApplicationLayerAutomaticResponseRouter } from './x-amz-target-aws-shield20160616-enable-application-layer-automatic-response'
import { XAmzTargetAWSShield20160616EnableProactiveEngagementRouter } from './x-amz-target-aws-shield20160616-enable-proactive-engagement'
import { XAmzTargetAWSShield20160616GetSubscriptionStateRouter } from './x-amz-target-aws-shield20160616-get-subscription-state'
import { XAmzTargetAWSShield20160616ListAttacksRouter } from './x-amz-target-aws-shield20160616-list-attacks'
import { XAmzTargetAWSShield20160616ListProtectionGroupsRouter } from './x-amz-target-aws-shield20160616-list-protection-groups'
import { XAmzTargetAWSShield20160616ListProtectionsRouter } from './x-amz-target-aws-shield20160616-list-protections'
import { XAmzTargetAWSShield20160616ListResourcesInProtectionGroupRouter } from './x-amz-target-aws-shield20160616-list-resources-in-protection-group'
import { XAmzTargetAWSShield20160616ListTagsForResourceRouter } from './x-amz-target-aws-shield20160616-list-tags-for-resource'
import { XAmzTargetAWSShield20160616TagResourceRouter } from './x-amz-target-aws-shield20160616-tag-resource'
import { XAmzTargetAWSShield20160616UntagResourceRouter } from './x-amz-target-aws-shield20160616-untag-resource'
import { XAmzTargetAWSShield20160616UpdateApplicationLayerAutomaticResponseRouter } from './x-amz-target-aws-shield20160616-update-application-layer-automatic-response'
import { XAmzTargetAWSShield20160616UpdateEmergencyContactSettingsRouter } from './x-amz-target-aws-shield20160616-update-emergency-contact-settings'
import { XAmzTargetAWSShield20160616UpdateProtectionGroupRouter } from './x-amz-target-aws-shield20160616-update-protection-group'
import { XAmzTargetAWSShield20160616UpdateSubscriptionRouter } from './x-amz-target-aws-shield20160616-update-subscription'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSShield20160616AssociateDRTLogBucket:
    XAmzTargetAWSShield20160616AssociateDRTLogBucketRouter,
  XAmzTargetAWSShield20160616AssociateDRTRole: XAmzTargetAWSShield20160616AssociateDRTRoleRouter,
  XAmzTargetAWSShield20160616AssociateHealthCheck:
    XAmzTargetAWSShield20160616AssociateHealthCheckRouter,
  XAmzTargetAWSShield20160616AssociateProactiveEngagementDetails:
    XAmzTargetAWSShield20160616AssociateProactiveEngagementDetailsRouter,
  XAmzTargetAWSShield20160616CreateProtection: XAmzTargetAWSShield20160616CreateProtectionRouter,
  XAmzTargetAWSShield20160616CreateProtectionGroup:
    XAmzTargetAWSShield20160616CreateProtectionGroupRouter,
  XAmzTargetAWSShield20160616CreateSubscription:
    XAmzTargetAWSShield20160616CreateSubscriptionRouter,
  XAmzTargetAWSShield20160616DeleteProtection: XAmzTargetAWSShield20160616DeleteProtectionRouter,
  XAmzTargetAWSShield20160616DeleteProtectionGroup:
    XAmzTargetAWSShield20160616DeleteProtectionGroupRouter,
  XAmzTargetAWSShield20160616DeleteSubscription:
    XAmzTargetAWSShield20160616DeleteSubscriptionRouter,
  XAmzTargetAWSShield20160616DescribeAttack: XAmzTargetAWSShield20160616DescribeAttackRouter,
  XAmzTargetAWSShield20160616DescribeAttackStatistics:
    XAmzTargetAWSShield20160616DescribeAttackStatisticsRouter,
  XAmzTargetAWSShield20160616DescribeDRTAccess: XAmzTargetAWSShield20160616DescribeDRTAccessRouter,
  XAmzTargetAWSShield20160616DescribeEmergencyContactSettings:
    XAmzTargetAWSShield20160616DescribeEmergencyContactSettingsRouter,
  XAmzTargetAWSShield20160616DescribeProtection:
    XAmzTargetAWSShield20160616DescribeProtectionRouter,
  XAmzTargetAWSShield20160616DescribeProtectionGroup:
    XAmzTargetAWSShield20160616DescribeProtectionGroupRouter,
  XAmzTargetAWSShield20160616DescribeSubscription:
    XAmzTargetAWSShield20160616DescribeSubscriptionRouter,
  XAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponse:
    XAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponseRouter,
  XAmzTargetAWSShield20160616DisableProactiveEngagement:
    XAmzTargetAWSShield20160616DisableProactiveEngagementRouter,
  XAmzTargetAWSShield20160616DisassociateDRTLogBucket:
    XAmzTargetAWSShield20160616DisassociateDRTLogBucketRouter,
  XAmzTargetAWSShield20160616DisassociateDRTRole:
    XAmzTargetAWSShield20160616DisassociateDRTRoleRouter,
  XAmzTargetAWSShield20160616DisassociateHealthCheck:
    XAmzTargetAWSShield20160616DisassociateHealthCheckRouter,
  XAmzTargetAWSShield20160616EnableApplicationLayerAutomaticResponse:
    XAmzTargetAWSShield20160616EnableApplicationLayerAutomaticResponseRouter,
  XAmzTargetAWSShield20160616EnableProactiveEngagement:
    XAmzTargetAWSShield20160616EnableProactiveEngagementRouter,
  XAmzTargetAWSShield20160616GetSubscriptionState:
    XAmzTargetAWSShield20160616GetSubscriptionStateRouter,
  XAmzTargetAWSShield20160616ListAttacks: XAmzTargetAWSShield20160616ListAttacksRouter,
  XAmzTargetAWSShield20160616ListProtectionGroups:
    XAmzTargetAWSShield20160616ListProtectionGroupsRouter,
  XAmzTargetAWSShield20160616ListProtections: XAmzTargetAWSShield20160616ListProtectionsRouter,
  XAmzTargetAWSShield20160616ListResourcesInProtectionGroup:
    XAmzTargetAWSShield20160616ListResourcesInProtectionGroupRouter,
  XAmzTargetAWSShield20160616ListTagsForResource:
    XAmzTargetAWSShield20160616ListTagsForResourceRouter,
  XAmzTargetAWSShield20160616TagResource: XAmzTargetAWSShield20160616TagResourceRouter,
  XAmzTargetAWSShield20160616UntagResource: XAmzTargetAWSShield20160616UntagResourceRouter,
  XAmzTargetAWSShield20160616UpdateApplicationLayerAutomaticResponse:
    XAmzTargetAWSShield20160616UpdateApplicationLayerAutomaticResponseRouter,
  XAmzTargetAWSShield20160616UpdateEmergencyContactSettings:
    XAmzTargetAWSShield20160616UpdateEmergencyContactSettingsRouter,
  XAmzTargetAWSShield20160616UpdateProtectionGroup:
    XAmzTargetAWSShield20160616UpdateProtectionGroupRouter,
  XAmzTargetAWSShield20160616UpdateSubscription:
    XAmzTargetAWSShield20160616UpdateSubscriptionRouter,
})
