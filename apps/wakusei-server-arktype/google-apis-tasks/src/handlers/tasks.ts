import { os } from '@orpc/server'
import { type } from 'arktype'
import { TaskListSchema, TaskListsSchema, TaskSchema, TasksSchema } from '../components'

export const postTasksV1ListsTasklistClear = os
  .route({
    method: 'POST',
    path: '/tasks/v1/lists/{tasklist}/clear',
    tags: ['tasks'],
    description:
      "Clears all completed tasks from the specified task list. The affected tasks will be marked as 'hidden' and no longer be returned by default when retrieving all tasks for a task list.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      tasklist: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksV1ListsTasklistTasks = os
  .route({
    method: 'GET',
    path: '/tasks/v1/lists/{tasklist}/tasks',
    tags: ['tasks'],
    description: 'Returns all tasks in the specified task list.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      tasklist: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'completedMax?': type('string'),
      'completedMin?': type('string'),
      'dueMax?': type('string'),
      'dueMin?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'showCompleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'showHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'updatedMin?': type('string'),
    }),
  )
  .output(TasksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksV1ListsTasklistTasks = os
  .route({
    method: 'POST',
    path: '/tasks/v1/lists/{tasklist}/tasks',
    tags: ['tasks'],
    description: 'Creates a new task on the specified task list.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      tasklist: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'parent?': type('string'),
      'previous?': type('string'),
      'completed?': type('string').describe(
        'Completion date of the task (as a RFC 3339 timestamp). This field is omitted if the task has not been completed.',
      ),
      'deleted?': type('boolean').describe(
        'Flag indicating whether the task has been deleted. The default is False.',
      ),
      'due?': type('string').describe(
        "Due date of the task (as a RFC 3339 timestamp). Optional. The due date only records date information; the time portion of the timestamp is discarded when setting the due date. It isn't possible to read or write the time that a task is due via the API.",
      ),
      'etag?': type('string').describe('ETag of the resource.'),
      'hidden?': type('boolean').describe(
        'Flag indicating whether the task is hidden. This is the case if the task had been marked completed when the task list was last cleared. The default is False. This field is read-only.',
      ),
      'id?': type('string').describe('Task identifier.'),
      'kind?': type('string').describe('Type of the resource. This is always "tasks#task".'),
      'links?': type(
        type({
          'description?': type('string').describe(
            'The description. In HTML speak: Everything between <a> and </a>.',
          ),
          'link?': type('string').describe('The URL.'),
          'type?': type('string').describe('Type of the link, e.g. "email".'),
        }),
      )
        .array()
        .describe('Collection of links. This collection is read-only.'),
      'notes?': type('string').describe('Notes describing the task. Optional.'),
      'position?': type('string').describe(
        'String indicating the position of the task among its sibling tasks under the same parent task or at the top level. If this string is greater than another task\'s corresponding position string according to lexicographical ordering, the task is positioned after the other task under the same parent task (or at the top level). This field is read-only. Use the "move" method to move the task to another position.',
      ),
      'selfLink?': type('string').describe(
        'URL pointing to this task. Used to retrieve, update, or delete this task.',
      ),
      'status?': type('string').describe(
        'Status of the task. This is either "needsAction" or "completed".',
      ),
      'title?': type('string').describe('Title of the task.'),
      'updated?': type('string').describe(
        'Last modification time of the task (as a RFC 3339 timestamp).',
      ),
    }),
  )
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksV1ListsTasklistTasksTask = os
  .route({
    method: 'GET',
    path: '/tasks/v1/lists/{tasklist}/tasks/{task}',
    tags: ['tasks'],
    description: 'Returns the specified task.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      tasklist: type('string'),
      task: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTasksV1ListsTasklistTasksTask = os
  .route({
    method: 'PUT',
    path: '/tasks/v1/lists/{tasklist}/tasks/{task}',
    tags: ['tasks'],
    description: 'Updates the specified task.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      tasklist: type('string'),
      task: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'completed?': type('string').describe(
        'Completion date of the task (as a RFC 3339 timestamp). This field is omitted if the task has not been completed.',
      ),
      'deleted?': type('boolean').describe(
        'Flag indicating whether the task has been deleted. The default is False.',
      ),
      'due?': type('string').describe(
        "Due date of the task (as a RFC 3339 timestamp). Optional. The due date only records date information; the time portion of the timestamp is discarded when setting the due date. It isn't possible to read or write the time that a task is due via the API.",
      ),
      'etag?': type('string').describe('ETag of the resource.'),
      'hidden?': type('boolean').describe(
        'Flag indicating whether the task is hidden. This is the case if the task had been marked completed when the task list was last cleared. The default is False. This field is read-only.',
      ),
      'id?': type('string').describe('Task identifier.'),
      'kind?': type('string').describe('Type of the resource. This is always "tasks#task".'),
      'links?': type(
        type({
          'description?': type('string').describe(
            'The description. In HTML speak: Everything between <a> and </a>.',
          ),
          'link?': type('string').describe('The URL.'),
          'type?': type('string').describe('Type of the link, e.g. "email".'),
        }),
      )
        .array()
        .describe('Collection of links. This collection is read-only.'),
      'notes?': type('string').describe('Notes describing the task. Optional.'),
      'parent?': type('string').describe(
        'Parent task identifier. This field is omitted if it is a top-level task. This field is read-only. Use the "move" method to move the task under a different parent or to the top level.',
      ),
      'position?': type('string').describe(
        'String indicating the position of the task among its sibling tasks under the same parent task or at the top level. If this string is greater than another task\'s corresponding position string according to lexicographical ordering, the task is positioned after the other task under the same parent task (or at the top level). This field is read-only. Use the "move" method to move the task to another position.',
      ),
      'selfLink?': type('string').describe(
        'URL pointing to this task. Used to retrieve, update, or delete this task.',
      ),
      'status?': type('string').describe(
        'Status of the task. This is either "needsAction" or "completed".',
      ),
      'title?': type('string').describe('Title of the task.'),
      'updated?': type('string').describe(
        'Last modification time of the task (as a RFC 3339 timestamp).',
      ),
    }),
  )
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTasksV1ListsTasklistTasksTask = os
  .route({
    method: 'DELETE',
    path: '/tasks/v1/lists/{tasklist}/tasks/{task}',
    tags: ['tasks'],
    description: 'Deletes the specified task from the task list.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      tasklist: type('string'),
      task: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTasksV1ListsTasklistTasksTask = os
  .route({
    method: 'PATCH',
    path: '/tasks/v1/lists/{tasklist}/tasks/{task}',
    tags: ['tasks'],
    description: 'Updates the specified task. This method supports patch semantics.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      tasklist: type('string'),
      task: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'completed?': type('string').describe(
        'Completion date of the task (as a RFC 3339 timestamp). This field is omitted if the task has not been completed.',
      ),
      'deleted?': type('boolean').describe(
        'Flag indicating whether the task has been deleted. The default is False.',
      ),
      'due?': type('string').describe(
        "Due date of the task (as a RFC 3339 timestamp). Optional. The due date only records date information; the time portion of the timestamp is discarded when setting the due date. It isn't possible to read or write the time that a task is due via the API.",
      ),
      'etag?': type('string').describe('ETag of the resource.'),
      'hidden?': type('boolean').describe(
        'Flag indicating whether the task is hidden. This is the case if the task had been marked completed when the task list was last cleared. The default is False. This field is read-only.',
      ),
      'id?': type('string').describe('Task identifier.'),
      'kind?': type('string').describe('Type of the resource. This is always "tasks#task".'),
      'links?': type(
        type({
          'description?': type('string').describe(
            'The description. In HTML speak: Everything between <a> and </a>.',
          ),
          'link?': type('string').describe('The URL.'),
          'type?': type('string').describe('Type of the link, e.g. "email".'),
        }),
      )
        .array()
        .describe('Collection of links. This collection is read-only.'),
      'notes?': type('string').describe('Notes describing the task. Optional.'),
      'parent?': type('string').describe(
        'Parent task identifier. This field is omitted if it is a top-level task. This field is read-only. Use the "move" method to move the task under a different parent or to the top level.',
      ),
      'position?': type('string').describe(
        'String indicating the position of the task among its sibling tasks under the same parent task or at the top level. If this string is greater than another task\'s corresponding position string according to lexicographical ordering, the task is positioned after the other task under the same parent task (or at the top level). This field is read-only. Use the "move" method to move the task to another position.',
      ),
      'selfLink?': type('string').describe(
        'URL pointing to this task. Used to retrieve, update, or delete this task.',
      ),
      'status?': type('string').describe(
        'Status of the task. This is either "needsAction" or "completed".',
      ),
      'title?': type('string').describe('Title of the task.'),
      'updated?': type('string').describe(
        'Last modification time of the task (as a RFC 3339 timestamp).',
      ),
    }),
  )
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksV1ListsTasklistTasksTaskMove = os
  .route({
    method: 'POST',
    path: '/tasks/v1/lists/{tasklist}/tasks/{task}/move',
    tags: ['tasks'],
    description:
      'Moves the specified task to another position in the task list. This can include putting it as a child task under a new parent and/or move it to a different position among its sibling tasks.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      tasklist: type('string'),
      task: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'parent?': type('string'),
      'previous?': type('string'),
    }),
  )
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksV1UsersMeLists = os
  .route({
    method: 'GET',
    path: '/tasks/v1/users/@me/lists',
    tags: ['tasklists'],
    description: "Returns all the authenticated user's task lists.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(TaskListsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksV1UsersMeLists = os
  .route({
    method: 'POST',
    path: '/tasks/v1/users/@me/lists',
    tags: ['tasklists'],
    description: "Creates a new task list and adds it to the authenticated user's task lists.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'etag?': type('string').describe('ETag of the resource.'),
      'id?': type('string').describe('Task list identifier.'),
      'kind?': type('string').describe('Type of the resource. This is always "tasks#taskList".'),
      'selfLink?': type('string').describe(
        'URL pointing to this task list. Used to retrieve, update, or delete this task list.',
      ),
      'title?': type('string').describe('Title of the task list.'),
      'updated?': type('string').describe(
        'Last modification time of the task list (as a RFC 3339 timestamp).',
      ),
    }),
  )
  .output(TaskListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksV1UsersMeListsTasklist = os
  .route({
    method: 'GET',
    path: '/tasks/v1/users/@me/lists/{tasklist}',
    tags: ['tasklists'],
    description: "Returns the authenticated user's specified task list.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      tasklist: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(TaskListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTasksV1UsersMeListsTasklist = os
  .route({
    method: 'PUT',
    path: '/tasks/v1/users/@me/lists/{tasklist}',
    tags: ['tasklists'],
    description: "Updates the authenticated user's specified task list.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      tasklist: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'etag?': type('string').describe('ETag of the resource.'),
      'id?': type('string').describe('Task list identifier.'),
      'kind?': type('string').describe('Type of the resource. This is always "tasks#taskList".'),
      'selfLink?': type('string').describe(
        'URL pointing to this task list. Used to retrieve, update, or delete this task list.',
      ),
      'title?': type('string').describe('Title of the task list.'),
      'updated?': type('string').describe(
        'Last modification time of the task list (as a RFC 3339 timestamp).',
      ),
    }),
  )
  .output(TaskListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTasksV1UsersMeListsTasklist = os
  .route({
    method: 'DELETE',
    path: '/tasks/v1/users/@me/lists/{tasklist}',
    tags: ['tasklists'],
    description: "Deletes the authenticated user's specified task list.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      tasklist: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTasksV1UsersMeListsTasklist = os
  .route({
    method: 'PATCH',
    path: '/tasks/v1/users/@me/lists/{tasklist}',
    tags: ['tasklists'],
    description:
      "Updates the authenticated user's specified task list. This method supports patch semantics.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      tasklist: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'etag?': type('string').describe('ETag of the resource.'),
      'id?': type('string').describe('Task list identifier.'),
      'kind?': type('string').describe('Type of the resource. This is always "tasks#taskList".'),
      'selfLink?': type('string').describe(
        'URL pointing to this task list. Used to retrieve, update, or delete this task list.',
      ),
      'title?': type('string').describe('Title of the task list.'),
      'updated?': type('string').describe(
        'Last modification time of the task list (as a RFC 3339 timestamp).',
      ),
    }),
  )
  .output(TaskListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
