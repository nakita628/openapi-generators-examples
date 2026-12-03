import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSHealth20160804DescribeAffectedAccountsForOrganizationRouter } from './x-amz-target-aws-health20160804-describe-affected-accounts-for-organization'
import { XAmzTargetAWSHealth20160804DescribeAffectedEntitiesRouter } from './x-amz-target-aws-health20160804-describe-affected-entities'
import { XAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganizationRouter } from './x-amz-target-aws-health20160804-describe-affected-entities-for-organization'
import { XAmzTargetAWSHealth20160804DescribeEntityAggregatesRouter } from './x-amz-target-aws-health20160804-describe-entity-aggregates'
import { XAmzTargetAWSHealth20160804DescribeEventAggregatesRouter } from './x-amz-target-aws-health20160804-describe-event-aggregates'
import { XAmzTargetAWSHealth20160804DescribeEventDetailsRouter } from './x-amz-target-aws-health20160804-describe-event-details'
import { XAmzTargetAWSHealth20160804DescribeEventDetailsForOrganizationRouter } from './x-amz-target-aws-health20160804-describe-event-details-for-organization'
import { XAmzTargetAWSHealth20160804DescribeEventTypesRouter } from './x-amz-target-aws-health20160804-describe-event-types'
import { XAmzTargetAWSHealth20160804DescribeEventsRouter } from './x-amz-target-aws-health20160804-describe-events'
import { XAmzTargetAWSHealth20160804DescribeEventsForOrganizationRouter } from './x-amz-target-aws-health20160804-describe-events-for-organization'
import { XAmzTargetAWSHealth20160804DescribeHealthServiceStatusForOrganizationRouter } from './x-amz-target-aws-health20160804-describe-health-service-status-for-organization'
import { XAmzTargetAWSHealth20160804DisableHealthServiceAccessForOrganizationRouter } from './x-amz-target-aws-health20160804-disable-health-service-access-for-organization'
import { XAmzTargetAWSHealth20160804EnableHealthServiceAccessForOrganizationRouter } from './x-amz-target-aws-health20160804-enable-health-service-access-for-organization'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSHealth20160804DescribeAffectedAccountsForOrganization:
    XAmzTargetAWSHealth20160804DescribeAffectedAccountsForOrganizationRouter,
  XAmzTargetAWSHealth20160804DescribeAffectedEntities:
    XAmzTargetAWSHealth20160804DescribeAffectedEntitiesRouter,
  XAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganization:
    XAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganizationRouter,
  XAmzTargetAWSHealth20160804DescribeEntityAggregates:
    XAmzTargetAWSHealth20160804DescribeEntityAggregatesRouter,
  XAmzTargetAWSHealth20160804DescribeEventAggregates:
    XAmzTargetAWSHealth20160804DescribeEventAggregatesRouter,
  XAmzTargetAWSHealth20160804DescribeEventDetails:
    XAmzTargetAWSHealth20160804DescribeEventDetailsRouter,
  XAmzTargetAWSHealth20160804DescribeEventDetailsForOrganization:
    XAmzTargetAWSHealth20160804DescribeEventDetailsForOrganizationRouter,
  XAmzTargetAWSHealth20160804DescribeEventTypes:
    XAmzTargetAWSHealth20160804DescribeEventTypesRouter,
  XAmzTargetAWSHealth20160804DescribeEvents: XAmzTargetAWSHealth20160804DescribeEventsRouter,
  XAmzTargetAWSHealth20160804DescribeEventsForOrganization:
    XAmzTargetAWSHealth20160804DescribeEventsForOrganizationRouter,
  XAmzTargetAWSHealth20160804DescribeHealthServiceStatusForOrganization:
    XAmzTargetAWSHealth20160804DescribeHealthServiceStatusForOrganizationRouter,
  XAmzTargetAWSHealth20160804DisableHealthServiceAccessForOrganization:
    XAmzTargetAWSHealth20160804DisableHealthServiceAccessForOrganizationRouter,
  XAmzTargetAWSHealth20160804EnableHealthServiceAccessForOrganization:
    XAmzTargetAWSHealth20160804EnableHealthServiceAccessForOrganizationRouter,
})
