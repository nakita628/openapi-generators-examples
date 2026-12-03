import { os } from '@orpc/server'
import * as v from 'valibot'
import { TaskInfoSchema } from '../components'

export const getScheduledTasks = os
  .route({
    method: 'GET',
    path: '/ScheduledTasks',
    tags: ['ScheduledTask'],
    summary: 'Get tasks.',
    successDescription: 'Scheduled tasks retrieved.',
  })
  .input(
    v.object({
      isHidden: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isEnabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(TaskInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScheduledTasksTaskId = os
  .route({
    method: 'GET',
    path: '/ScheduledTasks/{taskId}',
    tags: ['ScheduledTask'],
    summary: 'Get task by id.',
    successDescription: 'Task retrieved.',
  })
  .input(v.object({ taskId: v.string() }))
  .output(TaskInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScheduledTasksTaskIdTriggers = os
  .route({
    method: 'POST',
    path: '/ScheduledTasks/{taskId}/Triggers',
    tags: ['ScheduledTask'],
    summary: 'Update specified task triggers.',
    successStatus: 204,
    successDescription: 'Task triggers updated.',
  })
  .input(v.object({ taskId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScheduledTasksRunningTaskId = os
  .route({
    method: 'POST',
    path: '/ScheduledTasks/Running/{taskId}',
    tags: ['ScheduledTask'],
    summary: 'Start specified task.',
    successStatus: 204,
    successDescription: 'Task started.',
  })
  .input(v.object({ taskId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScheduledTasksRunningTaskId = os
  .route({
    method: 'DELETE',
    path: '/ScheduledTasks/Running/{taskId}',
    tags: ['ScheduledTask'],
    summary: 'Stop specified task.',
    successStatus: 204,
    successDescription: 'Task stopped.',
  })
  .input(v.object({ taskId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
