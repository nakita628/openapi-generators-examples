import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphPlannerBucketSchema,
  MicrosoftGraphPlannerPlanSchema,
  MicrosoftGraphPlannerSchema,
  MicrosoftGraphPlannerTaskSchema,
} from '../components'

export const getPlanner = os
  .route({ method: 'GET', path: '/planner', tags: ['planner.planner'], summary: 'Get planner' })
  .input(
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'buckets', 'plans', 'tasks'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'buckets', 'plans', 'tasks'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlanner = os
  .route({
    method: 'PATCH',
    path: '/planner',
    tags: ['planner.planner'],
    summary: 'Update planner',
  })
  .input(MicrosoftGraphPlannerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerBuckets = os
  .route({
    method: 'GET',
    path: '/planner/buckets',
    tags: ['planner.plannerBucket'],
    summary: 'List buckets',
    description: 'Retrieve a list of **plannerbucket** objects.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'name', 'orderHint', 'planId', 'tasks'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'tasks'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlannerBuckets = os
  .route({
    method: 'POST',
    path: '/planner/buckets',
    tags: ['planner.plannerBucket'],
    summary: 'Create plannerBucket',
    description: 'Create a new plannerBucket object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphPlannerBucketSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerBucketsCount = os
  .route({
    method: 'GET',
    path: '/planner/buckets/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerBucketsPlannerBucketId = os
  .route({
    method: 'GET',
    path: '/planner/buckets/{plannerBucket-id}',
    tags: ['planner.plannerBucket'],
    summary: 'Get buckets from planner',
    description: 'Read-only. Nullable. Returns a collection of the specified buckets',
  })
  .input(
    v.object({
      'plannerBucket-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'name', 'orderHint', 'planId', 'tasks'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'tasks'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerBucketsPlannerBucketId = os
  .route({
    method: 'DELETE',
    path: '/planner/buckets/{plannerBucket-id}',
    tags: ['planner.plannerBucket'],
    summary: 'Delete navigation property buckets for planner',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'plannerBucket-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerBucketsPlannerBucketId = os
  .route({
    method: 'PATCH',
    path: '/planner/buckets/{plannerBucket-id}',
    tags: ['planner.plannerBucket'],
    summary: 'Update the navigation property buckets in planner',
  })
  .input(v.object({ 'plannerBucket-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerBucketsPlannerBucketIdTasks = os
  .route({
    method: 'GET',
    path: '/planner/buckets/{plannerBucket-id}/tasks',
    tags: ['planner.plannerBucket'],
    summary: 'List tasks',
    description: 'Retrieve a list of plannerTask objects associated to a plannerBucket object.',
  })
  .input(
    v.object({
      'plannerBucket-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlannerBucketsPlannerBucketIdTasks = os
  .route({
    method: 'POST',
    path: '/planner/buckets/{plannerBucket-id}/tasks',
    tags: ['planner.plannerBucket'],
    summary: 'Create new navigation property to tasks for planner',
    successStatus: 201,
  })
  .input(v.object({ 'plannerBucket-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerBucketsPlannerBucketIdTasksCount = os
  .route({
    method: 'GET',
    path: '/planner/buckets/{plannerBucket-id}/tasks/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'plannerBucket-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerBucketsPlannerBucketIdTasksPlannerTaskId = os
  .route({
    method: 'GET',
    path: '/planner/buckets/{plannerBucket-id}/tasks/{plannerTask-id}',
    tags: ['planner.plannerBucket'],
    summary: 'Get tasks from planner',
    description: 'Read-only. Nullable. The collection of tasks in the bucket.',
  })
  .input(
    v.object({
      'plannerBucket-id': v.string(),
      'plannerTask-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerBucketsPlannerBucketIdTasksPlannerTaskId = os
  .route({
    method: 'DELETE',
    path: '/planner/buckets/{plannerBucket-id}/tasks/{plannerTask-id}',
    tags: ['planner.plannerBucket'],
    summary: 'Delete navigation property tasks for planner',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'plannerBucket-id': v.string(), 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerBucketsPlannerBucketIdTasksPlannerTaskId = os
  .route({
    method: 'PATCH',
    path: '/planner/buckets/{plannerBucket-id}/tasks/{plannerTask-id}',
    tags: ['planner.plannerBucket'],
    summary: 'Update the navigation property tasks in planner',
  })
  .input(v.object({ 'plannerBucket-id': v.string(), 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat = os
  .route({
    method: 'GET',
    path: '/planner/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/assignedToTaskBoardFormat',
    tags: ['planner.plannerBucket'],
    summary: 'Get plannerAssignedToTaskBoardTaskFormat',
    description:
      'Retrieve the properties and relationships of a **plannerAssignedToTaskBoardTaskFormat** object.',
  })
  .input(
    v.object({
      'plannerBucket-id': v.string(),
      'plannerTask-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'orderHintsByAssignee', 'unassignedOrderHint'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat = os
  .route({
    method: 'DELETE',
    path: '/planner/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/assignedToTaskBoardFormat',
    tags: ['planner.plannerBucket'],
    summary: 'Delete navigation property assignedToTaskBoardFormat for planner',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'plannerBucket-id': v.string(), 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat = os
  .route({
    method: 'PATCH',
    path: '/planner/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/assignedToTaskBoardFormat',
    tags: ['planner.plannerBucket'],
    summary: 'Update the navigation property assignedToTaskBoardFormat in planner',
  })
  .input(v.object({ 'plannerBucket-id': v.string(), 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat = os
  .route({
    method: 'GET',
    path: '/planner/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/bucketTaskBoardFormat',
    tags: ['planner.plannerBucket'],
    summary: 'Get plannerBucketTaskBoardTaskFormat',
    description:
      'Retrieve the properties and relationships of **plannerBucketTaskBoardTaskFormat** object.',
  })
  .input(
    v.object({
      'plannerBucket-id': v.string(),
      'plannerTask-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'orderHint'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat = os
  .route({
    method: 'DELETE',
    path: '/planner/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/bucketTaskBoardFormat',
    tags: ['planner.plannerBucket'],
    summary: 'Delete navigation property bucketTaskBoardFormat for planner',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'plannerBucket-id': v.string(), 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat = os
  .route({
    method: 'PATCH',
    path: '/planner/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/bucketTaskBoardFormat',
    tags: ['planner.plannerBucket'],
    summary: 'Update the navigation property bucketTaskBoardFormat in planner',
  })
  .input(v.object({ 'plannerBucket-id': v.string(), 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerBucketsPlannerBucketIdTasksPlannerTaskIdDetails = os
  .route({
    method: 'GET',
    path: '/planner/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/details',
    tags: ['planner.plannerBucket'],
    summary: 'Get plannerTaskDetails',
    description: 'Retrieve the properties and relationships of a **plannerTaskDetails** object.',
  })
  .input(
    v.object({
      'plannerBucket-id': v.string(),
      'plannerTask-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'checklist', 'description', 'previewType', 'references'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerBucketsPlannerBucketIdTasksPlannerTaskIdDetails = os
  .route({
    method: 'DELETE',
    path: '/planner/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/details',
    tags: ['planner.plannerBucket'],
    summary: 'Delete navigation property details for planner',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'plannerBucket-id': v.string(), 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdDetails = os
  .route({
    method: 'PATCH',
    path: '/planner/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/details',
    tags: ['planner.plannerBucket'],
    summary: 'Update the navigation property details in planner',
  })
  .input(v.object({ 'plannerBucket-id': v.string(), 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat = os
  .route({
    method: 'GET',
    path: '/planner/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/progressTaskBoardFormat',
    tags: ['planner.plannerBucket'],
    summary: 'Get plannerProgressTaskBoardTaskFormat',
    description:
      'Retrieve the properties and relationships of **plannerProgressTaskBoardTaskFormat** object.',
  })
  .input(
    v.object({
      'plannerBucket-id': v.string(),
      'plannerTask-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'orderHint'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat = os
  .route({
    method: 'DELETE',
    path: '/planner/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/progressTaskBoardFormat',
    tags: ['planner.plannerBucket'],
    summary: 'Delete navigation property progressTaskBoardFormat for planner',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'plannerBucket-id': v.string(), 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat = os
  .route({
    method: 'PATCH',
    path: '/planner/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/progressTaskBoardFormat',
    tags: ['planner.plannerBucket'],
    summary: 'Update the navigation property progressTaskBoardFormat in planner',
  })
  .input(v.object({ 'plannerBucket-id': v.string(), 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlans = os
  .route({
    method: 'GET',
    path: '/planner/plans',
    tags: ['planner.plannerPlan'],
    summary: 'List plans',
    description: 'Retrieve a list of **plannerplan** objects.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'buckets', 'details', 'tasks'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlannerPlans = os
  .route({
    method: 'POST',
    path: '/planner/plans',
    tags: ['planner.plannerPlan'],
    summary: 'Create plannerPlan',
    description: 'Use this API to create a new **plannerPlan**.',
    successStatus: 201,
  })
  .input(MicrosoftGraphPlannerPlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansCount = os
  .route({
    method: 'GET',
    path: '/planner/plans/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansPlannerPlanId = os
  .route({
    method: 'GET',
    path: '/planner/plans/{plannerPlan-id}',
    tags: ['planner.plannerPlan'],
    summary: 'Get plans from planner',
    description: 'Read-only. Nullable. Returns a collection of the specified plans',
  })
  .input(
    v.object({
      'plannerPlan-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'buckets', 'details', 'tasks'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerPlansPlannerPlanId = os
  .route({
    method: 'DELETE',
    path: '/planner/plans/{plannerPlan-id}',
    tags: ['planner.plannerPlan'],
    summary: 'Delete navigation property plans for planner',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'plannerPlan-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerPlansPlannerPlanId = os
  .route({
    method: 'PATCH',
    path: '/planner/plans/{plannerPlan-id}',
    tags: ['planner.plannerPlan'],
    summary: 'Update the navigation property plans in planner',
  })
  .input(v.object({ 'plannerPlan-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansPlannerPlanIdBuckets = os
  .route({
    method: 'GET',
    path: '/planner/plans/{plannerPlan-id}/buckets',
    tags: ['planner.plannerPlan'],
    summary: 'List buckets',
    description: 'Retrieve a list of plannerBucket objects contained by a plannerPlan object.',
  })
  .input(
    v.object({
      'plannerPlan-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'name', 'orderHint', 'planId', 'tasks'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'tasks'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlannerPlansPlannerPlanIdBuckets = os
  .route({
    method: 'POST',
    path: '/planner/plans/{plannerPlan-id}/buckets',
    tags: ['planner.plannerPlan'],
    summary: 'Create new navigation property to buckets for planner',
    successStatus: 201,
  })
  .input(v.object({ 'plannerPlan-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansPlannerPlanIdBucketsCount = os
  .route({
    method: 'GET',
    path: '/planner/plans/{plannerPlan-id}/buckets/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'plannerPlan-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansPlannerPlanIdBucketsPlannerBucketId = os
  .route({
    method: 'GET',
    path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}',
    tags: ['planner.plannerPlan'],
    summary: 'Get buckets from planner',
    description: 'Read-only. Nullable. Collection of buckets in the plan.',
  })
  .input(
    v.object({
      'plannerPlan-id': v.string(),
      'plannerBucket-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'name', 'orderHint', 'planId', 'tasks'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'tasks'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerPlansPlannerPlanIdBucketsPlannerBucketId = os
  .route({
    method: 'DELETE',
    path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}',
    tags: ['planner.plannerPlan'],
    summary: 'Delete navigation property buckets for planner',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'plannerPlan-id': v.string(), 'plannerBucket-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerPlansPlannerPlanIdBucketsPlannerBucketId = os
  .route({
    method: 'PATCH',
    path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}',
    tags: ['planner.plannerPlan'],
    summary: 'Update the navigation property buckets in planner',
  })
  .input(v.object({ 'plannerPlan-id': v.string(), 'plannerBucket-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasks = os
  .route({
    method: 'GET',
    path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}/tasks',
    tags: ['planner.plannerPlan'],
    summary: 'List tasks',
    description: 'Retrieve a list of plannerTask objects associated to a plannerBucket object.',
  })
  .input(
    v.object({
      'plannerPlan-id': v.string(),
      'plannerBucket-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasks = os
  .route({
    method: 'POST',
    path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}/tasks',
    tags: ['planner.plannerPlan'],
    summary: 'Create new navigation property to tasks for planner',
    successStatus: 201,
  })
  .input(v.object({ 'plannerPlan-id': v.string(), 'plannerBucket-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksCount = os
  .route({
    method: 'GET',
    path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}/tasks/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'plannerPlan-id': v.string(),
      'plannerBucket-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskId = os
  .route({
    method: 'GET',
    path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}/tasks/{plannerTask-id}',
    tags: ['planner.plannerPlan'],
    summary: 'Get tasks from planner',
    description: 'Read-only. Nullable. The collection of tasks in the bucket.',
  })
  .input(
    v.object({
      'plannerPlan-id': v.string(),
      'plannerBucket-id': v.string(),
      'plannerTask-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskId = os
  .route({
    method: 'DELETE',
    path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}/tasks/{plannerTask-id}',
    tags: ['planner.plannerPlan'],
    summary: 'Delete navigation property tasks for planner',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'plannerPlan-id': v.string(),
      'plannerBucket-id': v.string(),
      'plannerTask-id': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskId = os
  .route({
    method: 'PATCH',
    path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}/tasks/{plannerTask-id}',
    tags: ['planner.plannerPlan'],
    summary: 'Update the navigation property tasks in planner',
  })
  .input(
    v.object({
      'plannerPlan-id': v.string(),
      'plannerBucket-id': v.string(),
      'plannerTask-id': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat =
  os
    .route({
      method: 'GET',
      path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/assignedToTaskBoardFormat',
      tags: ['planner.plannerPlan'],
      summary: 'Get plannerAssignedToTaskBoardTaskFormat',
      description:
        'Retrieve the properties and relationships of a **plannerAssignedToTaskBoardTaskFormat** object.',
    })
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'orderHintsByAssignee', 'unassignedOrderHint'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat =
  os
    .route({
      method: 'DELETE',
      path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/assignedToTaskBoardFormat',
      tags: ['planner.plannerPlan'],
      summary: 'Delete navigation property assignedToTaskBoardFormat for planner',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat =
  os
    .route({
      method: 'PATCH',
      path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/assignedToTaskBoardFormat',
      tags: ['planner.plannerPlan'],
      summary: 'Update the navigation property assignedToTaskBoardFormat in planner',
    })
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat =
  os
    .route({
      method: 'GET',
      path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/bucketTaskBoardFormat',
      tags: ['planner.plannerPlan'],
      summary: 'Get plannerBucketTaskBoardTaskFormat',
      description:
        'Retrieve the properties and relationships of **plannerBucketTaskBoardTaskFormat** object.',
    })
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'orderHint'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat =
  os
    .route({
      method: 'DELETE',
      path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/bucketTaskBoardFormat',
      tags: ['planner.plannerPlan'],
      summary: 'Delete navigation property bucketTaskBoardFormat for planner',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat =
  os
    .route({
      method: 'PATCH',
      path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/bucketTaskBoardFormat',
      tags: ['planner.plannerPlan'],
      summary: 'Update the navigation property bucketTaskBoardFormat in planner',
    })
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdDetails = os
  .route({
    method: 'GET',
    path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/details',
    tags: ['planner.plannerPlan'],
    summary: 'Get plannerTaskDetails',
    description: 'Retrieve the properties and relationships of a **plannerTaskDetails** object.',
  })
  .input(
    v.object({
      'plannerPlan-id': v.string(),
      'plannerBucket-id': v.string(),
      'plannerTask-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'checklist', 'description', 'previewType', 'references'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdDetails = os
  .route({
    method: 'DELETE',
    path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/details',
    tags: ['planner.plannerPlan'],
    summary: 'Delete navigation property details for planner',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'plannerPlan-id': v.string(),
      'plannerBucket-id': v.string(),
      'plannerTask-id': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdDetails = os
  .route({
    method: 'PATCH',
    path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/details',
    tags: ['planner.plannerPlan'],
    summary: 'Update the navigation property details in planner',
  })
  .input(
    v.object({
      'plannerPlan-id': v.string(),
      'plannerBucket-id': v.string(),
      'plannerTask-id': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat =
  os
    .route({
      method: 'GET',
      path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/progressTaskBoardFormat',
      tags: ['planner.plannerPlan'],
      summary: 'Get plannerProgressTaskBoardTaskFormat',
      description:
        'Retrieve the properties and relationships of **plannerProgressTaskBoardTaskFormat** object.',
    })
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'orderHint'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat =
  os
    .route({
      method: 'DELETE',
      path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/progressTaskBoardFormat',
      tags: ['planner.plannerPlan'],
      summary: 'Delete navigation property progressTaskBoardFormat for planner',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat =
  os
    .route({
      method: 'PATCH',
      path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/progressTaskBoardFormat',
      tags: ['planner.plannerPlan'],
      summary: 'Update the navigation property progressTaskBoardFormat in planner',
    })
    .input(
      v.object({
        'plannerPlan-id': v.string(),
        'plannerBucket-id': v.string(),
        'plannerTask-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansPlannerPlanIdDetails = os
  .route({
    method: 'GET',
    path: '/planner/plans/{plannerPlan-id}/details',
    tags: ['planner.plannerPlan'],
    summary: 'Get plannerPlanDetails',
    description: 'Retrieve the properties and relationships of a **plannerPlanDetails** object.',
  })
  .input(
    v.object({
      'plannerPlan-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'categoryDescriptions', 'sharedWith'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerPlansPlannerPlanIdDetails = os
  .route({
    method: 'DELETE',
    path: '/planner/plans/{plannerPlan-id}/details',
    tags: ['planner.plannerPlan'],
    summary: 'Delete navigation property details for planner',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'plannerPlan-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerPlansPlannerPlanIdDetails = os
  .route({
    method: 'PATCH',
    path: '/planner/plans/{plannerPlan-id}/details',
    tags: ['planner.plannerPlan'],
    summary: 'Update the navigation property details in planner',
  })
  .input(v.object({ 'plannerPlan-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansPlannerPlanIdTasks = os
  .route({
    method: 'GET',
    path: '/planner/plans/{plannerPlan-id}/tasks',
    tags: ['planner.plannerPlan'],
    summary: 'List tasks',
    description: 'Retrieve a list of plannerTask objects associated with a plannerPlan object.',
  })
  .input(
    v.object({
      'plannerPlan-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlannerPlansPlannerPlanIdTasks = os
  .route({
    method: 'POST',
    path: '/planner/plans/{plannerPlan-id}/tasks',
    tags: ['planner.plannerPlan'],
    summary: 'Create new navigation property to tasks for planner',
    successStatus: 201,
  })
  .input(v.object({ 'plannerPlan-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansPlannerPlanIdTasksCount = os
  .route({
    method: 'GET',
    path: '/planner/plans/{plannerPlan-id}/tasks/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'plannerPlan-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansPlannerPlanIdTasksPlannerTaskId = os
  .route({
    method: 'GET',
    path: '/planner/plans/{plannerPlan-id}/tasks/{plannerTask-id}',
    tags: ['planner.plannerPlan'],
    summary: 'Get tasks from planner',
    description: 'Read-only. Nullable. Collection of tasks in the plan.',
  })
  .input(
    v.object({
      'plannerPlan-id': v.string(),
      'plannerTask-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerPlansPlannerPlanIdTasksPlannerTaskId = os
  .route({
    method: 'DELETE',
    path: '/planner/plans/{plannerPlan-id}/tasks/{plannerTask-id}',
    tags: ['planner.plannerPlan'],
    summary: 'Delete navigation property tasks for planner',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'plannerPlan-id': v.string(), 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerPlansPlannerPlanIdTasksPlannerTaskId = os
  .route({
    method: 'PATCH',
    path: '/planner/plans/{plannerPlan-id}/tasks/{plannerTask-id}',
    tags: ['planner.plannerPlan'],
    summary: 'Update the navigation property tasks in planner',
  })
  .input(v.object({ 'plannerPlan-id': v.string(), 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansPlannerPlanIdTasksPlannerTaskIdAssignedToTaskBoardFormat = os
  .route({
    method: 'GET',
    path: '/planner/plans/{plannerPlan-id}/tasks/{plannerTask-id}/assignedToTaskBoardFormat',
    tags: ['planner.plannerPlan'],
    summary: 'Get plannerAssignedToTaskBoardTaskFormat',
    description:
      'Retrieve the properties and relationships of a **plannerAssignedToTaskBoardTaskFormat** object.',
  })
  .input(
    v.object({
      'plannerPlan-id': v.string(),
      'plannerTask-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'orderHintsByAssignee', 'unassignedOrderHint'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerPlansPlannerPlanIdTasksPlannerTaskIdAssignedToTaskBoardFormat = os
  .route({
    method: 'DELETE',
    path: '/planner/plans/{plannerPlan-id}/tasks/{plannerTask-id}/assignedToTaskBoardFormat',
    tags: ['planner.plannerPlan'],
    summary: 'Delete navigation property assignedToTaskBoardFormat for planner',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'plannerPlan-id': v.string(), 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdAssignedToTaskBoardFormat = os
  .route({
    method: 'PATCH',
    path: '/planner/plans/{plannerPlan-id}/tasks/{plannerTask-id}/assignedToTaskBoardFormat',
    tags: ['planner.plannerPlan'],
    summary: 'Update the navigation property assignedToTaskBoardFormat in planner',
  })
  .input(v.object({ 'plannerPlan-id': v.string(), 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansPlannerPlanIdTasksPlannerTaskIdBucketTaskBoardFormat = os
  .route({
    method: 'GET',
    path: '/planner/plans/{plannerPlan-id}/tasks/{plannerTask-id}/bucketTaskBoardFormat',
    tags: ['planner.plannerPlan'],
    summary: 'Get plannerBucketTaskBoardTaskFormat',
    description:
      'Retrieve the properties and relationships of **plannerBucketTaskBoardTaskFormat** object.',
  })
  .input(
    v.object({
      'plannerPlan-id': v.string(),
      'plannerTask-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'orderHint'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerPlansPlannerPlanIdTasksPlannerTaskIdBucketTaskBoardFormat = os
  .route({
    method: 'DELETE',
    path: '/planner/plans/{plannerPlan-id}/tasks/{plannerTask-id}/bucketTaskBoardFormat',
    tags: ['planner.plannerPlan'],
    summary: 'Delete navigation property bucketTaskBoardFormat for planner',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'plannerPlan-id': v.string(), 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdBucketTaskBoardFormat = os
  .route({
    method: 'PATCH',
    path: '/planner/plans/{plannerPlan-id}/tasks/{plannerTask-id}/bucketTaskBoardFormat',
    tags: ['planner.plannerPlan'],
    summary: 'Update the navigation property bucketTaskBoardFormat in planner',
  })
  .input(v.object({ 'plannerPlan-id': v.string(), 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansPlannerPlanIdTasksPlannerTaskIdDetails = os
  .route({
    method: 'GET',
    path: '/planner/plans/{plannerPlan-id}/tasks/{plannerTask-id}/details',
    tags: ['planner.plannerPlan'],
    summary: 'Get plannerTaskDetails',
    description: 'Retrieve the properties and relationships of a **plannerTaskDetails** object.',
  })
  .input(
    v.object({
      'plannerPlan-id': v.string(),
      'plannerTask-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'checklist', 'description', 'previewType', 'references'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerPlansPlannerPlanIdTasksPlannerTaskIdDetails = os
  .route({
    method: 'DELETE',
    path: '/planner/plans/{plannerPlan-id}/tasks/{plannerTask-id}/details',
    tags: ['planner.plannerPlan'],
    summary: 'Delete navigation property details for planner',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'plannerPlan-id': v.string(), 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdDetails = os
  .route({
    method: 'PATCH',
    path: '/planner/plans/{plannerPlan-id}/tasks/{plannerTask-id}/details',
    tags: ['planner.plannerPlan'],
    summary: 'Update the navigation property details in planner',
  })
  .input(v.object({ 'plannerPlan-id': v.string(), 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansPlannerPlanIdTasksPlannerTaskIdProgressTaskBoardFormat = os
  .route({
    method: 'GET',
    path: '/planner/plans/{plannerPlan-id}/tasks/{plannerTask-id}/progressTaskBoardFormat',
    tags: ['planner.plannerPlan'],
    summary: 'Get plannerProgressTaskBoardTaskFormat',
    description:
      'Retrieve the properties and relationships of **plannerProgressTaskBoardTaskFormat** object.',
  })
  .input(
    v.object({
      'plannerPlan-id': v.string(),
      'plannerTask-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'orderHint'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerPlansPlannerPlanIdTasksPlannerTaskIdProgressTaskBoardFormat = os
  .route({
    method: 'DELETE',
    path: '/planner/plans/{plannerPlan-id}/tasks/{plannerTask-id}/progressTaskBoardFormat',
    tags: ['planner.plannerPlan'],
    summary: 'Delete navigation property progressTaskBoardFormat for planner',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'plannerPlan-id': v.string(), 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdProgressTaskBoardFormat = os
  .route({
    method: 'PATCH',
    path: '/planner/plans/{plannerPlan-id}/tasks/{plannerTask-id}/progressTaskBoardFormat',
    tags: ['planner.plannerPlan'],
    summary: 'Update the navigation property progressTaskBoardFormat in planner',
  })
  .input(v.object({ 'plannerPlan-id': v.string(), 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerTasks = os
  .route({
    method: 'GET',
    path: '/planner/tasks',
    tags: ['planner.plannerTask'],
    summary: 'List tasks',
    description: 'Retrieve a list of **plannertask** objects.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlannerTasks = os
  .route({
    method: 'POST',
    path: '/planner/tasks',
    tags: ['planner.plannerTask'],
    summary: 'Create plannerTask',
    description: 'Create a new **plannerTask**.',
    successStatus: 201,
  })
  .input(MicrosoftGraphPlannerTaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerTasksCount = os
  .route({
    method: 'GET',
    path: '/planner/tasks/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerTasksPlannerTaskId = os
  .route({
    method: 'GET',
    path: '/planner/tasks/{plannerTask-id}',
    tags: ['planner.plannerTask'],
    summary: 'Get tasks from planner',
    description: 'Read-only. Nullable. Returns a collection of the specified tasks',
  })
  .input(
    v.object({
      'plannerTask-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerTasksPlannerTaskId = os
  .route({
    method: 'DELETE',
    path: '/planner/tasks/{plannerTask-id}',
    tags: ['planner.plannerTask'],
    summary: 'Delete navigation property tasks for planner',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerTasksPlannerTaskId = os
  .route({
    method: 'PATCH',
    path: '/planner/tasks/{plannerTask-id}',
    tags: ['planner.plannerTask'],
    summary: 'Update the navigation property tasks in planner',
  })
  .input(v.object({ 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerTasksPlannerTaskIdAssignedToTaskBoardFormat = os
  .route({
    method: 'GET',
    path: '/planner/tasks/{plannerTask-id}/assignedToTaskBoardFormat',
    tags: ['planner.plannerTask'],
    summary: 'Get plannerAssignedToTaskBoardTaskFormat',
    description:
      'Retrieve the properties and relationships of a **plannerAssignedToTaskBoardTaskFormat** object.',
  })
  .input(
    v.object({
      'plannerTask-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'orderHintsByAssignee', 'unassignedOrderHint'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerTasksPlannerTaskIdAssignedToTaskBoardFormat = os
  .route({
    method: 'DELETE',
    path: '/planner/tasks/{plannerTask-id}/assignedToTaskBoardFormat',
    tags: ['planner.plannerTask'],
    summary: 'Delete navigation property assignedToTaskBoardFormat for planner',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerTasksPlannerTaskIdAssignedToTaskBoardFormat = os
  .route({
    method: 'PATCH',
    path: '/planner/tasks/{plannerTask-id}/assignedToTaskBoardFormat',
    tags: ['planner.plannerTask'],
    summary: 'Update the navigation property assignedToTaskBoardFormat in planner',
  })
  .input(v.object({ 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerTasksPlannerTaskIdBucketTaskBoardFormat = os
  .route({
    method: 'GET',
    path: '/planner/tasks/{plannerTask-id}/bucketTaskBoardFormat',
    tags: ['planner.plannerTask'],
    summary: 'Get plannerBucketTaskBoardTaskFormat',
    description:
      'Retrieve the properties and relationships of **plannerBucketTaskBoardTaskFormat** object.',
  })
  .input(
    v.object({
      'plannerTask-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'orderHint'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerTasksPlannerTaskIdBucketTaskBoardFormat = os
  .route({
    method: 'DELETE',
    path: '/planner/tasks/{plannerTask-id}/bucketTaskBoardFormat',
    tags: ['planner.plannerTask'],
    summary: 'Delete navigation property bucketTaskBoardFormat for planner',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerTasksPlannerTaskIdBucketTaskBoardFormat = os
  .route({
    method: 'PATCH',
    path: '/planner/tasks/{plannerTask-id}/bucketTaskBoardFormat',
    tags: ['planner.plannerTask'],
    summary: 'Update the navigation property bucketTaskBoardFormat in planner',
  })
  .input(v.object({ 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerTasksPlannerTaskIdDetails = os
  .route({
    method: 'GET',
    path: '/planner/tasks/{plannerTask-id}/details',
    tags: ['planner.plannerTask'],
    summary: 'Get plannerTaskDetails',
    description: 'Retrieve the properties and relationships of a **plannerTaskDetails** object.',
  })
  .input(
    v.object({
      'plannerTask-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'checklist', 'description', 'previewType', 'references'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerTasksPlannerTaskIdDetails = os
  .route({
    method: 'DELETE',
    path: '/planner/tasks/{plannerTask-id}/details',
    tags: ['planner.plannerTask'],
    summary: 'Delete navigation property details for planner',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerTasksPlannerTaskIdDetails = os
  .route({
    method: 'PATCH',
    path: '/planner/tasks/{plannerTask-id}/details',
    tags: ['planner.plannerTask'],
    summary: 'Update the navigation property details in planner',
  })
  .input(v.object({ 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerTasksPlannerTaskIdProgressTaskBoardFormat = os
  .route({
    method: 'GET',
    path: '/planner/tasks/{plannerTask-id}/progressTaskBoardFormat',
    tags: ['planner.plannerTask'],
    summary: 'Get plannerProgressTaskBoardTaskFormat',
    description:
      'Retrieve the properties and relationships of **plannerProgressTaskBoardTaskFormat** object.',
  })
  .input(
    v.object({
      'plannerTask-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'orderHint'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlannerTasksPlannerTaskIdProgressTaskBoardFormat = os
  .route({
    method: 'DELETE',
    path: '/planner/tasks/{plannerTask-id}/progressTaskBoardFormat',
    tags: ['planner.plannerTask'],
    summary: 'Delete navigation property progressTaskBoardFormat for planner',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerTasksPlannerTaskIdProgressTaskBoardFormat = os
  .route({
    method: 'PATCH',
    path: '/planner/tasks/{plannerTask-id}/progressTaskBoardFormat',
    tags: ['planner.plannerTask'],
    summary: 'Update the navigation property progressTaskBoardFormat in planner',
  })
  .input(v.object({ 'plannerTask-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
