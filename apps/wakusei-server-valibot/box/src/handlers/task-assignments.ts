import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ task_assignment_id: v.string() }))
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
  .input(v.object({ task_assignment_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
