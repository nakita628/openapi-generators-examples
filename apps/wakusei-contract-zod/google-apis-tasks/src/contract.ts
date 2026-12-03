import { oc } from '@orpc/contract'
import * as z from 'zod'
import { TaskListSchema, TaskListsSchema, TaskSchema, TasksSchema } from './components'

export const contract = {
  postTasksV1ListsTasklistClear: oc
    .route({
      method: 'POST',
      path: '/tasks/v1/lists/{tasklist}/clear',
      tags: ['tasks'],
      description:
        "Clears all completed tasks from the specified task list. The affected tasks will be marked as 'hidden' and no longer be returned by default when retrieving all tasks for a task list.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        tasklist: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  getTasksV1ListsTasklistTasks: oc
    .route({
      method: 'GET',
      path: '/tasks/v1/lists/{tasklist}/tasks',
      tags: ['tasks'],
      description: 'Returns all tasks in the specified task list.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        tasklist: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        completedMax: z.string().exactOptional(),
        completedMin: z.string().exactOptional(),
        dueMax: z.string().exactOptional(),
        dueMin: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        showCompleted: z.stringbool().exactOptional(),
        showDeleted: z.stringbool().exactOptional(),
        showHidden: z.stringbool().exactOptional(),
        updatedMin: z.string().exactOptional(),
      }),
    )
    .output(TasksSchema),
  postTasksV1ListsTasklistTasks: oc
    .route({
      method: 'POST',
      path: '/tasks/v1/lists/{tasklist}/tasks',
      tags: ['tasks'],
      description: 'Creates a new task on the specified task list.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        tasklist: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string().exactOptional(),
        previous: z.string().exactOptional(),
        completed: z
          .string()
          .meta({
            description:
              'Completion date of the task (as a RFC 3339 timestamp). This field is omitted if the task has not been completed.',
          })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({
            description: 'Flag indicating whether the task has been deleted. The default is False.',
          })
          .exactOptional(),
        due: z
          .string()
          .meta({
            description:
              "Due date of the task (as a RFC 3339 timestamp). Optional. The due date only records date information; the time portion of the timestamp is discarded when setting the due date. It isn't possible to read or write the time that a task is due via the API.",
          })
          .exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        hidden: z
          .boolean()
          .meta({
            description:
              'Flag indicating whether the task is hidden. This is the case if the task had been marked completed when the task list was last cleared. The default is False. This field is read-only.',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'Task identifier.' }).exactOptional(),
        kind: z
          .string()
          .meta({ description: 'Type of the resource. This is always "tasks#task".' })
          .exactOptional(),
        links: z
          .array(
            z.object({
              description: z
                .string()
                .meta({
                  description: 'The description. In HTML speak: Everything between <a> and </a>.',
                })
                .exactOptional(),
              link: z.string().meta({ description: 'The URL.' }).exactOptional(),
              type: z
                .string()
                .meta({ description: 'Type of the link, e.g. "email".' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Collection of links. This collection is read-only.' })
          .exactOptional(),
        notes: z
          .string()
          .meta({ description: 'Notes describing the task. Optional.' })
          .exactOptional(),
        position: z
          .string()
          .meta({
            description:
              'String indicating the position of the task among its sibling tasks under the same parent task or at the top level. If this string is greater than another task\'s corresponding position string according to lexicographical ordering, the task is positioned after the other task under the same parent task (or at the top level). This field is read-only. Use the "move" method to move the task to another position.',
          })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({
            description:
              'URL pointing to this task. Used to retrieve, update, or delete this task.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({ description: 'Status of the task. This is either "needsAction" or "completed".' })
          .exactOptional(),
        title: z.string().meta({ description: 'Title of the task.' }).exactOptional(),
        updated: z
          .string()
          .meta({ description: 'Last modification time of the task (as a RFC 3339 timestamp).' })
          .exactOptional(),
      }),
    )
    .output(TaskSchema),
  getTasksV1ListsTasklistTasksTask: oc
    .route({
      method: 'GET',
      path: '/tasks/v1/lists/{tasklist}/tasks/{task}',
      tags: ['tasks'],
      description: 'Returns the specified task.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        tasklist: z.string(),
        task: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(TaskSchema),
  putTasksV1ListsTasklistTasksTask: oc
    .route({
      method: 'PUT',
      path: '/tasks/v1/lists/{tasklist}/tasks/{task}',
      tags: ['tasks'],
      description: 'Updates the specified task.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        tasklist: z.string(),
        task: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        completed: z
          .string()
          .meta({
            description:
              'Completion date of the task (as a RFC 3339 timestamp). This field is omitted if the task has not been completed.',
          })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({
            description: 'Flag indicating whether the task has been deleted. The default is False.',
          })
          .exactOptional(),
        due: z
          .string()
          .meta({
            description:
              "Due date of the task (as a RFC 3339 timestamp). Optional. The due date only records date information; the time portion of the timestamp is discarded when setting the due date. It isn't possible to read or write the time that a task is due via the API.",
          })
          .exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        hidden: z
          .boolean()
          .meta({
            description:
              'Flag indicating whether the task is hidden. This is the case if the task had been marked completed when the task list was last cleared. The default is False. This field is read-only.',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'Task identifier.' }).exactOptional(),
        kind: z
          .string()
          .meta({ description: 'Type of the resource. This is always "tasks#task".' })
          .exactOptional(),
        links: z
          .array(
            z.object({
              description: z
                .string()
                .meta({
                  description: 'The description. In HTML speak: Everything between <a> and </a>.',
                })
                .exactOptional(),
              link: z.string().meta({ description: 'The URL.' }).exactOptional(),
              type: z
                .string()
                .meta({ description: 'Type of the link, e.g. "email".' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Collection of links. This collection is read-only.' })
          .exactOptional(),
        notes: z
          .string()
          .meta({ description: 'Notes describing the task. Optional.' })
          .exactOptional(),
        parent: z
          .string()
          .meta({
            description:
              'Parent task identifier. This field is omitted if it is a top-level task. This field is read-only. Use the "move" method to move the task under a different parent or to the top level.',
          })
          .exactOptional(),
        position: z
          .string()
          .meta({
            description:
              'String indicating the position of the task among its sibling tasks under the same parent task or at the top level. If this string is greater than another task\'s corresponding position string according to lexicographical ordering, the task is positioned after the other task under the same parent task (or at the top level). This field is read-only. Use the "move" method to move the task to another position.',
          })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({
            description:
              'URL pointing to this task. Used to retrieve, update, or delete this task.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({ description: 'Status of the task. This is either "needsAction" or "completed".' })
          .exactOptional(),
        title: z.string().meta({ description: 'Title of the task.' }).exactOptional(),
        updated: z
          .string()
          .meta({ description: 'Last modification time of the task (as a RFC 3339 timestamp).' })
          .exactOptional(),
      }),
    )
    .output(TaskSchema),
  deleteTasksV1ListsTasklistTasksTask: oc
    .route({
      method: 'DELETE',
      path: '/tasks/v1/lists/{tasklist}/tasks/{task}',
      tags: ['tasks'],
      description: 'Deletes the specified task from the task list.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        tasklist: z.string(),
        task: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  patchTasksV1ListsTasklistTasksTask: oc
    .route({
      method: 'PATCH',
      path: '/tasks/v1/lists/{tasklist}/tasks/{task}',
      tags: ['tasks'],
      description: 'Updates the specified task. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        tasklist: z.string(),
        task: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        completed: z
          .string()
          .meta({
            description:
              'Completion date of the task (as a RFC 3339 timestamp). This field is omitted if the task has not been completed.',
          })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({
            description: 'Flag indicating whether the task has been deleted. The default is False.',
          })
          .exactOptional(),
        due: z
          .string()
          .meta({
            description:
              "Due date of the task (as a RFC 3339 timestamp). Optional. The due date only records date information; the time portion of the timestamp is discarded when setting the due date. It isn't possible to read or write the time that a task is due via the API.",
          })
          .exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        hidden: z
          .boolean()
          .meta({
            description:
              'Flag indicating whether the task is hidden. This is the case if the task had been marked completed when the task list was last cleared. The default is False. This field is read-only.',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'Task identifier.' }).exactOptional(),
        kind: z
          .string()
          .meta({ description: 'Type of the resource. This is always "tasks#task".' })
          .exactOptional(),
        links: z
          .array(
            z.object({
              description: z
                .string()
                .meta({
                  description: 'The description. In HTML speak: Everything between <a> and </a>.',
                })
                .exactOptional(),
              link: z.string().meta({ description: 'The URL.' }).exactOptional(),
              type: z
                .string()
                .meta({ description: 'Type of the link, e.g. "email".' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Collection of links. This collection is read-only.' })
          .exactOptional(),
        notes: z
          .string()
          .meta({ description: 'Notes describing the task. Optional.' })
          .exactOptional(),
        parent: z
          .string()
          .meta({
            description:
              'Parent task identifier. This field is omitted if it is a top-level task. This field is read-only. Use the "move" method to move the task under a different parent or to the top level.',
          })
          .exactOptional(),
        position: z
          .string()
          .meta({
            description:
              'String indicating the position of the task among its sibling tasks under the same parent task or at the top level. If this string is greater than another task\'s corresponding position string according to lexicographical ordering, the task is positioned after the other task under the same parent task (or at the top level). This field is read-only. Use the "move" method to move the task to another position.',
          })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({
            description:
              'URL pointing to this task. Used to retrieve, update, or delete this task.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({ description: 'Status of the task. This is either "needsAction" or "completed".' })
          .exactOptional(),
        title: z.string().meta({ description: 'Title of the task.' }).exactOptional(),
        updated: z
          .string()
          .meta({ description: 'Last modification time of the task (as a RFC 3339 timestamp).' })
          .exactOptional(),
      }),
    )
    .output(TaskSchema),
  postTasksV1ListsTasklistTasksTaskMove: oc
    .route({
      method: 'POST',
      path: '/tasks/v1/lists/{tasklist}/tasks/{task}/move',
      tags: ['tasks'],
      description:
        'Moves the specified task to another position in the task list. This can include putting it as a child task under a new parent and/or move it to a different position among its sibling tasks.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        tasklist: z.string(),
        task: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string().exactOptional(),
        previous: z.string().exactOptional(),
      }),
    )
    .output(TaskSchema),
  getTasksV1UsersMeLists: oc
    .route({
      method: 'GET',
      path: '/tasks/v1/users/@me/lists',
      tags: ['tasklists'],
      description: "Returns all the authenticated user's task lists.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(TaskListsSchema),
  postTasksV1UsersMeLists: oc
    .route({
      method: 'POST',
      path: '/tasks/v1/users/@me/lists',
      tags: ['tasklists'],
      description: "Creates a new task list and adds it to the authenticated user's task lists.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        id: z.string().meta({ description: 'Task list identifier.' }).exactOptional(),
        kind: z
          .string()
          .meta({ description: 'Type of the resource. This is always "tasks#taskList".' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({
            description:
              'URL pointing to this task list. Used to retrieve, update, or delete this task list.',
          })
          .exactOptional(),
        title: z.string().meta({ description: 'Title of the task list.' }).exactOptional(),
        updated: z
          .string()
          .meta({
            description: 'Last modification time of the task list (as a RFC 3339 timestamp).',
          })
          .exactOptional(),
      }),
    )
    .output(TaskListSchema),
  getTasksV1UsersMeListsTasklist: oc
    .route({
      method: 'GET',
      path: '/tasks/v1/users/@me/lists/{tasklist}',
      tags: ['tasklists'],
      description: "Returns the authenticated user's specified task list.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        tasklist: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(TaskListSchema),
  putTasksV1UsersMeListsTasklist: oc
    .route({
      method: 'PUT',
      path: '/tasks/v1/users/@me/lists/{tasklist}',
      tags: ['tasklists'],
      description: "Updates the authenticated user's specified task list.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        tasklist: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        id: z.string().meta({ description: 'Task list identifier.' }).exactOptional(),
        kind: z
          .string()
          .meta({ description: 'Type of the resource. This is always "tasks#taskList".' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({
            description:
              'URL pointing to this task list. Used to retrieve, update, or delete this task list.',
          })
          .exactOptional(),
        title: z.string().meta({ description: 'Title of the task list.' }).exactOptional(),
        updated: z
          .string()
          .meta({
            description: 'Last modification time of the task list (as a RFC 3339 timestamp).',
          })
          .exactOptional(),
      }),
    )
    .output(TaskListSchema),
  deleteTasksV1UsersMeListsTasklist: oc
    .route({
      method: 'DELETE',
      path: '/tasks/v1/users/@me/lists/{tasklist}',
      tags: ['tasklists'],
      description: "Deletes the authenticated user's specified task list.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        tasklist: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  patchTasksV1UsersMeListsTasklist: oc
    .route({
      method: 'PATCH',
      path: '/tasks/v1/users/@me/lists/{tasklist}',
      tags: ['tasklists'],
      description:
        "Updates the authenticated user's specified task list. This method supports patch semantics.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        tasklist: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        id: z.string().meta({ description: 'Task list identifier.' }).exactOptional(),
        kind: z
          .string()
          .meta({ description: 'Type of the resource. This is always "tasks#taskList".' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({
            description:
              'URL pointing to this task list. Used to retrieve, update, or delete this task list.',
          })
          .exactOptional(),
        title: z.string().meta({ description: 'Title of the task list.' }).exactOptional(),
        updated: z
          .string()
          .meta({
            description: 'Last modification time of the task list (as a RFC 3339 timestamp).',
          })
          .exactOptional(),
      }),
    )
    .output(TaskListSchema),
}
