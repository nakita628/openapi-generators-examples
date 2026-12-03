import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'isHidden?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter tasks that are hidden, or not.'),
      ),
      'isEnabled?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter tasks that are enabled, or not.'),
      ),
    }),
  )
  .output(type(TaskInfoSchema).array())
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
  .input(type({ taskId: type('string').describe('Task Id.') }))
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
  .input(type({ taskId: type('string').describe('Task Id.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScheduledTasksTaskId = os
  .route({
    method: 'GET',
    path: '/ScheduledTasks/{taskId}',
    tags: ['ScheduledTasks'],
    summary: 'Get task by id.',
    successDescription: 'Task retrieved.',
  })
  .input(type({ taskId: type('string').describe('Task Id.') }))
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
  .input(type({ taskId: type('string').describe('Task Id.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
