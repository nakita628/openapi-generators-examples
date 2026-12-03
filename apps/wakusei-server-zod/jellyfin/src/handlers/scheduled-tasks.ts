import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      isHidden: z.stringbool().exactOptional(),
      isEnabled: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(TaskInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScheduledTasksTaskId = os
  .route({
    method: 'GET',
    path: '/ScheduledTasks/{taskId}',
    tags: ['ScheduledTask'],
    summary: 'Get task by id.',
    successDescription: 'Task retrieved.',
  })
  .input(z.object({ taskId: z.string() }))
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
  .input(z.object({ taskId: z.string() }))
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
  .input(z.object({ taskId: z.string() }))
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
  .input(z.object({ taskId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
