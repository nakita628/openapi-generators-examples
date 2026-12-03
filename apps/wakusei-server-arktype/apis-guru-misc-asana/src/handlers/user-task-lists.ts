import { os } from '@orpc/server'
import { type } from 'arktype'
import { TaskCompactSchema, UserTaskListCompactSchema } from '../components'

export const getUserTaskListsUserTaskListGid = os
  .route({
    method: 'GET',
    path: '/user_task_lists/{user_task_list_gid}',
    tags: ['User task lists'],
    summary: 'Get a user task list',
    description: 'Returns the full record for a user task list.',
    successDescription: 'Successfully retrieved the user task list.',
  })
  .input(
    type({
      user_task_list_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type({ 'data?': UserTaskListCompactSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserTaskListsUserTaskListGidTasks = os
  .route({
    method: 'GET',
    path: '/user_task_lists/{user_task_list_gid}/tasks',
    tags: ['Tasks'],
    summary: 'Get tasks from a user task list',
    description:
      'Returns the compact list of tasks in a user’s My Tasks list.\n*Note: Access control is enforced for this endpoint as with all Asana API endpoints, meaning a user’s private tasks will be filtered out if the API-authenticated user does not have access to them.*\n*Note: Both complete and incomplete tasks are returned by default unless they are filtered out (for example, setting `completed_since=now` will return only incomplete tasks, which is the default view for “My Tasks” in Asana.)*',
    successDescription: "Successfully retrieved the user task list's tasks.",
  })
  .input(
    type({
      user_task_list_gid: type('string'),
      'completed_since?': type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string'),
    }),
  )
  .output(type({ 'data?': type(TaskCompactSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
