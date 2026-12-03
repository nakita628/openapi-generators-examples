import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(v.picklist(['id', 'buckets', 'plans', 'tasks'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'buckets', 'plans', 'tasks'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphPlannerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlanner: t.procedure
    .input(MicrosoftGraphPlannerSchema)
    .output(MicrosoftGraphPlannerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBuckets: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'name',
                'name desc',
                'orderHint',
                'orderHint desc',
                'planId',
                'planId desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'name', 'orderHint', 'planId', 'tasks'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'tasks'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphPlannerBucketCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerBuckets: t.procedure
    .input(MicrosoftGraphPlannerBucketSchema)
    .output(MicrosoftGraphPlannerBucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketId: t.procedure
    .input(
      v.object({
        'plannerBucket-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'name', 'orderHint', 'planId', 'tasks'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'tasks'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerBucketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketId: t.procedure
    .input(v.object({ 'plannerBucket-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketId: t.procedure
    .input(v.object({ 'plannerBucket-id': v.string(), body: MicrosoftGraphPlannerBucketSchema }))
    .output(MicrosoftGraphPlannerBucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasks: t.procedure
    .input(
      v.object({
        'plannerBucket-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerTaskCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerBucketsPlannerBucketIdTasks: t.procedure
    .input(v.object({ 'plannerBucket-id': v.string(), body: MicrosoftGraphPlannerTaskSchema }))
    .output(MicrosoftGraphPlannerTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksCount: t.procedure
    .input(
      v.object({
        'plannerBucket-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(
      v.object({
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(v.object({ 'plannerBucket-id': v.string(), 'plannerTask-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(
      v.object({
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
        body: MicrosoftGraphPlannerTaskSchema,
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      v.object({
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'orderHintsByAssignee', 'unassignedOrderHint'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(v.object({ 'plannerBucket-id': v.string(), 'plannerTask-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      v.object({
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
        body: MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      v.object({
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'orderHint'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(v.object({ 'plannerBucket-id': v.string(), 'plannerTask-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      v.object({
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
        body: MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      v.object({
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'checklist', 'description', 'previewType', 'references'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(v.object({ 'plannerBucket-id': v.string(), 'plannerTask-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      v.object({
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
        body: MicrosoftGraphPlannerTaskDetailsSchema,
      }),
    )
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      v.object({
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'orderHint'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(v.object({ 'plannerBucket-id': v.string(), 'plannerTask-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      v.object({
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
        body: MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlans: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'buckets', 'details', 'tasks'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphPlannerPlanCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerPlans: t.procedure
    .input(MicrosoftGraphPlannerPlanSchema)
    .output(MicrosoftGraphPlannerPlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanId: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'buckets', 'details', 'tasks'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerPlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanId: t.procedure
    .input(v.object({ 'plannerPlan-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanId: t.procedure
    .input(v.object({ 'plannerPlan-id': v.string(), body: MicrosoftGraphPlannerPlanSchema }))
    .output(MicrosoftGraphPlannerPlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBuckets: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'name',
                'name desc',
                'orderHint',
                'orderHint desc',
                'planId',
                'planId desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'name', 'orderHint', 'planId', 'tasks'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'tasks'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerBucketCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerPlansPlannerPlanIdBuckets: t.procedure
    .input(v.object({ 'plannerPlan-id': v.string(), body: MicrosoftGraphPlannerBucketSchema }))
    .output(MicrosoftGraphPlannerBucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsCount: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketId: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerBucket-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'name', 'orderHint', 'planId', 'tasks'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'tasks'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerBucketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketId: t.procedure
    .input(v.object({ 'plannerPlan-id': v.string(), 'plannerBucket-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketId: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerBucket-id': v.string(),
        body: MicrosoftGraphPlannerBucketSchema,
      }),
    )
    .output(MicrosoftGraphPlannerBucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasks: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerBucket-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerTaskCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasks: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerBucket-id': v.string(),
        body: MicrosoftGraphPlannerTaskSchema,
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksCount: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerBucket-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
        body: MicrosoftGraphPlannerTaskSchema,
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat:
    t.procedure
      .input(
        v.object({
          'plannerPlan-id': v.string(),
          'plannerBucket-id': v.string(),
          'plannerTask-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'orderHintsByAssignee', 'unassignedOrderHint'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat:
    t.procedure
      .input(
        v.object({
          'plannerPlan-id': v.string(),
          'plannerBucket-id': v.string(),
          'plannerTask-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat:
    t.procedure
      .input(
        v.object({
          'plannerPlan-id': v.string(),
          'plannerBucket-id': v.string(),
          'plannerTask-id': v.string(),
          body: MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema,
        }),
      )
      .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat:
    t.procedure
      .input(
        v.object({
          'plannerPlan-id': v.string(),
          'plannerBucket-id': v.string(),
          'plannerTask-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'orderHint'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat:
    t.procedure
      .input(
        v.object({
          'plannerPlan-id': v.string(),
          'plannerBucket-id': v.string(),
          'plannerTask-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat:
    t.procedure
      .input(
        v.object({
          'plannerPlan-id': v.string(),
          'plannerBucket-id': v.string(),
          'plannerTask-id': v.string(),
          body: MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema,
        }),
      )
      .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'checklist', 'description', 'previewType', 'references'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
        body: MicrosoftGraphPlannerTaskDetailsSchema,
      }),
    )
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat:
    t.procedure
      .input(
        v.object({
          'plannerPlan-id': v.string(),
          'plannerBucket-id': v.string(),
          'plannerTask-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'orderHint'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat:
    t.procedure
      .input(
        v.object({
          'plannerPlan-id': v.string(),
          'plannerBucket-id': v.string(),
          'plannerTask-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat:
    t.procedure
      .input(
        v.object({
          'plannerPlan-id': v.string(),
          'plannerBucket-id': v.string(),
          'plannerTask-id': v.string(),
          body: MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema,
        }),
      )
      .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPlannerPlansPlannerPlanIdDetails: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'categoryDescriptions', 'sharedWith'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerPlanDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdDetails: t.procedure
    .input(v.object({ 'plannerPlan-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdDetails: t.procedure
    .input(v.object({ 'plannerPlan-id': v.string(), body: MicrosoftGraphPlannerPlanDetailsSchema }))
    .output(MicrosoftGraphPlannerPlanDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasks: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerTaskCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerPlansPlannerPlanIdTasks: t.procedure
    .input(v.object({ 'plannerPlan-id': v.string(), body: MicrosoftGraphPlannerTaskSchema }))
    .output(MicrosoftGraphPlannerTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksCount: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksPlannerTaskId: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdTasksPlannerTaskId: t.procedure
    .input(v.object({ 'plannerPlan-id': v.string(), 'plannerTask-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdTasksPlannerTaskId: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerTask-id': v.string(),
        body: MicrosoftGraphPlannerTaskSchema,
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'orderHintsByAssignee', 'unassignedOrderHint'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(v.object({ 'plannerPlan-id': v.string(), 'plannerTask-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerTask-id': v.string(),
        body: MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'orderHint'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(v.object({ 'plannerPlan-id': v.string(), 'plannerTask-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerTask-id': v.string(),
        body: MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'checklist', 'description', 'previewType', 'references'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdTasksPlannerTaskIdDetails: t.procedure
    .input(v.object({ 'plannerPlan-id': v.string(), 'plannerTask-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerTask-id': v.string(),
        body: MicrosoftGraphPlannerTaskDetailsSchema,
      }),
    )
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'orderHint'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(v.object({ 'plannerPlan-id': v.string(), 'plannerTask-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerTask-id': v.string(),
        body: MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasks: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphPlannerTaskCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerTasks: t.procedure
    .input(MicrosoftGraphPlannerTaskSchema)
    .output(MicrosoftGraphPlannerTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksPlannerTaskId: t.procedure
    .input(
      v.object({
        'plannerTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'assignedToTaskBoardFormat',
                'bucketTaskBoardFormat',
                'details',
                'progressTaskBoardFormat',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerTasksPlannerTaskId: t.procedure
    .input(v.object({ 'plannerTask-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerTasksPlannerTaskId: t.procedure
    .input(v.object({ 'plannerTask-id': v.string(), body: MicrosoftGraphPlannerTaskSchema }))
    .output(MicrosoftGraphPlannerTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      v.object({
        'plannerTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'orderHintsByAssignee', 'unassignedOrderHint'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(v.object({ 'plannerTask-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      v.object({
        'plannerTask-id': v.string(),
        body: MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      v.object({
        'plannerTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'orderHint'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(v.object({ 'plannerTask-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      v.object({
        'plannerTask-id': v.string(),
        body: MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksPlannerTaskIdDetails: t.procedure
    .input(
      v.object({
        'plannerTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'checklist', 'description', 'previewType', 'references'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerTasksPlannerTaskIdDetails: t.procedure
    .input(v.object({ 'plannerTask-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerTasksPlannerTaskIdDetails: t.procedure
    .input(v.object({ 'plannerTask-id': v.string(), body: MicrosoftGraphPlannerTaskDetailsSchema }))
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      v.object({
        'plannerTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'orderHint'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(v.object({ 'plannerTask-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      v.object({
        'plannerTask-id': v.string(),
        body: MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
