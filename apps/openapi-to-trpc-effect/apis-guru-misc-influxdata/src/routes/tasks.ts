import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  LabelResponseSchema,
  LabelsResponseSchema,
  LogsSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  RunSchema,
  RunsSchema,
  TaskCreateRequestSchema,
  TaskSchema,
  TaskStatusTypeSchema,
  TasksSchema,
} from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TasksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasks: t.procedure
    .input(Schema.toStandardSchemaV1(TaskCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(TaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String })))
    .output(Schema.toStandardSchemaV1(TaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksTaskID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTasksTaskID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taskID: Schema.String,
          cron: Schema.optionalKey(
            Schema.String.annotate({
              description: "Override the 'cron' option in the flux script.",
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'An optional description of the task.' }),
          ),
          every: Schema.optionalKey(
            Schema.String.annotate({
              description: "Override the 'every' option in the flux script.",
            }),
          ),
          flux: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Flux script to run for this task.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: "Override the 'name' option in the flux script.",
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.annotate({
              description: "Override the 'offset' option in the flux script.",
            }),
          ),
          status: Schema.optionalKey(TaskStatusTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIDLabels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String })))
    .output(Schema.toStandardSchemaV1(LabelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIDLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ taskID: Schema.String, labelID: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksTaskIDLabelsLabelID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String, labelID: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIDLogs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String })))
    .output(Schema.toStandardSchemaV1(LogsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIDMembers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceMembersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIDMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taskID: Schema.String,
          id: Schema.String,
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceMemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksTaskIDMembersUserID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String, taskID: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIDOwners: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceOwnersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIDOwners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taskID: Schema.String,
          id: Schema.String,
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceOwnerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksTaskIDOwnersUserID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String, taskID: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIDRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taskID: Schema.String,
          after: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          afterTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          beforeTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RunsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIDRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taskID: Schema.String,
          scheduledFor: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Time used for run\'s "now" option, RFC3339.  Default is the server\'s now time.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RunSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIDRunsRunID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String, runID: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(RunSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksTaskIDRunsRunID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String, runID: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIDRunsRunIDLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ taskID: Schema.String, runID: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(LogsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIDRunsRunIDRetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ taskID: Schema.String, runID: Schema.String, body: Schema.Struct({}) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RunSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
