import { os } from '@orpc/server'
import * as v from 'valibot'
import { TaskInfoSchema } from '../components'

export const getScheduledTasks = os
  .route({
    method: 'GET',
    path: '/ScheduledTasks',
    tags: ['ScheduledTasks'],
    summary: 'Get tasks.',
    successDescription: 'Scheduled tasks retrieved.',
  })
  .input(
    v.object({
      isHidden: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional filter tasks that are hidden, or not.'),
        ),
      ),
      isEnabled: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional filter tasks that are enabled, or not.'),
        ),
      ),
    }),
  )
  .output(v.array(TaskInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScheduledTasksRunningTaskId = os
  .route({
    method: 'POST',
    path: '/ScheduledTasks/Running/{taskId}',
    tags: ['ScheduledTasks'],
    summary: 'Start specified task.',
    successStatus: 204,
    successDescription: 'Task started.',
  })
  .input(v.object({ taskId: v.pipe(v.string(), v.description('Task Id.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScheduledTasksRunningTaskId = os
  .route({
    method: 'DELETE',
    path: '/ScheduledTasks/Running/{taskId}',
    tags: ['ScheduledTasks'],
    summary: 'Stop specified task.',
    successStatus: 204,
    successDescription: 'Task stopped.',
  })
  .input(v.object({ taskId: v.pipe(v.string(), v.description('Task Id.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScheduledTasksTaskId = os
  .route({
    method: 'GET',
    path: '/ScheduledTasks/{taskId}',
    tags: ['ScheduledTasks'],
    summary: 'Get task by id.',
    successDescription: 'Task retrieved.',
  })
  .input(v.object({ taskId: v.pipe(v.string(), v.description('Task Id.')) }))
  .output(TaskInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScheduledTasksTaskIdTriggers = os
  .route({
    method: 'POST',
    path: '/ScheduledTasks/{taskId}/Triggers',
    tags: ['ScheduledTasks'],
    summary: 'Update specified task triggers.',
    successStatus: 204,
    successDescription: 'Task triggers updated.',
  })
  .input(v.object({ taskId: v.pipe(v.string(), v.description('Task Id.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
