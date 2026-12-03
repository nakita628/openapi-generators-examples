import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphPlannerBucketSchema,
  MicrosoftGraphPlannerPlanSchema,
  MicrosoftGraphPlannerSchema,
  MicrosoftGraphPlannerTaskSchema,
} from '../components'

export const getPlanner = os
  .route({ method: 'GET', path: '/planner', tags: ['planner.planner'], summary: 'Get planner' })
  .input(
    type({
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'buckets' | 'plans' | 'tasks'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'buckets' | 'plans' | 'tasks'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'id desc' | 'name' | 'name desc' | 'orderHint' | 'orderHint desc' | 'planId' | 'planId desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'name' | 'orderHint' | 'planId' | 'tasks'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'tasks'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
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
    type({
      'plannerBucket-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'name' | 'orderHint' | 'planId' | 'tasks'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'tasks'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerBucket-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerBucketsPlannerBucketId = os
  .route({
    method: 'PATCH',
    path: '/planner/buckets/{plannerBucket-id}',
    tags: ['planner.plannerBucket'],
    summary: 'Update the navigation property buckets in planner',
  })
  .input(type({ 'plannerBucket-id': type('string') }))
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
    type({
      'plannerBucket-id': type('string'),
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'*' | 'assignedToTaskBoardFormat' | 'bucketTaskBoardFormat' | 'details' | 'progressTaskBoardFormat'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerBucket-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerBucketsPlannerBucketIdTasksCount = os
  .route({
    method: 'GET',
    path: '/planner/buckets/{plannerBucket-id}/tasks/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({
      'plannerBucket-id': type('string'),
      '$search?': type('string'),
      '$filter?': type('string'),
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
    type({
      'plannerBucket-id': type('string'),
      'plannerTask-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'*' | 'assignedToTaskBoardFormat' | 'bucketTaskBoardFormat' | 'details' | 'progressTaskBoardFormat'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerBucket-id': type('string'), 'plannerTask-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerBucketsPlannerBucketIdTasksPlannerTaskId = os
  .route({
    method: 'PATCH',
    path: '/planner/buckets/{plannerBucket-id}/tasks/{plannerTask-id}',
    tags: ['planner.plannerBucket'],
    summary: 'Update the navigation property tasks in planner',
  })
  .input(type({ 'plannerBucket-id': type('string'), 'plannerTask-id': type('string') }))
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
    type({
      'plannerBucket-id': type('string'),
      'plannerTask-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'orderHintsByAssignee' | 'unassignedOrderHint'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerBucket-id': type('string'), 'plannerTask-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdAssignedToTaskBoardFormat = os
  .route({
    method: 'PATCH',
    path: '/planner/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/assignedToTaskBoardFormat',
    tags: ['planner.plannerBucket'],
    summary: 'Update the navigation property assignedToTaskBoardFormat in planner',
  })
  .input(type({ 'plannerBucket-id': type('string'), 'plannerTask-id': type('string') }))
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
    type({
      'plannerBucket-id': type('string'),
      'plannerTask-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'orderHint'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerBucket-id': type('string'), 'plannerTask-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdBucketTaskBoardFormat = os
  .route({
    method: 'PATCH',
    path: '/planner/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/bucketTaskBoardFormat',
    tags: ['planner.plannerBucket'],
    summary: 'Update the navigation property bucketTaskBoardFormat in planner',
  })
  .input(type({ 'plannerBucket-id': type('string'), 'plannerTask-id': type('string') }))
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
    type({
      'plannerBucket-id': type('string'),
      'plannerTask-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'checklist' | 'description' | 'previewType' | 'references'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerBucket-id': type('string'), 'plannerTask-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdDetails = os
  .route({
    method: 'PATCH',
    path: '/planner/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/details',
    tags: ['planner.plannerBucket'],
    summary: 'Update the navigation property details in planner',
  })
  .input(type({ 'plannerBucket-id': type('string'), 'plannerTask-id': type('string') }))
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
    type({
      'plannerBucket-id': type('string'),
      'plannerTask-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'orderHint'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerBucket-id': type('string'), 'plannerTask-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerBucketsPlannerBucketIdTasksPlannerTaskIdProgressTaskBoardFormat = os
  .route({
    method: 'PATCH',
    path: '/planner/buckets/{plannerBucket-id}/tasks/{plannerTask-id}/progressTaskBoardFormat',
    tags: ['planner.plannerBucket'],
    summary: 'Update the navigation property progressTaskBoardFormat in planner',
  })
  .input(type({ 'plannerBucket-id': type('string'), 'plannerTask-id': type('string') }))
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
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'id desc' | 'container' | 'container desc' | 'createdBy' | 'createdBy desc' | 'createdDateTime' | 'createdDateTime desc' | 'owner' | 'owner desc' | 'title' | 'title desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'container' | 'createdBy' | 'createdDateTime' | 'owner' | 'title' | 'buckets' | 'details' | 'tasks'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'buckets' | 'details' | 'tasks'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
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
    type({
      'plannerPlan-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'container' | 'createdBy' | 'createdDateTime' | 'owner' | 'title' | 'buckets' | 'details' | 'tasks'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'buckets' | 'details' | 'tasks'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerPlan-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerPlansPlannerPlanId = os
  .route({
    method: 'PATCH',
    path: '/planner/plans/{plannerPlan-id}',
    tags: ['planner.plannerPlan'],
    summary: 'Update the navigation property plans in planner',
  })
  .input(type({ 'plannerPlan-id': type('string') }))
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
    type({
      'plannerPlan-id': type('string'),
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'id desc' | 'name' | 'name desc' | 'orderHint' | 'orderHint desc' | 'planId' | 'planId desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'name' | 'orderHint' | 'planId' | 'tasks'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'tasks'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerPlan-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansPlannerPlanIdBucketsCount = os
  .route({
    method: 'GET',
    path: '/planner/plans/{plannerPlan-id}/buckets/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({
      'plannerPlan-id': type('string'),
      '$search?': type('string'),
      '$filter?': type('string'),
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
    type({
      'plannerPlan-id': type('string'),
      'plannerBucket-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'name' | 'orderHint' | 'planId' | 'tasks'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'tasks'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerPlan-id': type('string'), 'plannerBucket-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerPlansPlannerPlanIdBucketsPlannerBucketId = os
  .route({
    method: 'PATCH',
    path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}',
    tags: ['planner.plannerPlan'],
    summary: 'Update the navigation property buckets in planner',
  })
  .input(type({ 'plannerPlan-id': type('string'), 'plannerBucket-id': type('string') }))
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
    type({
      'plannerPlan-id': type('string'),
      'plannerBucket-id': type('string'),
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'*' | 'assignedToTaskBoardFormat' | 'bucketTaskBoardFormat' | 'details' | 'progressTaskBoardFormat'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerPlan-id': type('string'), 'plannerBucket-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansPlannerPlanIdBucketsPlannerBucketIdTasksCount = os
  .route({
    method: 'GET',
    path: '/planner/plans/{plannerPlan-id}/buckets/{plannerBucket-id}/tasks/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({
      'plannerPlan-id': type('string'),
      'plannerBucket-id': type('string'),
      '$search?': type('string'),
      '$filter?': type('string'),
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
    type({
      'plannerPlan-id': type('string'),
      'plannerBucket-id': type('string'),
      'plannerTask-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'*' | 'assignedToTaskBoardFormat' | 'bucketTaskBoardFormat' | 'details' | 'progressTaskBoardFormat'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
    type({
      'plannerPlan-id': type('string'),
      'plannerBucket-id': type('string'),
      'plannerTask-id': type('string'),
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
    type({
      'plannerPlan-id': type('string'),
      'plannerBucket-id': type('string'),
      'plannerTask-id': type('string'),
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
      type({
        'plannerPlan-id': type('string'),
        'plannerBucket-id': type('string'),
        'plannerTask-id': type('string'),
        '$select?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'id' | 'orderHintsByAssignee' | 'unassignedOrderHint'")
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
        '$expand?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
      type({
        'plannerPlan-id': type('string'),
        'plannerBucket-id': type('string'),
        'plannerTask-id': type('string'),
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
      type({
        'plannerPlan-id': type('string'),
        'plannerBucket-id': type('string'),
        'plannerTask-id': type('string'),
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
      type({
        'plannerPlan-id': type('string'),
        'plannerBucket-id': type('string'),
        'plannerTask-id': type('string'),
        '$select?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'id' | 'orderHint'")
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
        '$expand?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
      type({
        'plannerPlan-id': type('string'),
        'plannerBucket-id': type('string'),
        'plannerTask-id': type('string'),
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
      type({
        'plannerPlan-id': type('string'),
        'plannerBucket-id': type('string'),
        'plannerTask-id': type('string'),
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
    type({
      'plannerPlan-id': type('string'),
      'plannerBucket-id': type('string'),
      'plannerTask-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'checklist' | 'description' | 'previewType' | 'references'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
    type({
      'plannerPlan-id': type('string'),
      'plannerBucket-id': type('string'),
      'plannerTask-id': type('string'),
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
    type({
      'plannerPlan-id': type('string'),
      'plannerBucket-id': type('string'),
      'plannerTask-id': type('string'),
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
      type({
        'plannerPlan-id': type('string'),
        'plannerBucket-id': type('string'),
        'plannerTask-id': type('string'),
        '$select?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'id' | 'orderHint'")
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
        '$expand?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
      type({
        'plannerPlan-id': type('string'),
        'plannerBucket-id': type('string'),
        'plannerTask-id': type('string'),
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
      type({
        'plannerPlan-id': type('string'),
        'plannerBucket-id': type('string'),
        'plannerTask-id': type('string'),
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
    type({
      'plannerPlan-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'categoryDescriptions' | 'sharedWith'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerPlan-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerPlansPlannerPlanIdDetails = os
  .route({
    method: 'PATCH',
    path: '/planner/plans/{plannerPlan-id}/details',
    tags: ['planner.plannerPlan'],
    summary: 'Update the navigation property details in planner',
  })
  .input(type({ 'plannerPlan-id': type('string') }))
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
    type({
      'plannerPlan-id': type('string'),
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'*' | 'assignedToTaskBoardFormat' | 'bucketTaskBoardFormat' | 'details' | 'progressTaskBoardFormat'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerPlan-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlannerPlansPlannerPlanIdTasksCount = os
  .route({
    method: 'GET',
    path: '/planner/plans/{plannerPlan-id}/tasks/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({
      'plannerPlan-id': type('string'),
      '$search?': type('string'),
      '$filter?': type('string'),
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
    type({
      'plannerPlan-id': type('string'),
      'plannerTask-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'*' | 'assignedToTaskBoardFormat' | 'bucketTaskBoardFormat' | 'details' | 'progressTaskBoardFormat'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerPlan-id': type('string'), 'plannerTask-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerPlansPlannerPlanIdTasksPlannerTaskId = os
  .route({
    method: 'PATCH',
    path: '/planner/plans/{plannerPlan-id}/tasks/{plannerTask-id}',
    tags: ['planner.plannerPlan'],
    summary: 'Update the navigation property tasks in planner',
  })
  .input(type({ 'plannerPlan-id': type('string'), 'plannerTask-id': type('string') }))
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
    type({
      'plannerPlan-id': type('string'),
      'plannerTask-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'orderHintsByAssignee' | 'unassignedOrderHint'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerPlan-id': type('string'), 'plannerTask-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdAssignedToTaskBoardFormat = os
  .route({
    method: 'PATCH',
    path: '/planner/plans/{plannerPlan-id}/tasks/{plannerTask-id}/assignedToTaskBoardFormat',
    tags: ['planner.plannerPlan'],
    summary: 'Update the navigation property assignedToTaskBoardFormat in planner',
  })
  .input(type({ 'plannerPlan-id': type('string'), 'plannerTask-id': type('string') }))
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
    type({
      'plannerPlan-id': type('string'),
      'plannerTask-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'orderHint'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerPlan-id': type('string'), 'plannerTask-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdBucketTaskBoardFormat = os
  .route({
    method: 'PATCH',
    path: '/planner/plans/{plannerPlan-id}/tasks/{plannerTask-id}/bucketTaskBoardFormat',
    tags: ['planner.plannerPlan'],
    summary: 'Update the navigation property bucketTaskBoardFormat in planner',
  })
  .input(type({ 'plannerPlan-id': type('string'), 'plannerTask-id': type('string') }))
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
    type({
      'plannerPlan-id': type('string'),
      'plannerTask-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'checklist' | 'description' | 'previewType' | 'references'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerPlan-id': type('string'), 'plannerTask-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdDetails = os
  .route({
    method: 'PATCH',
    path: '/planner/plans/{plannerPlan-id}/tasks/{plannerTask-id}/details',
    tags: ['planner.plannerPlan'],
    summary: 'Update the navigation property details in planner',
  })
  .input(type({ 'plannerPlan-id': type('string'), 'plannerTask-id': type('string') }))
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
    type({
      'plannerPlan-id': type('string'),
      'plannerTask-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'orderHint'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerPlan-id': type('string'), 'plannerTask-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerPlansPlannerPlanIdTasksPlannerTaskIdProgressTaskBoardFormat = os
  .route({
    method: 'PATCH',
    path: '/planner/plans/{plannerPlan-id}/tasks/{plannerTask-id}/progressTaskBoardFormat',
    tags: ['planner.plannerPlan'],
    summary: 'Update the navigation property progressTaskBoardFormat in planner',
  })
  .input(type({ 'plannerPlan-id': type('string'), 'plannerTask-id': type('string') }))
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
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'*' | 'assignedToTaskBoardFormat' | 'bucketTaskBoardFormat' | 'details' | 'progressTaskBoardFormat'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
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
    type({
      'plannerTask-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'*' | 'assignedToTaskBoardFormat' | 'bucketTaskBoardFormat' | 'details' | 'progressTaskBoardFormat'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerTask-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerTasksPlannerTaskId = os
  .route({
    method: 'PATCH',
    path: '/planner/tasks/{plannerTask-id}',
    tags: ['planner.plannerTask'],
    summary: 'Update the navigation property tasks in planner',
  })
  .input(type({ 'plannerTask-id': type('string') }))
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
    type({
      'plannerTask-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'orderHintsByAssignee' | 'unassignedOrderHint'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerTask-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerTasksPlannerTaskIdAssignedToTaskBoardFormat = os
  .route({
    method: 'PATCH',
    path: '/planner/tasks/{plannerTask-id}/assignedToTaskBoardFormat',
    tags: ['planner.plannerTask'],
    summary: 'Update the navigation property assignedToTaskBoardFormat in planner',
  })
  .input(type({ 'plannerTask-id': type('string') }))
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
    type({
      'plannerTask-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'orderHint'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerTask-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerTasksPlannerTaskIdBucketTaskBoardFormat = os
  .route({
    method: 'PATCH',
    path: '/planner/tasks/{plannerTask-id}/bucketTaskBoardFormat',
    tags: ['planner.plannerTask'],
    summary: 'Update the navigation property bucketTaskBoardFormat in planner',
  })
  .input(type({ 'plannerTask-id': type('string') }))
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
    type({
      'plannerTask-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'checklist' | 'description' | 'previewType' | 'references'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerTask-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerTasksPlannerTaskIdDetails = os
  .route({
    method: 'PATCH',
    path: '/planner/tasks/{plannerTask-id}/details',
    tags: ['planner.plannerTask'],
    summary: 'Update the navigation property details in planner',
  })
  .input(type({ 'plannerTask-id': type('string') }))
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
    type({
      'plannerTask-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'orderHint'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'plannerTask-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlannerTasksPlannerTaskIdProgressTaskBoardFormat = os
  .route({
    method: 'PATCH',
    path: '/planner/tasks/{plannerTask-id}/progressTaskBoardFormat',
    tags: ['planner.plannerTask'],
    summary: 'Update the navigation property progressTaskBoardFormat in planner',
  })
  .input(type({ 'plannerTask-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
