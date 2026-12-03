import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TaskAssignmentSchema } from '../components'

const t = initTRPC.create()

export const taskAssignmentsRouter = t.router({
  postTaskAssignments: t.procedure
    .input(
      v.object({
        task: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the task.'),
              v.metadata({ examples: ['11446498'] }),
            ),
            type: v.pipe(
              v.literal('task'),
              v.description('The type of the item to assign.'),
              v.metadata({ examples: ['task'] }),
            ),
          }),
          v.description('The task to assign to a user.'),
        ),
        assign_to: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID of the user to assign to the\ntask.\n\nTo specify a user by their email\naddress use the `login` parameter.',
                ),
                v.metadata({ examples: ['3242343'] }),
              ),
              login: v.pipe(
                v.string(),
                v.description(
                  'The email address of the user to assign to the task.\nTo specify a user by their user ID please use the `id` parameter.',
                ),
                v.metadata({ examples: ['john@example.com'] }),
              ),
            }),
          ),
          v.description('The user to assign the task to.'),
        ),
      }),
    )
    .output(TaskAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskAssignmentsTaskAssignmentId: t.procedure
    .input(v.object({ task_assignment_id: v.string() }))
    .output(TaskAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTaskAssignmentsTaskAssignmentId: t.procedure
    .input(
      v.object({
        task_assignment_id: v.string(),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional message by the assignee that can be added to the task.'),
            v.metadata({ examples: ['Looks good to me'] }),
          ),
        ),
        resolution_state: v.optional(
          v.pipe(
            v.picklist(['completed', 'incomplete', 'approved', 'rejected']),
            v.description(
              'The state of the task assigned to the user.\n\n* For a task with an `action` value of `complete` this can be\n`incomplete` or `completed`.\n* For a task with an `action` of `review` this can be\n`incomplete`, `approved`, or `rejected`.',
            ),
            v.metadata({ examples: ['completed'] }),
          ),
        ),
      }),
    )
    .output(TaskAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTaskAssignmentsTaskAssignmentId: t.procedure
    .input(v.object({ task_assignment_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
