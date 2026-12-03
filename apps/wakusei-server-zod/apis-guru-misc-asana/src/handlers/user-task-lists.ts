import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      user_task_list_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: UserTaskListCompactSchema.exactOptional() }))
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
    z.object({
      user_task_list_gid: z.string(),
      completed_since: z.string().exactOptional(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(TaskCompactSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
