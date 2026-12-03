import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getTasksTaskIDRuns: t.procedure
    .input(
      v.object({
        taskID: v.string(),
        after: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 100),
        afterTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        beforeTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(RunsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIDRuns: t.procedure
    .input(
      v.object({
        taskID: v.string(),
        scheduledFor: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              "The time [RFC3339 date/time format](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#rfc3339-timestamp)\nused for the run's `now` option.\nDefault is the server _now_ time.\n",
            ),
          ),
        ),
      }),
    )
    .output(RunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIDRunsRunID: t.procedure
    .input(v.object({ taskID: v.string(), runID: v.string() }))
    .output(RunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksTaskIDRunsRunID: t.procedure
    .input(v.object({ taskID: v.string(), runID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIDRunsRunIDRetry: t.procedure
    .input(v.object({ taskID: v.string(), runID: v.string(), body: v.object({}) }))
    .output(RunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIDLogs: t.procedure
    .input(v.object({ taskID: v.string() }))
    .output(LogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIDRunsRunIDLogs: t.procedure
    .input(v.object({ taskID: v.string(), runID: v.string() }))
    .output(LogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIDLabels: t.procedure
    .input(v.object({ taskID: v.string() }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIDLabels: t.procedure
    .input(
      v.object({
        taskID: v.string(),
        labelID: v.pipe(v.string(), v.description('A label ID.\nSpecifies the label to attach.\n')),
      }),
    )
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksTaskIDLabelsLabelID: t.procedure
    .input(v.object({ taskID: v.string(), labelID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIDMembers: t.procedure
    .input(v.object({ taskID: v.string() }))
    .output(ResourceMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIDMembers: t.procedure
    .input(
      v.object({
        taskID: v.string(),
        id: v.pipe(v.string(), v.description('The ID of the user to add to the resource.\n')),
        name: v.optional(
          v.pipe(v.string(), v.description('The name of the user to add to the resource.\n')),
        ),
      }),
    )
    .output(ResourceMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksTaskIDMembersUserID: t.procedure
    .input(v.object({ userID: v.string(), taskID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIDOwners: t.procedure
    .input(v.object({ taskID: v.string() }))
    .output(ResourceOwnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIDOwners: t.procedure
    .input(
      v.object({
        taskID: v.string(),
        id: v.pipe(v.string(), v.description('The ID of the user to add to the resource.\n')),
        name: v.optional(
          v.pipe(v.string(), v.description('The name of the user to add to the resource.\n')),
        ),
      }),
    )
    .output(ResourceOwnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksTaskIDOwnersUserID: t.procedure
    .input(v.object({ userID: v.string(), taskID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasks: t.procedure
    .input(
      v.object({
        name: v.optional(v.string()),
        after: v.optional(v.string()),
        user: v.optional(v.string()),
        org: v.optional(v.string()),
        orgID: v.optional(v.string()),
        status: v.optional(v.picklist(['active', 'inactive'])),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(500)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        sortBy: v.optional(v.literal('name')),
        type: v.optional(v.picklist(['basic', 'system'])),
        scriptID: v.optional(v.string()),
      }),
    )
    .output(TasksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasks: t.procedure
    .input(TaskCreateRequestSchema)
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskID: t.procedure
    .input(v.object({ taskID: v.string() }))
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksTaskID: t.procedure.input(v.object({ taskID: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTasksTaskID: t.procedure
    .input(
      v.object({
        taskID: v.string(),
        status: v.optional(TaskStatusTypeSchema),
        flux: v.optional(
          v.pipe(v.string(), v.description('Update the Flux script that the task runs.')),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description("Update the 'name' option in the flux script.")),
        ),
        every: v.optional(
          v.pipe(v.string(), v.description("Update the 'every' option in the flux script.")),
        ),
        cron: v.optional(
          v.pipe(v.string(), v.description("Update the 'cron' option in the flux script.")),
        ),
        offset: v.optional(
          v.pipe(v.string(), v.description("Update the 'offset' option in the flux script.")),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Update the description of the task.')),
        ),
        scriptID: v.optional(
          v.pipe(v.string(), v.description("Update the 'scriptID' of the task.")),
        ),
        scriptParameters: v.optional(
          v.pipe(v.object({}), v.description("Update the 'scriptParameters' of the task.")),
        ),
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
