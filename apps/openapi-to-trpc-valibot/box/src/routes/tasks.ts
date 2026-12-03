import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TaskAssignmentsSchema, TaskSchema } from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  postTasks: t.procedure
    .input(
      v.object({
        item: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The ID of the file.'),
                v.metadata({ examples: ['11446498'] }),
              ),
              type: v.pipe(
                v.literal('file'),
                v.description('The value will always be `file`.'),
                v.metadata({ examples: ['file'] }),
              ),
            }),
          ),
          v.description('The file to attach the task to.'),
        ),
        action: v.pipe(
          v.optional(v.picklist(['review', 'complete']), 'review'),
          v.description(
            'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or,\nrejected\n* `complete` defines a general task which can be completed.',
          ),
          v.metadata({ examples: ['review'] }),
        ),
        message: v.pipe(
          v.optional(v.string(), ''),
          v.description('An optional message to include with the task.'),
          v.metadata({ examples: ['Please review'] }),
        ),
        due_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Defines when the task is due. Defaults to `null` if not\nprovided.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
        ),
        completion_rule: v.pipe(
          v.optional(v.picklist(['all_assignees', 'any_assignee']), 'all_assignees'),
          v.description(
            'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
          ),
          v.metadata({ examples: ['all_assignees'] }),
        ),
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskId: t.procedure
    .input(v.object({ task_id: v.string() }))
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskId: t.procedure
    .input(
      v.object({
        task_id: v.string(),
        action: v.optional(
          v.pipe(
            v.picklist(['review', 'complete']),
            v.description(
              'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or\nrejected,\n* `complete` defines a general task which can be completed.',
            ),
            v.metadata({ examples: ['review'] }),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description('The message included with the task.'),
            v.metadata({ examples: ['Please review'] }),
          ),
        ),
        due_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the task is due at.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
        ),
        completion_rule: v.optional(
          v.pipe(
            v.picklist(['all_assignees', 'any_assignee']),
            v.description(
              'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
            ),
            v.metadata({ examples: ['all_assignees'] }),
          ),
        ),
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksTaskId: t.procedure.input(v.object({ task_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTasksTaskIdAssignments: t.procedure
    .input(v.object({ task_id: v.string() }))
    .output(TaskAssignmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
