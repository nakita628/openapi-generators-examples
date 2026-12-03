import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TaskListSchema, TaskListsSchema, TaskSchema, TasksSchema } from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  postTasksV1ListsTasklistClear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          tasklist: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksV1ListsTasklistTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          tasklist: Schema.String,
          completedMax: Schema.optionalKey(Schema.String),
          completedMin: Schema.optionalKey(Schema.String),
          dueMax: Schema.optionalKey(Schema.String),
          dueMin: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          showCompleted: Schema.optionalKey(Schema.Boolean),
          showDeleted: Schema.optionalKey(Schema.Boolean),
          showHidden: Schema.optionalKey(Schema.Boolean),
          updatedMin: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TasksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksV1ListsTasklistTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          tasklist: Schema.String,
          parent: Schema.optionalKey(Schema.String),
          previous: Schema.optionalKey(Schema.String),
          completed: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Completion date of the task (as a RFC 3339 timestamp). This field is omitted if the task has not been completed.',
            }),
          ),
          deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Flag indicating whether the task has been deleted. The default is False.',
            }),
          ),
          due: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Due date of the task (as a RFC 3339 timestamp). Optional. The due date only records date information; the time portion of the timestamp is discarded when setting the due date. It isn't possible to read or write the time that a task is due via the API.",
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          hidden: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Flag indicating whether the task is hidden. This is the case if the task had been marked completed when the task list was last cleared. The default is False. This field is read-only.',
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Task identifier.' })),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Type of the resource. This is always "tasks#task".',
            }),
          ),
          links: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                description: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The description. In HTML speak: Everything between <a> and </a>.',
                  }),
                ),
                link: Schema.optionalKey(Schema.String.annotate({ description: 'The URL.' })),
                type: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Type of the link, e.g. "email".' }),
                ),
              }),
            ).annotate({ description: 'Collection of links. This collection is read-only.' }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({ description: 'Notes describing the task. Optional.' }),
          ),
          position: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'String indicating the position of the task among its sibling tasks under the same parent task or at the top level. If this string is greater than another task\'s corresponding position string according to lexicographical ordering, the task is positioned after the other task under the same parent task (or at the top level). This field is read-only. Use the "move" method to move the task to another position.',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL pointing to this task. Used to retrieve, update, or delete this task.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Status of the task. This is either "needsAction" or "completed".',
            }),
          ),
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the task.' })),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Last modification time of the task (as a RFC 3339 timestamp).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksV1ListsTasklistTasksTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          tasklist: Schema.String,
          task: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksV1ListsTasklistTasksTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          tasklist: Schema.String,
          task: Schema.String,
          completed: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Completion date of the task (as a RFC 3339 timestamp). This field is omitted if the task has not been completed.',
            }),
          ),
          deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Flag indicating whether the task has been deleted. The default is False.',
            }),
          ),
          due: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Due date of the task (as a RFC 3339 timestamp). Optional. The due date only records date information; the time portion of the timestamp is discarded when setting the due date. It isn't possible to read or write the time that a task is due via the API.",
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          hidden: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Flag indicating whether the task is hidden. This is the case if the task had been marked completed when the task list was last cleared. The default is False. This field is read-only.',
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Task identifier.' })),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Type of the resource. This is always "tasks#task".',
            }),
          ),
          links: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                description: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The description. In HTML speak: Everything between <a> and </a>.',
                  }),
                ),
                link: Schema.optionalKey(Schema.String.annotate({ description: 'The URL.' })),
                type: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Type of the link, e.g. "email".' }),
                ),
              }),
            ).annotate({ description: 'Collection of links. This collection is read-only.' }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({ description: 'Notes describing the task. Optional.' }),
          ),
          parent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Parent task identifier. This field is omitted if it is a top-level task. This field is read-only. Use the "move" method to move the task under a different parent or to the top level.',
            }),
          ),
          position: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'String indicating the position of the task among its sibling tasks under the same parent task or at the top level. If this string is greater than another task\'s corresponding position string according to lexicographical ordering, the task is positioned after the other task under the same parent task (or at the top level). This field is read-only. Use the "move" method to move the task to another position.',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL pointing to this task. Used to retrieve, update, or delete this task.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Status of the task. This is either "needsAction" or "completed".',
            }),
          ),
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the task.' })),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Last modification time of the task (as a RFC 3339 timestamp).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksV1ListsTasklistTasksTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          tasklist: Schema.String,
          task: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTasksV1ListsTasklistTasksTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          tasklist: Schema.String,
          task: Schema.String,
          completed: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Completion date of the task (as a RFC 3339 timestamp). This field is omitted if the task has not been completed.',
            }),
          ),
          deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Flag indicating whether the task has been deleted. The default is False.',
            }),
          ),
          due: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Due date of the task (as a RFC 3339 timestamp). Optional. The due date only records date information; the time portion of the timestamp is discarded when setting the due date. It isn't possible to read or write the time that a task is due via the API.",
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          hidden: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Flag indicating whether the task is hidden. This is the case if the task had been marked completed when the task list was last cleared. The default is False. This field is read-only.',
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Task identifier.' })),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Type of the resource. This is always "tasks#task".',
            }),
          ),
          links: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                description: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The description. In HTML speak: Everything between <a> and </a>.',
                  }),
                ),
                link: Schema.optionalKey(Schema.String.annotate({ description: 'The URL.' })),
                type: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Type of the link, e.g. "email".' }),
                ),
              }),
            ).annotate({ description: 'Collection of links. This collection is read-only.' }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({ description: 'Notes describing the task. Optional.' }),
          ),
          parent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Parent task identifier. This field is omitted if it is a top-level task. This field is read-only. Use the "move" method to move the task under a different parent or to the top level.',
            }),
          ),
          position: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'String indicating the position of the task among its sibling tasks under the same parent task or at the top level. If this string is greater than another task\'s corresponding position string according to lexicographical ordering, the task is positioned after the other task under the same parent task (or at the top level). This field is read-only. Use the "move" method to move the task to another position.',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL pointing to this task. Used to retrieve, update, or delete this task.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Status of the task. This is either "needsAction" or "completed".',
            }),
          ),
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the task.' })),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Last modification time of the task (as a RFC 3339 timestamp).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksV1ListsTasklistTasksTaskMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          tasklist: Schema.String,
          task: Schema.String,
          parent: Schema.optionalKey(Schema.String),
          previous: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksV1UsersMeLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskListsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksV1UsersMeLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Task list identifier.' })),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Type of the resource. This is always "tasks#taskList".',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL pointing to this task list. Used to retrieve, update, or delete this task list.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title of the task list.' }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Last modification time of the task list (as a RFC 3339 timestamp).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksV1UsersMeListsTasklist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          tasklist: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksV1UsersMeListsTasklist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          tasklist: Schema.String,
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Task list identifier.' })),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Type of the resource. This is always "tasks#taskList".',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL pointing to this task list. Used to retrieve, update, or delete this task list.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title of the task list.' }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Last modification time of the task list (as a RFC 3339 timestamp).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksV1UsersMeListsTasklist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          tasklist: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTasksV1UsersMeListsTasklist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          tasklist: Schema.String,
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Task list identifier.' })),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Type of the resource. This is always "tasks#taskList".',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL pointing to this task list. Used to retrieve, update, or delete this task list.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title of the task list.' }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Last modification time of the task list (as a RFC 3339 timestamp).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
