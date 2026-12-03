import { initTRPC } from '@trpc/server'
import { XAmzTargetLogs20140328AssociateKmsKeyRouter } from './x-amz-target-logs20140328-associate-kms-key'
import { XAmzTargetLogs20140328CancelExportTaskRouter } from './x-amz-target-logs20140328-cancel-export-task'
import { XAmzTargetLogs20140328CreateExportTaskRouter } from './x-amz-target-logs20140328-create-export-task'
import { XAmzTargetLogs20140328CreateLogGroupRouter } from './x-amz-target-logs20140328-create-log-group'
import { XAmzTargetLogs20140328CreateLogStreamRouter } from './x-amz-target-logs20140328-create-log-stream'
import { XAmzTargetLogs20140328DeleteAccountPolicyRouter } from './x-amz-target-logs20140328-delete-account-policy'
import { XAmzTargetLogs20140328DeleteDataProtectionPolicyRouter } from './x-amz-target-logs20140328-delete-data-protection-policy'
import { XAmzTargetLogs20140328DeleteDestinationRouter } from './x-amz-target-logs20140328-delete-destination'
import { XAmzTargetLogs20140328DeleteLogGroupRouter } from './x-amz-target-logs20140328-delete-log-group'
import { XAmzTargetLogs20140328DeleteLogStreamRouter } from './x-amz-target-logs20140328-delete-log-stream'
import { XAmzTargetLogs20140328DeleteMetricFilterRouter } from './x-amz-target-logs20140328-delete-metric-filter'
import { XAmzTargetLogs20140328DeleteQueryDefinitionRouter } from './x-amz-target-logs20140328-delete-query-definition'
import { XAmzTargetLogs20140328DeleteResourcePolicyRouter } from './x-amz-target-logs20140328-delete-resource-policy'
import { XAmzTargetLogs20140328DeleteRetentionPolicyRouter } from './x-amz-target-logs20140328-delete-retention-policy'
import { XAmzTargetLogs20140328DeleteSubscriptionFilterRouter } from './x-amz-target-logs20140328-delete-subscription-filter'
import { XAmzTargetLogs20140328DescribeAccountPoliciesRouter } from './x-amz-target-logs20140328-describe-account-policies'
import { XAmzTargetLogs20140328DescribeDestinationsRouter } from './x-amz-target-logs20140328-describe-destinations'
import { XAmzTargetLogs20140328DescribeExportTasksRouter } from './x-amz-target-logs20140328-describe-export-tasks'
import { XAmzTargetLogs20140328DescribeLogGroupsRouter } from './x-amz-target-logs20140328-describe-log-groups'
import { XAmzTargetLogs20140328DescribeLogStreamsRouter } from './x-amz-target-logs20140328-describe-log-streams'
import { XAmzTargetLogs20140328DescribeMetricFiltersRouter } from './x-amz-target-logs20140328-describe-metric-filters'
import { XAmzTargetLogs20140328DescribeQueriesRouter } from './x-amz-target-logs20140328-describe-queries'
import { XAmzTargetLogs20140328DescribeQueryDefinitionsRouter } from './x-amz-target-logs20140328-describe-query-definitions'
import { XAmzTargetLogs20140328DescribeResourcePoliciesRouter } from './x-amz-target-logs20140328-describe-resource-policies'
import { XAmzTargetLogs20140328DescribeSubscriptionFiltersRouter } from './x-amz-target-logs20140328-describe-subscription-filters'
import { XAmzTargetLogs20140328DisassociateKmsKeyRouter } from './x-amz-target-logs20140328-disassociate-kms-key'
import { XAmzTargetLogs20140328FilterLogEventsRouter } from './x-amz-target-logs20140328-filter-log-events'
import { XAmzTargetLogs20140328GetDataProtectionPolicyRouter } from './x-amz-target-logs20140328-get-data-protection-policy'
import { XAmzTargetLogs20140328GetLogEventsRouter } from './x-amz-target-logs20140328-get-log-events'
import { XAmzTargetLogs20140328GetLogGroupFieldsRouter } from './x-amz-target-logs20140328-get-log-group-fields'
import { XAmzTargetLogs20140328GetLogRecordRouter } from './x-amz-target-logs20140328-get-log-record'
import { XAmzTargetLogs20140328GetQueryResultsRouter } from './x-amz-target-logs20140328-get-query-results'
import { XAmzTargetLogs20140328ListTagsForResourceRouter } from './x-amz-target-logs20140328-list-tags-for-resource'
import { XAmzTargetLogs20140328ListTagsLogGroupRouter } from './x-amz-target-logs20140328-list-tags-log-group'
import { XAmzTargetLogs20140328PutAccountPolicyRouter } from './x-amz-target-logs20140328-put-account-policy'
import { XAmzTargetLogs20140328PutDataProtectionPolicyRouter } from './x-amz-target-logs20140328-put-data-protection-policy'
import { XAmzTargetLogs20140328PutDestinationRouter } from './x-amz-target-logs20140328-put-destination'
import { XAmzTargetLogs20140328PutDestinationPolicyRouter } from './x-amz-target-logs20140328-put-destination-policy'
import { XAmzTargetLogs20140328PutLogEventsRouter } from './x-amz-target-logs20140328-put-log-events'
import { XAmzTargetLogs20140328PutMetricFilterRouter } from './x-amz-target-logs20140328-put-metric-filter'
import { XAmzTargetLogs20140328PutQueryDefinitionRouter } from './x-amz-target-logs20140328-put-query-definition'
import { XAmzTargetLogs20140328PutResourcePolicyRouter } from './x-amz-target-logs20140328-put-resource-policy'
import { XAmzTargetLogs20140328PutRetentionPolicyRouter } from './x-amz-target-logs20140328-put-retention-policy'
import { XAmzTargetLogs20140328PutSubscriptionFilterRouter } from './x-amz-target-logs20140328-put-subscription-filter'
import { XAmzTargetLogs20140328StartQueryRouter } from './x-amz-target-logs20140328-start-query'
import { XAmzTargetLogs20140328StopQueryRouter } from './x-amz-target-logs20140328-stop-query'
import { XAmzTargetLogs20140328TagLogGroupRouter } from './x-amz-target-logs20140328-tag-log-group'
import { XAmzTargetLogs20140328TagResourceRouter } from './x-amz-target-logs20140328-tag-resource'
import { XAmzTargetLogs20140328TestMetricFilterRouter } from './x-amz-target-logs20140328-test-metric-filter'
import { XAmzTargetLogs20140328UntagLogGroupRouter } from './x-amz-target-logs20140328-untag-log-group'
import { XAmzTargetLogs20140328UntagResourceRouter } from './x-amz-target-logs20140328-untag-resource'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetLogs20140328AssociateKmsKey: XAmzTargetLogs20140328AssociateKmsKeyRouter,
  XAmzTargetLogs20140328CancelExportTask: XAmzTargetLogs20140328CancelExportTaskRouter,
  XAmzTargetLogs20140328CreateExportTask: XAmzTargetLogs20140328CreateExportTaskRouter,
  XAmzTargetLogs20140328CreateLogGroup: XAmzTargetLogs20140328CreateLogGroupRouter,
  XAmzTargetLogs20140328CreateLogStream: XAmzTargetLogs20140328CreateLogStreamRouter,
  XAmzTargetLogs20140328DeleteAccountPolicy: XAmzTargetLogs20140328DeleteAccountPolicyRouter,
  XAmzTargetLogs20140328DeleteDataProtectionPolicy:
    XAmzTargetLogs20140328DeleteDataProtectionPolicyRouter,
  XAmzTargetLogs20140328DeleteDestination: XAmzTargetLogs20140328DeleteDestinationRouter,
  XAmzTargetLogs20140328DeleteLogGroup: XAmzTargetLogs20140328DeleteLogGroupRouter,
  XAmzTargetLogs20140328DeleteLogStream: XAmzTargetLogs20140328DeleteLogStreamRouter,
  XAmzTargetLogs20140328DeleteMetricFilter: XAmzTargetLogs20140328DeleteMetricFilterRouter,
  XAmzTargetLogs20140328DeleteQueryDefinition: XAmzTargetLogs20140328DeleteQueryDefinitionRouter,
  XAmzTargetLogs20140328DeleteResourcePolicy: XAmzTargetLogs20140328DeleteResourcePolicyRouter,
  XAmzTargetLogs20140328DeleteRetentionPolicy: XAmzTargetLogs20140328DeleteRetentionPolicyRouter,
  XAmzTargetLogs20140328DeleteSubscriptionFilter:
    XAmzTargetLogs20140328DeleteSubscriptionFilterRouter,
  XAmzTargetLogs20140328DescribeAccountPolicies:
    XAmzTargetLogs20140328DescribeAccountPoliciesRouter,
  XAmzTargetLogs20140328DescribeDestinations: XAmzTargetLogs20140328DescribeDestinationsRouter,
  XAmzTargetLogs20140328DescribeExportTasks: XAmzTargetLogs20140328DescribeExportTasksRouter,
  XAmzTargetLogs20140328DescribeLogGroups: XAmzTargetLogs20140328DescribeLogGroupsRouter,
  XAmzTargetLogs20140328DescribeLogStreams: XAmzTargetLogs20140328DescribeLogStreamsRouter,
  XAmzTargetLogs20140328DescribeMetricFilters: XAmzTargetLogs20140328DescribeMetricFiltersRouter,
  XAmzTargetLogs20140328DescribeQueries: XAmzTargetLogs20140328DescribeQueriesRouter,
  XAmzTargetLogs20140328DescribeQueryDefinitions:
    XAmzTargetLogs20140328DescribeQueryDefinitionsRouter,
  XAmzTargetLogs20140328DescribeResourcePolicies:
    XAmzTargetLogs20140328DescribeResourcePoliciesRouter,
  XAmzTargetLogs20140328DescribeSubscriptionFilters:
    XAmzTargetLogs20140328DescribeSubscriptionFiltersRouter,
  XAmzTargetLogs20140328DisassociateKmsKey: XAmzTargetLogs20140328DisassociateKmsKeyRouter,
  XAmzTargetLogs20140328FilterLogEvents: XAmzTargetLogs20140328FilterLogEventsRouter,
  XAmzTargetLogs20140328GetDataProtectionPolicy:
    XAmzTargetLogs20140328GetDataProtectionPolicyRouter,
  XAmzTargetLogs20140328GetLogEvents: XAmzTargetLogs20140328GetLogEventsRouter,
  XAmzTargetLogs20140328GetLogGroupFields: XAmzTargetLogs20140328GetLogGroupFieldsRouter,
  XAmzTargetLogs20140328GetLogRecord: XAmzTargetLogs20140328GetLogRecordRouter,
  XAmzTargetLogs20140328GetQueryResults: XAmzTargetLogs20140328GetQueryResultsRouter,
  XAmzTargetLogs20140328ListTagsForResource: XAmzTargetLogs20140328ListTagsForResourceRouter,
  XAmzTargetLogs20140328ListTagsLogGroup: XAmzTargetLogs20140328ListTagsLogGroupRouter,
  XAmzTargetLogs20140328PutAccountPolicy: XAmzTargetLogs20140328PutAccountPolicyRouter,
  XAmzTargetLogs20140328PutDataProtectionPolicy:
    XAmzTargetLogs20140328PutDataProtectionPolicyRouter,
  XAmzTargetLogs20140328PutDestination: XAmzTargetLogs20140328PutDestinationRouter,
  XAmzTargetLogs20140328PutDestinationPolicy: XAmzTargetLogs20140328PutDestinationPolicyRouter,
  XAmzTargetLogs20140328PutLogEvents: XAmzTargetLogs20140328PutLogEventsRouter,
  XAmzTargetLogs20140328PutMetricFilter: XAmzTargetLogs20140328PutMetricFilterRouter,
  XAmzTargetLogs20140328PutQueryDefinition: XAmzTargetLogs20140328PutQueryDefinitionRouter,
  XAmzTargetLogs20140328PutResourcePolicy: XAmzTargetLogs20140328PutResourcePolicyRouter,
  XAmzTargetLogs20140328PutRetentionPolicy: XAmzTargetLogs20140328PutRetentionPolicyRouter,
  XAmzTargetLogs20140328PutSubscriptionFilter: XAmzTargetLogs20140328PutSubscriptionFilterRouter,
  XAmzTargetLogs20140328StartQuery: XAmzTargetLogs20140328StartQueryRouter,
  XAmzTargetLogs20140328StopQuery: XAmzTargetLogs20140328StopQueryRouter,
  XAmzTargetLogs20140328TagLogGroup: XAmzTargetLogs20140328TagLogGroupRouter,
  XAmzTargetLogs20140328TagResource: XAmzTargetLogs20140328TagResourceRouter,
  XAmzTargetLogs20140328TestMetricFilter: XAmzTargetLogs20140328TestMetricFilterRouter,
  XAmzTargetLogs20140328UntagLogGroup: XAmzTargetLogs20140328UntagLogGroupRouter,
  XAmzTargetLogs20140328UntagResource: XAmzTargetLogs20140328UntagResourceRouter,
})
