import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TaskAssignmentSchema } from '../components'

const t = initTRPC.create()

export const taskAssignmentsRouter = t.router({
  postTaskAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of the task.',
              jsonSchemaExamples: ['11446498'],
            }),
            type: Schema.Literal('task').annotate({
              description: 'The type of the item to assign.',
              jsonSchemaExamples: ['task'],
            }),
          }).annotate({ description: 'The task to assign to a user.' }),
          assign_to: Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The ID of the user to assign to the\ntask.\n\nTo specify a user by their email\naddress use the `login` parameter.',
                jsonSchemaExamples: ['3242343'],
              }),
            ),
            login: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The email address of the user to assign to the task.\nTo specify a user by their user ID please use the `id` parameter.',
                jsonSchemaExamples: ['john@example.com'],
              }),
            ),
          }).annotate({ description: 'The user to assign the task to.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskAssignmentsTaskAssignmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ task_assignment_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TaskAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTaskAssignmentsTaskAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_assignment_id: Schema.String,
          message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional message by the assignee that can be added to the task.',
              jsonSchemaExamples: ['Looks good to me'],
            }),
          ),
          resolution_state: Schema.optionalKey(
            Schema.Literals(['completed', 'incomplete', 'approved', 'rejected']).annotate({
              description:
                'The state of the task assigned to the user.\n\n* For a task with an `action` value of `complete` this can be\n`incomplete` or `completed`.\n* For a task with an `action` of `review` this can be\n`incomplete`, `approved`, or `rejected`.',
              jsonSchemaExamples: ['completed'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTaskAssignmentsTaskAssignmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ task_assignment_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
