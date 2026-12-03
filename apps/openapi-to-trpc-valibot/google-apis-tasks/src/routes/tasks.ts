import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TaskListSchema, TaskListsSchema, TaskSchema, TasksSchema } from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  postTasksV1ListsTasklistClear: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        tasklist: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksV1ListsTasklistTasks: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        tasklist: v.string(),
        completedMax: v.optional(v.string()),
        completedMin: v.optional(v.string()),
        dueMax: v.optional(v.string()),
        dueMin: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        showCompleted: v.optional(v.boolean()),
        showDeleted: v.optional(v.boolean()),
        showHidden: v.optional(v.boolean()),
        updatedMin: v.optional(v.string()),
      }),
    )
    .output(TasksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksV1ListsTasklistTasks: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        tasklist: v.string(),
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
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksV1ListsTasklistTasksTask: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        tasklist: v.string(),
        task: v.string(),
      }),
    )
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksV1ListsTasklistTasksTask: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        tasklist: v.string(),
        task: v.string(),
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
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksV1ListsTasklistTasksTask: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        tasklist: v.string(),
        task: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTasksV1ListsTasklistTasksTask: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        tasklist: v.string(),
        task: v.string(),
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
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksV1ListsTasklistTasksTaskMove: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        tasklist: v.string(),
        task: v.string(),
        parent: v.optional(v.string()),
        previous: v.optional(v.string()),
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksV1UsersMeLists: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          maxResults: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
        }),
      ),
    )
    .output(TaskListsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksV1UsersMeLists: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          etag: v.pipe(v.string(), v.description('ETag of the resource.')),
          id: v.pipe(v.string(), v.description('Task list identifier.')),
          kind: v.pipe(
            v.string(),
            v.description('Type of the resource. This is always "tasks#taskList".'),
          ),
          selfLink: v.pipe(
            v.string(),
            v.description(
              'URL pointing to this task list. Used to retrieve, update, or delete this task list.',
            ),
          ),
          title: v.pipe(v.string(), v.description('Title of the task list.')),
          updated: v.pipe(
            v.string(),
            v.description('Last modification time of the task list (as a RFC 3339 timestamp).'),
          ),
        }),
      ),
    )
    .output(TaskListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksV1UsersMeListsTasklist: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        tasklist: v.string(),
      }),
    )
    .output(TaskListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksV1UsersMeListsTasklist: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        tasklist: v.string(),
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
    .output(TaskListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksV1UsersMeListsTasklist: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        tasklist: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTasksV1UsersMeListsTasklist: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        tasklist: v.string(),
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
    .output(TaskListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
