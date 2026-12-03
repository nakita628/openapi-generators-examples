import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      user_task_list_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: UserTaskListCompactSchema })))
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
    v.object({
      user_task_list_gid: v.string(),
      completed_since: v.optional(v.string()),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ data: v.array(TaskCompactSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
