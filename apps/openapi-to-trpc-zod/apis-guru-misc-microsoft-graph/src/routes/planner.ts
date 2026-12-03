import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        $select: z
          .array(z.enum(['id', 'buckets', 'plans', 'tasks']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'buckets', 'plans', 'tasks']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'name',
              'name desc',
              'orderHint',
              'orderHint desc',
              'planId',
              'planId desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'name', 'orderHint', 'planId', 'tasks']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'tasks']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketId: t.procedure
    .input(
      z.object({
        'plannerBucket-id': z.string(),
        $select: z
          .array(z.enum(['id', 'name', 'orderHint', 'planId', 'tasks']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'tasks']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerBucketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketId: t.procedure
    .input(z.object({ 'plannerBucket-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketId: t.procedure
    .input(z.object({ 'plannerBucket-id': z.string(), body: MicrosoftGraphPlannerBucketSchema }))
    .output(MicrosoftGraphPlannerBucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasks: t.procedure
    .input(
      z.object({
        'plannerBucket-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'assignedToTaskBoardFormat',
              'bucketTaskBoardFormat',
              'details',
              'progressTaskBoardFormat',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerTaskCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerBucketsPlannerBucketIdTasks: t.procedure
    .input(z.object({ 'plannerBucket-id': z.string(), body: MicrosoftGraphPlannerTaskSchema }))
    .output(MicrosoftGraphPlannerTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksCount: t.procedure
    .input(
      z.object({
        'plannerBucket-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(
      z.object({
        'plannerBucket-id': z.string(),
        'plannerTask-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'assignedToTaskBoardFormat',
              'bucketTaskBoardFormat',
              'details',
              'progressTaskBoardFormat',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(z.object({ 'plannerBucket-id': z.string(), 'plannerTask-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(
      z.object({
        'plannerBucket-id': z.string(),
        'plannerTask-id': z.string(),
        body: MicrosoftGraphPlannerTaskSchema,
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      z.object({
        'plannerBucket-id': z.string(),
        'plannerTask-id': z.string(),
        $select: z
          .array(z.enum(['id', 'orderHintsByAssignee', 'unassignedOrderHint']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(z.object({ 'plannerBucket-id': z.string(), 'plannerTask-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      z.object({
        'plannerBucket-id': z.string(),
        'plannerTask-id': z.string(),
        body: MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      z.object({
        'plannerBucket-id': z.string(),
        'plannerTask-id': z.string(),
        $select: z
          .array(z.enum(['id', 'orderHint']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(z.object({ 'plannerBucket-id': z.string(), 'plannerTask-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      z.object({
        'plannerBucket-id': z.string(),
        'plannerTask-id': z.string(),
        body: MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      z.object({
        'plannerBucket-id': z.string(),
        'plannerTask-id': z.string(),
        $select: z
          .array(z.enum(['id', 'checklist', 'description', 'previewType', 'references']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(z.object({ 'plannerBucket-id': z.string(), 'plannerTask-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      z.object({
        'plannerBucket-id': z.string(),
        'plannerTask-id': z.string(),
        body: MicrosoftGraphPlannerTaskDetailsSchema,
      }),
    )
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      z.object({
        'plannerBucket-id': z.string(),
        'plannerTask-id': z.string(),
        $select: z
          .array(z.enum(['id', 'orderHint']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(z.object({ 'plannerBucket-id': z.string(), 'plannerTask-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      z.object({
        'plannerBucket-id': z.string(),
        'plannerTask-id': z.string(),
        body: MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlans: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'buckets', 'details', 'tasks']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanId: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'buckets', 'details', 'tasks']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerPlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanId: t.procedure
    .input(z.object({ 'plannerPlan-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanId: t.procedure
    .input(z.object({ 'plannerPlan-id': z.string(), body: MicrosoftGraphPlannerPlanSchema }))
    .output(MicrosoftGraphPlannerPlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBuckets: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'name',
              'name desc',
              'orderHint',
              'orderHint desc',
              'planId',
              'planId desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'name', 'orderHint', 'planId', 'tasks']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'tasks']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerBucketCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerPlansPlannerPlanIdBuckets: t.procedure
    .input(z.object({ 'plannerPlan-id': z.string(), body: MicrosoftGraphPlannerBucketSchema }))
    .output(MicrosoftGraphPlannerBucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsCount: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketId: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        'plannerBucket-id': z.string(),
        $select: z
          .array(z.enum(['id', 'name', 'orderHint', 'planId', 'tasks']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'tasks']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerBucketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketId: t.procedure
    .input(z.object({ 'plannerPlan-id': z.string(), 'plannerBucket-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketId: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        'plannerBucket-id': z.string(),
        body: MicrosoftGraphPlannerBucketSchema,
      }),
    )
    .output(MicrosoftGraphPlannerBucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasks: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        'plannerBucket-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'assignedToTaskBoardFormat',
              'bucketTaskBoardFormat',
              'details',
              'progressTaskBoardFormat',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerTaskCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasks: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        'plannerBucket-id': z.string(),
        body: MicrosoftGraphPlannerTaskSchema,
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksCount: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        'plannerBucket-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        'plannerBucket-id': z.string(),
        'plannerTask-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'assignedToTaskBoardFormat',
              'bucketTaskBoardFormat',
              'details',
              'progressTaskBoardFormat',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        'plannerBucket-id': z.string(),
        'plannerTask-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskId: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        'plannerBucket-id': z.string(),
        'plannerTask-id': z.string(),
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
        z.object({
          'plannerPlan-id': z.string(),
          'plannerBucket-id': z.string(),
          'plannerTask-id': z.string(),
          $select: z
            .array(z.enum(['id', 'orderHintsByAssignee', 'unassignedOrderHint']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat:
    t.procedure
      .input(
        z.object({
          'plannerPlan-id': z.string(),
          'plannerBucket-id': z.string(),
          'plannerTask-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat:
    t.procedure
      .input(
        z.object({
          'plannerPlan-id': z.string(),
          'plannerBucket-id': z.string(),
          'plannerTask-id': z.string(),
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
        z.object({
          'plannerPlan-id': z.string(),
          'plannerBucket-id': z.string(),
          'plannerTask-id': z.string(),
          $select: z
            .array(z.enum(['id', 'orderHint']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat:
    t.procedure
      .input(
        z.object({
          'plannerPlan-id': z.string(),
          'plannerBucket-id': z.string(),
          'plannerTask-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat:
    t.procedure
      .input(
        z.object({
          'plannerPlan-id': z.string(),
          'plannerBucket-id': z.string(),
          'plannerTask-id': z.string(),
          body: MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema,
        }),
      )
      .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        'plannerBucket-id': z.string(),
        'plannerTask-id': z.string(),
        $select: z
          .array(z.enum(['id', 'checklist', 'description', 'previewType', 'references']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        'plannerBucket-id': z.string(),
        'plannerTask-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        'plannerBucket-id': z.string(),
        'plannerTask-id': z.string(),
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
        z.object({
          'plannerPlan-id': z.string(),
          'plannerBucket-id': z.string(),
          'plannerTask-id': z.string(),
          $select: z
            .array(z.enum(['id', 'orderHint']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat:
    t.procedure
      .input(
        z.object({
          'plannerPlan-id': z.string(),
          'plannerBucket-id': z.string(),
          'plannerTask-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat:
    t.procedure
      .input(
        z.object({
          'plannerPlan-id': z.string(),
          'plannerBucket-id': z.string(),
          'plannerTask-id': z.string(),
          body: MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema,
        }),
      )
      .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPlannerPlansPlannerPlanIdDetails: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        $select: z
          .array(z.enum(['id', 'categoryDescriptions', 'sharedWith']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerPlanDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdDetails: t.procedure
    .input(z.object({ 'plannerPlan-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdDetails: t.procedure
    .input(z.object({ 'plannerPlan-id': z.string(), body: MicrosoftGraphPlannerPlanDetailsSchema }))
    .output(MicrosoftGraphPlannerPlanDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasks: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'assignedToTaskBoardFormat',
              'bucketTaskBoardFormat',
              'details',
              'progressTaskBoardFormat',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerTaskCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlannerPlansPlannerPlanIdTasks: t.procedure
    .input(z.object({ 'plannerPlan-id': z.string(), body: MicrosoftGraphPlannerTaskSchema }))
    .output(MicrosoftGraphPlannerTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksCount: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksPlannerTaskId: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        'plannerTask-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'assignedToTaskBoardFormat',
              'bucketTaskBoardFormat',
              'details',
              'progressTaskBoardFormat',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdTasksPlannerTaskId: t.procedure
    .input(z.object({ 'plannerPlan-id': z.string(), 'plannerTask-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdTasksPlannerTaskId: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        'plannerTask-id': z.string(),
        body: MicrosoftGraphPlannerTaskSchema,
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        'plannerTask-id': z.string(),
        $select: z
          .array(z.enum(['id', 'orderHintsByAssignee', 'unassignedOrderHint']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(z.object({ 'plannerPlan-id': z.string(), 'plannerTask-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        'plannerTask-id': z.string(),
        body: MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        'plannerTask-id': z.string(),
        $select: z
          .array(z.enum(['id', 'orderHint']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(z.object({ 'plannerPlan-id': z.string(), 'plannerTask-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        'plannerTask-id': z.string(),
        body: MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        'plannerTask-id': z.string(),
        $select: z
          .array(z.enum(['id', 'checklist', 'description', 'previewType', 'references']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdTasksPlannerTaskIdDetails: t.procedure
    .input(z.object({ 'plannerPlan-id': z.string(), 'plannerTask-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdDetails: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        'plannerTask-id': z.string(),
        body: MicrosoftGraphPlannerTaskDetailsSchema,
      }),
    )
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerPlansPlannerPlanIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        'plannerTask-id': z.string(),
        $select: z
          .array(z.enum(['id', 'orderHint']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerPlansPlannerPlanIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(z.object({ 'plannerPlan-id': z.string(), 'plannerTask-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      z.object({
        'plannerPlan-id': z.string(),
        'plannerTask-id': z.string(),
        body: MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasks: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'assignedToTaskBoardFormat',
              'bucketTaskBoardFormat',
              'details',
              'progressTaskBoardFormat',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksPlannerTaskId: t.procedure
    .input(
      z.object({
        'plannerTask-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'assignedToTaskBoardFormat',
              'bucketTaskBoardFormat',
              'details',
              'progressTaskBoardFormat',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerTasksPlannerTaskId: t.procedure
    .input(z.object({ 'plannerTask-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerTasksPlannerTaskId: t.procedure
    .input(z.object({ 'plannerTask-id': z.string(), body: MicrosoftGraphPlannerTaskSchema }))
    .output(MicrosoftGraphPlannerTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      z.object({
        'plannerTask-id': z.string(),
        $select: z
          .array(z.enum(['id', 'orderHintsByAssignee', 'unassignedOrderHint']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(z.object({ 'plannerTask-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerTasksPlannerTaskIdAssignedToTaskBoardFormat: t.procedure
    .input(
      z.object({
        'plannerTask-id': z.string(),
        body: MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerAssignedToTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      z.object({
        'plannerTask-id': z.string(),
        $select: z
          .array(z.enum(['id', 'orderHint']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(z.object({ 'plannerTask-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerTasksPlannerTaskIdBucketTaskBoardFormat: t.procedure
    .input(
      z.object({
        'plannerTask-id': z.string(),
        body: MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerBucketTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksPlannerTaskIdDetails: t.procedure
    .input(
      z.object({
        'plannerTask-id': z.string(),
        $select: z
          .array(z.enum(['id', 'checklist', 'description', 'previewType', 'references']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerTasksPlannerTaskIdDetails: t.procedure
    .input(z.object({ 'plannerTask-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerTasksPlannerTaskIdDetails: t.procedure
    .input(z.object({ 'plannerTask-id': z.string(), body: MicrosoftGraphPlannerTaskDetailsSchema }))
    .output(MicrosoftGraphPlannerTaskDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlannerTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      z.object({
        'plannerTask-id': z.string(),
        $select: z
          .array(z.enum(['id', 'orderHint']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlannerTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(z.object({ 'plannerTask-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlannerTasksPlannerTaskIdProgressTaskBoardFormat: t.procedure
    .input(
      z.object({
        'plannerTask-id': z.string(),
        body: MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema,
      }),
    )
    .output(MicrosoftGraphPlannerProgressTaskBoardTaskFormatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
