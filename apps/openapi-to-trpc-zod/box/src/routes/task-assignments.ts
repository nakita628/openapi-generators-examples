import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TaskAssignmentSchema } from '../components'

const t = initTRPC.create()

export const taskAssignmentsRouter = t.router({
  postTaskAssignments: t.procedure
    .input(
      z.object({
        task: z
          .object({
            id: z.string().meta({ description: 'The ID of the task.', examples: ['11446498'] }),
            type: z
              .literal('task')
              .meta({ description: 'The type of the item to assign.', examples: ['task'] }),
          })
          .meta({ description: 'The task to assign to a user.' }),
        assign_to: z
          .object({
            id: z
              .string()
              .meta({
                description:
                  'The ID of the user to assign to the\ntask.\n\nTo specify a user by their email\naddress use the `login` parameter.',
                examples: ['3242343'],
              })
              .exactOptional(),
            login: z
              .string()
              .meta({
                description:
                  'The email address of the user to assign to the task.\nTo specify a user by their user ID please use the `id` parameter.',
                examples: ['john@example.com'],
              })
              .exactOptional(),
          })
          .meta({ description: 'The user to assign the task to.' }),
      }),
    )
    .output(TaskAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskAssignmentsTaskAssignmentId: t.procedure
    .input(z.object({ task_assignment_id: z.string() }))
    .output(TaskAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTaskAssignmentsTaskAssignmentId: t.procedure
    .input(
      z.object({
        task_assignment_id: z.string(),
        message: z
          .string()
          .meta({
            description: 'An optional message by the assignee that can be added to the task.',
            examples: ['Looks good to me'],
          })
          .exactOptional(),
        resolution_state: z
          .enum(['completed', 'incomplete', 'approved', 'rejected'])
          .meta({
            description:
              'The state of the task assigned to the user.\n\n* For a task with an `action` value of `complete` this can be\n`incomplete` or `completed`.\n* For a task with an `action` of `review` this can be\n`incomplete`, `approved`, or `rejected`.',
            examples: ['completed'],
          })
          .exactOptional(),
      }),
    )
    .output(TaskAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTaskAssignmentsTaskAssignmentId: t.procedure
    .input(z.object({ task_assignment_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
