import * as v from 'valibot'

export const TaskSchema = v.partial(
  v.object({
    completed: v.pipe(
      v.string(),
      v.description(
        'Completion date of the task (as a RFC 3339 timestamp). This field is omitted if the task has not been completed.',
      ),
    ),
    deleted: v.pipe(
      v.boolean(),
      v.description('Flag indicating whether the task has been deleted. The default is False.'),
    ),
    due: v.pipe(
      v.string(),
      v.description(
        "Due date of the task (as a RFC 3339 timestamp). Optional. The due date only records date information; the time portion of the timestamp is discarded when setting the due date. It isn't possible to read or write the time that a task is due via the API.",
      ),
    ),
    etag: v.pipe(v.string(), v.description('ETag of the resource.')),
    hidden: v.pipe(
      v.boolean(),
      v.description(
        'Flag indicating whether the task is hidden. This is the case if the task had been marked completed when the task list was last cleared. The default is False. This field is read-only.',
      ),
    ),
    id: v.pipe(v.string(), v.description('Task identifier.')),
    kind: v.pipe(v.string(), v.description('Type of the resource. This is always "tasks#task".')),
    links: v.pipe(
      v.array(
        v.partial(
          v.object({
            description: v.pipe(
              v.string(),
              v.description('The description. In HTML speak: Everything between <a> and </a>.'),
            ),
            link: v.pipe(v.string(), v.description('The URL.')),
            type: v.pipe(v.string(), v.description('Type of the link, e.g. "email".')),
          }),
        ),
      ),
      v.description('Collection of links. This collection is read-only.'),
    ),
    notes: v.pipe(v.string(), v.description('Notes describing the task. Optional.')),
    parent: v.pipe(
      v.string(),
      v.description(
        'Parent task identifier. This field is omitted if it is a top-level task. This field is read-only. Use the "move" method to move the task under a different parent or to the top level.',
      ),
    ),
    position: v.pipe(
      v.string(),
      v.description(
        'String indicating the position of the task among its sibling tasks under the same parent task or at the top level. If this string is greater than another task\'s corresponding position string according to lexicographical ordering, the task is positioned after the other task under the same parent task (or at the top level). This field is read-only. Use the "move" method to move the task to another position.',
      ),
    ),
    selfLink: v.pipe(
      v.string(),
      v.description('URL pointing to this task. Used to retrieve, update, or delete this task.'),
    ),
    status: v.pipe(
      v.string(),
      v.description('Status of the task. This is either "needsAction" or "completed".'),
    ),
    title: v.pipe(v.string(), v.description('Title of the task.')),
    updated: v.pipe(
      v.string(),
      v.description('Last modification time of the task (as a RFC 3339 timestamp).'),
    ),
  }),
)

export type TaskSchema = v.InferOutput<typeof TaskSchema>

export const TaskListSchema = v.partial(
  v.object({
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
)

export type TaskListSchema = v.InferOutput<typeof TaskListSchema>

export const TaskListsSchema = v.partial(
  v.object({
    etag: v.pipe(v.string(), v.description('ETag of the resource.')),
    items: v.pipe(v.array(TaskListSchema), v.description('Collection of task lists.')),
    kind: v.pipe(
      v.string(),
      v.description('Type of the resource. This is always "tasks#taskLists".'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description('Token that can be used to request the next page of this result.'),
    ),
  }),
)

export type TaskListsSchema = v.InferOutput<typeof TaskListsSchema>

export const TasksSchema = v.partial(
  v.object({
    etag: v.pipe(v.string(), v.description('ETag of the resource.')),
    items: v.pipe(v.array(TaskSchema), v.description('Collection of tasks.')),
    kind: v.pipe(v.string(), v.description('Type of the resource. This is always "tasks#tasks".')),
    nextPageToken: v.pipe(
      v.string(),
      v.description('Token used to access the next page of this result.'),
    ),
  }),
)

export type TasksSchema = v.InferOutput<typeof TasksSchema>
