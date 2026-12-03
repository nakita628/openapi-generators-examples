import { initTRPC } from '@trpc/server'
import { XAmzTargetTimestream20181101CancelQueryRouter } from './x-amz-target-timestream20181101-cancel-query'
import { XAmzTargetTimestream20181101CreateScheduledQueryRouter } from './x-amz-target-timestream20181101-create-scheduled-query'
import { XAmzTargetTimestream20181101DeleteScheduledQueryRouter } from './x-amz-target-timestream20181101-delete-scheduled-query'
import { XAmzTargetTimestream20181101DescribeEndpointsRouter } from './x-amz-target-timestream20181101-describe-endpoints'
import { XAmzTargetTimestream20181101DescribeScheduledQueryRouter } from './x-amz-target-timestream20181101-describe-scheduled-query'
import { XAmzTargetTimestream20181101ExecuteScheduledQueryRouter } from './x-amz-target-timestream20181101-execute-scheduled-query'
import { XAmzTargetTimestream20181101ListScheduledQueriesRouter } from './x-amz-target-timestream20181101-list-scheduled-queries'
import { XAmzTargetTimestream20181101ListTagsForResourceRouter } from './x-amz-target-timestream20181101-list-tags-for-resource'
import { XAmzTargetTimestream20181101PrepareQueryRouter } from './x-amz-target-timestream20181101-prepare-query'
import { XAmzTargetTimestream20181101QueryRouter } from './x-amz-target-timestream20181101-query'
import { XAmzTargetTimestream20181101TagResourceRouter } from './x-amz-target-timestream20181101-tag-resource'
import { XAmzTargetTimestream20181101UntagResourceRouter } from './x-amz-target-timestream20181101-untag-resource'
import { XAmzTargetTimestream20181101UpdateScheduledQueryRouter } from './x-amz-target-timestream20181101-update-scheduled-query'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetTimestream20181101CancelQuery: XAmzTargetTimestream20181101CancelQueryRouter,
  XAmzTargetTimestream20181101CreateScheduledQuery:
    XAmzTargetTimestream20181101CreateScheduledQueryRouter,
  XAmzTargetTimestream20181101DeleteScheduledQuery:
    XAmzTargetTimestream20181101DeleteScheduledQueryRouter,
  XAmzTargetTimestream20181101DescribeEndpoints:
    XAmzTargetTimestream20181101DescribeEndpointsRouter,
  XAmzTargetTimestream20181101DescribeScheduledQuery:
    XAmzTargetTimestream20181101DescribeScheduledQueryRouter,
  XAmzTargetTimestream20181101ExecuteScheduledQuery:
    XAmzTargetTimestream20181101ExecuteScheduledQueryRouter,
  XAmzTargetTimestream20181101ListScheduledQueries:
    XAmzTargetTimestream20181101ListScheduledQueriesRouter,
  XAmzTargetTimestream20181101ListTagsForResource:
    XAmzTargetTimestream20181101ListTagsForResourceRouter,
  XAmzTargetTimestream20181101PrepareQuery: XAmzTargetTimestream20181101PrepareQueryRouter,
  XAmzTargetTimestream20181101Query: XAmzTargetTimestream20181101QueryRouter,
  XAmzTargetTimestream20181101TagResource: XAmzTargetTimestream20181101TagResourceRouter,
  XAmzTargetTimestream20181101UntagResource: XAmzTargetTimestream20181101UntagResourceRouter,
  XAmzTargetTimestream20181101UpdateScheduledQuery:
    XAmzTargetTimestream20181101UpdateScheduledQueryRouter,
})
