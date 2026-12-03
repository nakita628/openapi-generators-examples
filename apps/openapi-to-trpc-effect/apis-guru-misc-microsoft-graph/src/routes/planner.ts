import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema,
  MicrosoftGraphPlannerBucketCollectionResponseSchema,
  MicrosoftGraphPlannerBucketSchema,
  MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema,
  MicrosoftGraphPlannerPlanCollectionResponseSchema,
  MicrosoftGraphPlannerPlanDetailsSchema,
  MicrosoftGraphPlannerPlanSchema,
  MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema,
  MicrosoftGraphPlannerSchema,
  MicrosoftGraphPlannerTaskCollectionResponseSchema,
  MicrosoftGraphPlannerTaskDetailsSchema,
  MicrosoftGraphPlannerTaskSchema,
} from '../components'

const t = initTRPC.create()

export const plannerRouter = t.router({
  getPlanner: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'buckets', 'plans', 'tasks'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'buckets', 'plans', 'tasks'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlanner: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphPlannerSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBuckets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'name',
                'name desc',
                'orderHint',
                'orderHint desc',
                'planId',
                'planId desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'name', 'orderHint', 'planId', 'tasks'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'tasks'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerBucketCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerBuckets: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphPlannerBucketSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerBucketSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerBucket-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'name', 'orderHint', 'planId', 'tasks'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'tasks'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerBucketSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'plannerBucket-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerBucket-id': Schema.String,
          body: MicrosoftGraphPlannerBucketSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerBucketSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerBucket-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'activeChecklistItemCount',
                'activeChecklistItemCount desc',
                'appliedCategories',
                'appliedCategories desc',
                'assigneePriority',
                'assigneePriority desc',
                'assignments',
                'assignments desc',
                'bucketId',
                'bucketId desc',
                'checklistItemCount',
                'checklistItemCount desc',
                'completedBy',
                'completedBy desc',
                'completedDateTime',
                'completedDateTime desc',
                'conversationThreadId',
                'conversationThreadId desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'dueDateTime',
                'dueDateTime desc',
                'hasDescription',
                'hasDescription desc',
                'orderHint',
                'orderHint desc',
                'percentComplete',
                'percentComplete desc',
                'planId',
                'planId desc',
                'previewType',
                'previewType desc',
                'priority',
                'priority desc',
                'referenceCount',
                'referenceCount desc',
                'startDateTime',
                'startDateTime desc',
                'title',
                'title desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'activeChecklistItemCount',
                'appliedCategories',
                'assigneePriority',
                'assignments',
                'bucketId',
                'checklistItemCount',
                'completedBy',
                'completedDateTime',
                'conversationThreadId',
                'createdBy',
                'createdDateTime',
                'dueDateTime',
                'hasDescription',
                'orderHint',
                'percentComplete',
                'planId',
                'previewType',
                'priority',
                'referenceCount',
                'startDateTime',
                'title',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerBucketsPlannerBucketIdTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'plannerBucket-id': Schema.String, body: MicrosoftGraphPlannerTaskSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerBucket-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerBucket-id': Schema.String,
          'plannerTask-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'activeChecklistItemCount',
                'appliedCategories',
                'assigneePriority',
                'assignments',
                'bucketId',
                'checklistItemCount',
                'completedBy',
                'completedDateTime',
                'conversationThreadId',
                'createdBy',
                'createdDateTime',
                'dueDateTime',
                'hasDescription',
                'orderHint',
                'percentComplete',
                'planId',
                'previewType',
                'priority',
                'referenceCount',
                'startDateTime',
                'title',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'plannerBucket-id': Schema.String, 'plannerTask-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerBucket-id': Schema.String,
          'plannerTask-id': Schema.String,
          body: MicrosoftGraphPlannerTaskSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerBucket-id': Schema.String,
          'plannerTask-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'orderHintsByAssignee', 'unassignedOrderHint']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'plannerBucket-id': Schema.String, 'plannerTask-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerBucket-id': Schema.String,
          'plannerTask-id': Schema.String,
          body: MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerBucket-id': Schema.String,
          'plannerTask-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'orderHint'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'plannerBucket-id': Schema.String, 'plannerTask-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerBucket-id': Schema.String,
          'plannerTask-id': Schema.String,
          body: MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerBucket-id': Schema.String,
          'plannerTask-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'checklist', 'description', 'previewType', 'references']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'plannerBucket-id': Schema.String, 'plannerTask-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerBucket-id': Schema.String,
          'plannerTask-id': Schema.String,
          body: MicrosoftGraphPlannerTaskDetailsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerBucket-id': Schema.String,
          'plannerTask-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'orderHint'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'plannerBucket-id': Schema.String, 'plannerTask-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerBucket-id': Schema.String,
          'plannerTask-id': Schema.String,
          body: MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'container',
                'container desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'owner',
                'owner desc',
                'title',
                'title desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'container',
                'createdBy',
                'createdDateTime',
                'owner',
                'title',
                'buckets',
                'details',
                'tasks',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'buckets', 'details', 'tasks'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerPlanCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerPlans: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphPlannerPlanSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerPlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'container',
                'createdBy',
                'createdDateTime',
                'owner',
                'title',
                'buckets',
                'details',
                'tasks',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'buckets', 'details', 'tasks'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerPlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'plannerPlan-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'plannerPlan-id': Schema.String, body: MicrosoftGraphPlannerPlanSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerPlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBuckets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'name',
                'name desc',
                'orderHint',
                'orderHint desc',
                'planId',
                'planId desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'name', 'orderHint', 'planId', 'tasks'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'tasks'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerBucketCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerPlansPlannerPlanIdBuckets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'plannerPlan-id': Schema.String, body: MicrosoftGraphPlannerBucketSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerBucketSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          'plannerBucket-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'name', 'orderHint', 'planId', 'tasks'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'tasks'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerBucketSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'plannerPlan-id': Schema.String, 'plannerBucket-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          'plannerBucket-id': Schema.String,
          body: MicrosoftGraphPlannerBucketSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerBucketSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          'plannerBucket-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'activeChecklistItemCount',
                'activeChecklistItemCount desc',
                'appliedCategories',
                'appliedCategories desc',
                'assigneePriority',
                'assigneePriority desc',
                'assignments',
                'assignments desc',
                'bucketId',
                'bucketId desc',
                'checklistItemCount',
                'checklistItemCount desc',
                'completedBy',
                'completedBy desc',
                'completedDateTime',
                'completedDateTime desc',
                'conversationThreadId',
                'conversationThreadId desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'dueDateTime',
                'dueDateTime desc',
                'hasDescription',
                'hasDescription desc',
                'orderHint',
                'orderHint desc',
                'percentComplete',
                'percentComplete desc',
                'planId',
                'planId desc',
                'previewType',
                'previewType desc',
                'priority',
                'priority desc',
                'referenceCount',
                'referenceCount desc',
                'startDateTime',
                'startDateTime desc',
                'title',
                'title desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'activeChecklistItemCount',
                'appliedCategories',
                'assigneePriority',
                'assignments',
                'bucketId',
                'checklistItemCount',
                'completedBy',
                'completedDateTime',
                'conversationThreadId',
                'createdBy',
                'createdDateTime',
                'dueDateTime',
                'hasDescription',
                'orderHint',
                'percentComplete',
                'planId',
                'previewType',
                'priority',
                'referenceCount',
                'startDateTime',
                'title',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          'plannerBucket-id': Schema.String,
          body: MicrosoftGraphPlannerTaskSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          'plannerBucket-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          'plannerBucket-id': Schema.String,
          'plannerTask-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'activeChecklistItemCount',
                'appliedCategories',
                'assigneePriority',
                'assignments',
                'bucketId',
                'checklistItemCount',
                'completedBy',
                'completedDateTime',
                'conversationThreadId',
                'createdBy',
                'createdDateTime',
                'dueDateTime',
                'hasDescription',
                'orderHint',
                'percentComplete',
                'planId',
                'previewType',
                'priority',
                'referenceCount',
                'startDateTime',
                'title',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          'plannerBucket-id': Schema.String,
          'plannerTask-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          'plannerBucket-id': Schema.String,
          'plannerTask-id': Schema.String,
          body: MicrosoftGraphPlannerTaskSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'plannerPlan-id': Schema.String,
            'plannerBucket-id': Schema.String,
            'plannerTask-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'orderHintsByAssignee', 'unassignedOrderHint']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'plannerPlan-id': Schema.String,
            'plannerBucket-id': Schema.String,
            'plannerTask-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'plannerPlan-id': Schema.String,
            'plannerBucket-id': Schema.String,
            'plannerTask-id': Schema.String,
            body: MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'plannerPlan-id': Schema.String,
            'plannerBucket-id': Schema.String,
            'plannerTask-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'orderHint'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'plannerPlan-id': Schema.String,
            'plannerBucket-id': Schema.String,
            'plannerTask-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'plannerPlan-id': Schema.String,
            'plannerBucket-id': Schema.String,
            'plannerTask-id': Schema.String,
            body: MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          'plannerBucket-id': Schema.String,
          'plannerTask-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'checklist', 'description', 'previewType', 'references']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          'plannerBucket-id': Schema.String,
          'plannerTask-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          'plannerBucket-id': Schema.String,
          'plannerTask-id': Schema.String,
          body: MicrosoftGraphPlannerTaskDetailsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'plannerPlan-id': Schema.String,
            'plannerBucket-id': Schema.String,
            'plannerTask-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'orderHint'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'plannerPlan-id': Schema.String,
            'plannerBucket-id': Schema.String,
            'plannerTask-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'plannerPlan-id': Schema.String,
            'plannerBucket-id': Schema.String,
            'plannerTask-id': Schema.String,
            body: MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPlannerPlansPlannerPlanIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'categoryDescriptions', 'sharedWith'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerPlanDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdDetails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'plannerPlan-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          body: MicrosoftGraphPlannerPlanDetailsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerPlanDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'activeChecklistItemCount',
                'activeChecklistItemCount desc',
                'appliedCategories',
                'appliedCategories desc',
                'assigneePriority',
                'assigneePriority desc',
                'assignments',
                'assignments desc',
                'bucketId',
                'bucketId desc',
                'checklistItemCount',
                'checklistItemCount desc',
                'completedBy',
                'completedBy desc',
                'completedDateTime',
                'completedDateTime desc',
                'conversationThreadId',
                'conversationThreadId desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'dueDateTime',
                'dueDateTime desc',
                'hasDescription',
                'hasDescription desc',
                'orderHint',
                'orderHint desc',
                'percentComplete',
                'percentComplete desc',
                'planId',
                'planId desc',
                'previewType',
                'previewType desc',
                'priority',
                'priority desc',
                'referenceCount',
                'referenceCount desc',
                'startDateTime',
                'startDateTime desc',
                'title',
                'title desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'activeChecklistItemCount',
                'appliedCategories',
                'assigneePriority',
                'assignments',
                'bucketId',
                'checklistItemCount',
                'completedBy',
                'completedDateTime',
                'conversationThreadId',
                'createdBy',
                'createdDateTime',
                'dueDateTime',
                'hasDescription',
                'orderHint',
                'percentComplete',
                'planId',
                'previewType',
                'priority',
                'referenceCount',
                'startDateTime',
                'title',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerPlansPlannerPlanIdTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'plannerPlan-id': Schema.String, body: MicrosoftGraphPlannerTaskSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksPlannerTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          'plannerTask-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'activeChecklistItemCount',
                'appliedCategories',
                'assigneePriority',
                'assignments',
                'bucketId',
                'checklistItemCount',
                'completedBy',
                'completedDateTime',
                'conversationThreadId',
                'createdBy',
                'createdDateTime',
                'dueDateTime',
                'hasDescription',
                'orderHint',
                'percentComplete',
                'planId',
                'previewType',
                'priority',
                'referenceCount',
                'startDateTime',
                'title',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdTasksPlannerTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'plannerPlan-id': Schema.String, 'plannerTask-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdTasksPlannerTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          'plannerTask-id': Schema.String,
          body: MicrosoftGraphPlannerTaskSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          'plannerTask-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'orderHintsByAssignee', 'unassignedOrderHint']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'plannerPlan-id': Schema.String, 'plannerTask-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          'plannerTask-id': Schema.String,
          body: MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          'plannerTask-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'orderHint'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'plannerPlan-id': Schema.String, 'plannerTask-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          'plannerTask-id': Schema.String,
          body: MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          'plannerTask-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'checklist', 'description', 'previewType', 'references']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'plannerPlan-id': Schema.String, 'plannerTask-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          'plannerTask-id': Schema.String,
          body: MicrosoftGraphPlannerTaskDetailsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          'plannerTask-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'orderHint'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'plannerPlan-id': Schema.String, 'plannerTask-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerPlan-id': Schema.String,
          'plannerTask-id': Schema.String,
          body: MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'activeChecklistItemCount',
                'activeChecklistItemCount desc',
                'appliedCategories',
                'appliedCategories desc',
                'assigneePriority',
                'assigneePriority desc',
                'assignments',
                'assignments desc',
                'bucketId',
                'bucketId desc',
                'checklistItemCount',
                'checklistItemCount desc',
                'completedBy',
                'completedBy desc',
                'completedDateTime',
                'completedDateTime desc',
                'conversationThreadId',
                'conversationThreadId desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'dueDateTime',
                'dueDateTime desc',
                'hasDescription',
                'hasDescription desc',
                'orderHint',
                'orderHint desc',
                'percentComplete',
                'percentComplete desc',
                'planId',
                'planId desc',
                'previewType',
                'previewType desc',
                'priority',
                'priority desc',
                'referenceCount',
                'referenceCount desc',
                'startDateTime',
                'startDateTime desc',
                'title',
                'title desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'activeChecklistItemCount',
                'appliedCategories',
                'assigneePriority',
                'assignments',
                'bucketId',
                'checklistItemCount',
                'completedBy',
                'completedDateTime',
                'conversationThreadId',
                'createdBy',
                'createdDateTime',
                'dueDateTime',
                'hasDescription',
                'orderHint',
                'percentComplete',
                'planId',
                'previewType',
                'priority',
                'referenceCount',
                'startDateTime',
                'title',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerTasks: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksPlannerTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerTask-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'activeChecklistItemCount',
                'appliedCategories',
                'assigneePriority',
                'assignments',
                'bucketId',
                'checklistItemCount',
                'completedBy',
                'completedDateTime',
                'conversationThreadId',
                'createdBy',
                'createdDateTime',
                'dueDateTime',
                'hasDescription',
                'orderHint',
                'percentComplete',
                'planId',
                'previewType',
                'priority',
                'referenceCount',
                'startDateTime',
                'title',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerTasksPlannerTaskId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'plannerTask-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerTasksPlannerTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'plannerTask-id': Schema.String, body: MicrosoftGraphPlannerTaskSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerTask-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'orderHintsByAssignee', 'unassignedOrderHint']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'plannerTask-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerTask-id': Schema.String,
          body: MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerTask-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'orderHint'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'plannerTask-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerTask-id': Schema.String,
          body: MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksPlannerTaskIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerTask-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'checklist', 'description', 'previewType', 'references']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerTasksPlannerTaskIdDetails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'plannerTask-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerTasksPlannerTaskIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerTask-id': Schema.String,
          body: MicrosoftGraphPlannerTaskDetailsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerTaskDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerTask-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'orderHint'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'plannerTask-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'plannerTask-id': Schema.String,
          body: MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
