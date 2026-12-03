import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        tasklist: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        tasklist: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        completedMax: v.optional(v.string()),
        completedMin: v.optional(v.string()),
        dueMax: v.optional(v.string()),
        dueMin: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        showCompleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        showDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        showHidden: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        updatedMin: v.optional(v.string()),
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
      v.object({
        tasklist: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.optional(v.string()),
        previous: v.optional(v.string()),
        completed: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Completion date of the task (as a RFC 3339 timestamp). This field is omitted if the task has not been completed.',
            ),
          ),
        ),
        deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag indicating whether the task has been deleted. The default is False.',
            ),
          ),
        ),
        due: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Due date of the task (as a RFC 3339 timestamp). Optional. The due date only records date information; the time portion of the timestamp is discarded when setting the due date. It isn't possible to read or write the time that a task is due via the API.",
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        hidden: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag indicating whether the task is hidden. This is the case if the task had been marked completed when the task list was last cleared. The default is False. This field is read-only.',
            ),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Task identifier.'))),
        kind: v.optional(
          v.pipe(v.string(), v.description('Type of the resource. This is always "tasks#task".')),
        ),
        links: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  description: v.pipe(
                    v.string(),
                    v.description(
                      'The description. In HTML speak: Everything between <a> and </a>.',
                    ),
                  ),
                  link: v.pipe(v.string(), v.description('The URL.')),
                  type: v.pipe(v.string(), v.description('Type of the link, e.g. "email".')),
                }),
              ),
            ),
            v.description('Collection of links. This collection is read-only.'),
          ),
        ),
        notes: v.optional(
          v.pipe(v.string(), v.description('Notes describing the task. Optional.')),
        ),
        position: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'String indicating the position of the task among its sibling tasks under the same parent task or at the top level. If this string is greater than another task\'s corresponding position string according to lexicographical ordering, the task is positioned after the other task under the same parent task (or at the top level). This field is read-only. Use the "move" method to move the task to another position.',
            ),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL pointing to this task. Used to retrieve, update, or delete this task.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('Status of the task. This is either "needsAction" or "completed".'),
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('Title of the task.'))),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description('Last modification time of the task (as a RFC 3339 timestamp).'),
          ),
        ),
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
      v.object({
        tasklist: v.string(),
        task: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        tasklist: v.string(),
        task: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        completed: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Completion date of the task (as a RFC 3339 timestamp). This field is omitted if the task has not been completed.',
            ),
          ),
        ),
        deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag indicating whether the task has been deleted. The default is False.',
            ),
          ),
        ),
        due: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Due date of the task (as a RFC 3339 timestamp). Optional. The due date only records date information; the time portion of the timestamp is discarded when setting the due date. It isn't possible to read or write the time that a task is due via the API.",
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        hidden: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag indicating whether the task is hidden. This is the case if the task had been marked completed when the task list was last cleared. The default is False. This field is read-only.',
            ),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Task identifier.'))),
        kind: v.optional(
          v.pipe(v.string(), v.description('Type of the resource. This is always "tasks#task".')),
        ),
        links: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  description: v.pipe(
                    v.string(),
                    v.description(
                      'The description. In HTML speak: Everything between <a> and </a>.',
                    ),
                  ),
                  link: v.pipe(v.string(), v.description('The URL.')),
                  type: v.pipe(v.string(), v.description('Type of the link, e.g. "email".')),
                }),
              ),
            ),
            v.description('Collection of links. This collection is read-only.'),
          ),
        ),
        notes: v.optional(
          v.pipe(v.string(), v.description('Notes describing the task. Optional.')),
        ),
        parent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Parent task identifier. This field is omitted if it is a top-level task. This field is read-only. Use the "move" method to move the task under a different parent or to the top level.',
            ),
          ),
        ),
        position: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'String indicating the position of the task among its sibling tasks under the same parent task or at the top level. If this string is greater than another task\'s corresponding position string according to lexicographical ordering, the task is positioned after the other task under the same parent task (or at the top level). This field is read-only. Use the "move" method to move the task to another position.',
            ),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL pointing to this task. Used to retrieve, update, or delete this task.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('Status of the task. This is either "needsAction" or "completed".'),
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('Title of the task.'))),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description('Last modification time of the task (as a RFC 3339 timestamp).'),
          ),
        ),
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
      v.object({
        tasklist: v.string(),
        task: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        tasklist: v.string(),
        task: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        completed: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Completion date of the task (as a RFC 3339 timestamp). This field is omitted if the task has not been completed.',
            ),
          ),
        ),
        deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag indicating whether the task has been deleted. The default is False.',
            ),
          ),
        ),
        due: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Due date of the task (as a RFC 3339 timestamp). Optional. The due date only records date information; the time portion of the timestamp is discarded when setting the due date. It isn't possible to read or write the time that a task is due via the API.",
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        hidden: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag indicating whether the task is hidden. This is the case if the task had been marked completed when the task list was last cleared. The default is False. This field is read-only.',
            ),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Task identifier.'))),
        kind: v.optional(
          v.pipe(v.string(), v.description('Type of the resource. This is always "tasks#task".')),
        ),
        links: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  description: v.pipe(
                    v.string(),
                    v.description(
                      'The description. In HTML speak: Everything between <a> and </a>.',
                    ),
                  ),
                  link: v.pipe(v.string(), v.description('The URL.')),
                  type: v.pipe(v.string(), v.description('Type of the link, e.g. "email".')),
                }),
              ),
            ),
            v.description('Collection of links. This collection is read-only.'),
          ),
        ),
        notes: v.optional(
          v.pipe(v.string(), v.description('Notes describing the task. Optional.')),
        ),
        parent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Parent task identifier. This field is omitted if it is a top-level task. This field is read-only. Use the "move" method to move the task under a different parent or to the top level.',
            ),
          ),
        ),
        position: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'String indicating the position of the task among its sibling tasks under the same parent task or at the top level. If this string is greater than another task\'s corresponding position string according to lexicographical ordering, the task is positioned after the other task under the same parent task (or at the top level). This field is read-only. Use the "move" method to move the task to another position.',
            ),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL pointing to this task. Used to retrieve, update, or delete this task.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('Status of the task. This is either "needsAction" or "completed".'),
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('Title of the task.'))),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description('Last modification time of the task (as a RFC 3339 timestamp).'),
          ),
        ),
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
      v.object({
        tasklist: v.string(),
        task: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.optional(v.string()),
        previous: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        id: v.optional(v.pipe(v.string(), v.description('Task list identifier.'))),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description('Type of the resource. This is always "tasks#taskList".'),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL pointing to this task list. Used to retrieve, update, or delete this task list.',
            ),
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('Title of the task list.'))),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description('Last modification time of the task list (as a RFC 3339 timestamp).'),
          ),
        ),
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
      v.object({
        tasklist: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        tasklist: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        id: v.optional(v.pipe(v.string(), v.description('Task list identifier.'))),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description('Type of the resource. This is always "tasks#taskList".'),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL pointing to this task list. Used to retrieve, update, or delete this task list.',
            ),
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('Title of the task list.'))),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description('Last modification time of the task list (as a RFC 3339 timestamp).'),
          ),
        ),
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
      v.object({
        tasklist: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        tasklist: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        id: v.optional(v.pipe(v.string(), v.description('Task list identifier.'))),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description('Type of the resource. This is always "tasks#taskList".'),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL pointing to this task list. Used to retrieve, update, or delete this task list.',
            ),
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('Title of the task list.'))),
        updated: v.optional(
          v.pipe(
            v.string(),
            v.description('Last modification time of the task list (as a RFC 3339 timestamp).'),
          ),
        ),
      }),
    )
    .output(TaskListSchema),
}
