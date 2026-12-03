import { initTRPC } from '@trpc/server'
import { createReplicationSetRouter } from './create-replication-set'
import { createResponsePlanRouter } from './create-response-plan'
import { createTimelineEventRouter } from './create-timeline-event'
import { deleteIncidentRecordRouter } from './delete-incident-record'
import { deleteReplicationSetArnRouter } from './delete-replication-set-arn'
import { deleteResourcePolicyRouter } from './delete-resource-policy'
import { deleteResponsePlanRouter } from './delete-response-plan'
import { deleteTimelineEventRouter } from './delete-timeline-event'
import { getIncidentRecordArnRouter } from './get-incident-record-arn'
import { getReplicationSetArnRouter } from './get-replication-set-arn'
import { getResourcePoliciesResourceArnRouter } from './get-resource-policies-resource-arn'
import { getResponsePlanArnRouter } from './get-response-plan-arn'
import { getTimelineEventEventIdIncidentRecordArnRouter } from './get-timeline-event-event-id-incident-record-arn'
import { listIncidentRecordsRouter } from './list-incident-records'
import { listRelatedItemsRouter } from './list-related-items'
import { listReplicationSetsRouter } from './list-replication-sets'
import { listResponsePlansRouter } from './list-response-plans'
import { tagsRouter } from './tags'
import { listTimelineEventsRouter } from './list-timeline-events'
import { putResourcePolicyRouter } from './put-resource-policy'
import { startIncidentRouter } from './start-incident'
import { updateDeletionProtectionRouter } from './update-deletion-protection'
import { updateIncidentRecordRouter } from './update-incident-record'
import { updateRelatedItemsRouter } from './update-related-items'
import { updateReplicationSetRouter } from './update-replication-set'
import { updateResponsePlanRouter } from './update-response-plan'
import { updateTimelineEventRouter } from './update-timeline-event'

const t = initTRPC.create()

export const appRouter = t.router({
  createReplicationSet: createReplicationSetRouter,
  createResponsePlan: createResponsePlanRouter,
  createTimelineEvent: createTimelineEventRouter,
  deleteIncidentRecord: deleteIncidentRecordRouter,
  deleteReplicationSetArn: deleteReplicationSetArnRouter,
  deleteResourcePolicy: deleteResourcePolicyRouter,
  deleteResponsePlan: deleteResponsePlanRouter,
  deleteTimelineEvent: deleteTimelineEventRouter,
  getIncidentRecordArn: getIncidentRecordArnRouter,
  getReplicationSetArn: getReplicationSetArnRouter,
  getResourcePoliciesResourceArn: getResourcePoliciesResourceArnRouter,
  getResponsePlanArn: getResponsePlanArnRouter,
  getTimelineEventEventIdIncidentRecordArn: getTimelineEventEventIdIncidentRecordArnRouter,
  listIncidentRecords: listIncidentRecordsRouter,
  listRelatedItems: listRelatedItemsRouter,
  listReplicationSets: listReplicationSetsRouter,
  listResponsePlans: listResponsePlansRouter,
  tags: tagsRouter,
  listTimelineEvents: listTimelineEventsRouter,
  putResourcePolicy: putResourcePolicyRouter,
  startIncident: startIncidentRouter,
  updateDeletionProtection: updateDeletionProtectionRouter,
  updateIncidentRecord: updateIncidentRecordRouter,
  updateRelatedItems: updateRelatedItemsRouter,
  updateReplicationSet: updateReplicationSetRouter,
  updateResponsePlan: updateResponsePlanRouter,
  updateTimelineEvent: updateTimelineEventRouter,
})
