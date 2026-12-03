import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TaskListSchema, TaskListsSchema, TaskSchema, TasksSchema } from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  postTasksV1ListsTasklistClear: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        tasklist: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksV1ListsTasklistTasks: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        tasklist: z.string(),
        completedMax: z.string().exactOptional(),
        completedMin: z.string().exactOptional(),
        dueMax: z.string().exactOptional(),
        dueMin: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        showCompleted: z.boolean().exactOptional(),
        showDeleted: z.boolean().exactOptional(),
        showHidden: z.boolean().exactOptional(),
        updatedMin: z.string().exactOptional(),
      }),
    )
    .output(TasksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksV1ListsTasklistTasks: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        tasklist: z.string(),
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
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksV1ListsTasklistTasksTask: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        tasklist: z.string(),
        task: z.string(),
      }),
    )
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksV1ListsTasklistTasksTask: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        tasklist: z.string(),
        task: z.string(),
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
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksV1ListsTasklistTasksTask: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        tasklist: z.string(),
        task: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTasksV1ListsTasklistTasksTask: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        tasklist: z.string(),
        task: z.string(),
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
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksV1ListsTasklistTasksTaskMove: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        tasklist: z.string(),
        task: z.string(),
        parent: z.string().exactOptional(),
        previous: z.string().exactOptional(),
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksV1UsersMeLists: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(TaskListsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksV1UsersMeLists: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .output(TaskListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksV1UsersMeListsTasklist: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        tasklist: z.string(),
      }),
    )
    .output(TaskListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksV1UsersMeListsTasklist: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        tasklist: z.string(),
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
    .output(TaskListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksV1UsersMeListsTasklist: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        tasklist: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTasksV1UsersMeListsTasklist: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        tasklist: z.string(),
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
    .output(TaskListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
