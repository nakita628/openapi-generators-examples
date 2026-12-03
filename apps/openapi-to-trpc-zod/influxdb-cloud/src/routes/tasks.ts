import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        taskID: z.string(),
        after: z.string().exactOptional(),
        limit: z.int().min(1).max(500).default(100).exactOptional(),
        afterTime: z.iso.datetime({ offset: true }).exactOptional(),
        beforeTime: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(RunsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIDRuns: t.procedure
    .input(
      z.object({
        taskID: z.string(),
        scheduledFor: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              "The time [RFC3339 date/time format](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#rfc3339-timestamp)\nused for the run's `now` option.\nDefault is the server _now_ time.\n",
          })
          .exactOptional(),
      }),
    )
    .output(RunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIDRunsRunID: t.procedure
    .input(z.object({ taskID: z.string(), runID: z.string() }))
    .output(RunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksTaskIDRunsRunID: t.procedure
    .input(z.object({ taskID: z.string(), runID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIDRunsRunIDRetry: t.procedure
    .input(z.object({ taskID: z.string(), runID: z.string(), body: z.object({}) }))
    .output(RunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIDLogs: t.procedure
    .input(z.object({ taskID: z.string() }))
    .output(LogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIDRunsRunIDLogs: t.procedure
    .input(z.object({ taskID: z.string(), runID: z.string() }))
    .output(LogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIDLabels: t.procedure
    .input(z.object({ taskID: z.string() }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIDLabels: t.procedure
    .input(
      z.object({
        taskID: z.string(),
        labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
      }),
    )
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksTaskIDLabelsLabelID: t.procedure
    .input(z.object({ taskID: z.string(), labelID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIDMembers: t.procedure
    .input(z.object({ taskID: z.string() }))
    .output(ResourceMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIDMembers: t.procedure
    .input(
      z.object({
        taskID: z.string(),
        id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
        name: z
          .string()
          .meta({ description: 'The name of the user to add to the resource.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksTaskIDMembersUserID: t.procedure
    .input(z.object({ userID: z.string(), taskID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIDOwners: t.procedure
    .input(z.object({ taskID: z.string() }))
    .output(ResourceOwnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIDOwners: t.procedure
    .input(
      z.object({
        taskID: z.string(),
        id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
        name: z
          .string()
          .meta({ description: 'The name of the user to add to the resource.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceOwnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksTaskIDOwnersUserID: t.procedure
    .input(z.object({ userID: z.string(), taskID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasks: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        after: z.string().exactOptional(),
        user: z.string().exactOptional(),
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        status: z.enum(['active', 'inactive']).exactOptional(),
        limit: z.int().min(-1).max(500).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        sortBy: z.literal('name').exactOptional(),
        type: z.enum(['basic', 'system']).exactOptional(),
        scriptID: z.string().exactOptional(),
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
    .input(z.object({ taskID: z.string() }))
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksTaskID: t.procedure.input(z.object({ taskID: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTasksTaskID: t.procedure
    .input(
      z.object({
        taskID: z.string(),
        status: TaskStatusTypeSchema.exactOptional(),
        flux: z
          .string()
          .meta({ description: 'Update the Flux script that the task runs.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: "Update the 'name' option in the flux script." })
          .exactOptional(),
        every: z
          .string()
          .meta({ description: "Update the 'every' option in the flux script." })
          .exactOptional(),
        cron: z
          .string()
          .meta({ description: "Update the 'cron' option in the flux script." })
          .exactOptional(),
        offset: z
          .string()
          .meta({ description: "Update the 'offset' option in the flux script." })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Update the description of the task.' })
          .exactOptional(),
        scriptID: z
          .string()
          .meta({ description: "Update the 'scriptID' of the task." })
          .exactOptional(),
        scriptParameters: z
          .object({})
          .meta({ description: "Update the 'scriptParameters' of the task." })
          .exactOptional(),
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
