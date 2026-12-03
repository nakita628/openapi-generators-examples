import { os } from '@orpc/server'
import * as z from 'zod'
import { TaskAssignmentSchema } from '../components'

export const postTaskAssignments = os
  .route({
    method: 'POST',
    path: '/task_assignments',
    tags: ['Task assignments'],
    summary: 'Assign task',
    description:
      'Assigns a task to a user.\n\nA task can be assigned to more than one user by creating multiple\nassignments.',
    successStatus: 201,
    successDescription: 'Returns a new task assignment object.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTaskAssignmentsTaskAssignmentId = os
  .route({
    method: 'GET',
    path: '/task_assignments/{task_assignment_id}',
    tags: ['Task assignments'],
    summary: 'Get task assignment',
    description: 'Retrieves information about a task assignment.',
    successDescription:
      'Returns a task assignment, specifying who the task has been assigned to\nand by whom.',
  })
  .input(z.object({ task_assignment_id: z.string() }))
  .output(TaskAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTaskAssignmentsTaskAssignmentId = os
  .route({
    method: 'PUT',
    path: '/task_assignments/{task_assignment_id}',
    tags: ['Task assignments'],
    summary: 'Update task assignment',
    description:
      'Updates a task assignment. This endpoint can be\nused to update the state of a task assigned to a user.',
    successDescription: 'Returns the updated task assignment object.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTaskAssignmentsTaskAssignmentId = os
  .route({
    method: 'DELETE',
    path: '/task_assignments/{task_assignment_id}',
    tags: ['Task assignments'],
    summary: 'Unassign task',
    description: 'Deletes a specific task assignment.',
    successStatus: 204,
    successDescription:
      'Returns an empty response when the task\nassignment was successfully deleted.',
  })
  .input(z.object({ task_assignment_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
