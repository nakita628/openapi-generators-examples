import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EmptyResponseSchema,
  JobCompactSchema,
  ModifyDependenciesRequestSchema,
  ModifyDependentsRequestSchema,
  ProjectCompactSchema,
  StoryBaseSchema,
  StoryResponseSchema,
  TagCompactSchema,
  TaskAddFollowersRequestSchema,
  TaskAddProjectRequestSchema,
  TaskAddTagRequestSchema,
  TaskCompactSchema,
  TaskDuplicateRequestSchema,
  TaskRemoveFollowersRequestSchema,
  TaskRemoveProjectRequestSchema,
  TaskRemoveTagRequestSchema,
  TaskRequestSchema,
  TaskResponseSchema,
  TaskSetParentRequestSchema,
} from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasks: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
        assignee: z.string().exactOptional(),
        project: z.string().exactOptional(),
        section: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        completed_since: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2012-02-22T02:06:58.158Z'] })
          .exactOptional(),
        modified_since: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TaskCompactSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasks: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: TaskRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TaskResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskGid: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: TaskResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskGid: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: TaskRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TaskResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksTaskGid: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidAddDependencies: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: ModifyDependenciesRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidAddDependents: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: ModifyDependentsRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidAddFollowers: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: TaskAddFollowersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TaskResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidAddProject: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: TaskAddProjectRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidAddTag: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: TaskAddTagRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskGidDependencies: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TaskCompactSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskGidDependents: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TaskCompactSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidDuplicate: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: TaskDuplicateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: JobCompactSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskGidProjects: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(ProjectCompactSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidRemoveDependencies: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: ModifyDependenciesRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidRemoveDependents: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: ModifyDependentsRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidRemoveFollowers: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: TaskRemoveFollowersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TaskResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidRemoveProject: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: TaskRemoveProjectRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidRemoveTag: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: TaskRemoveTagRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidSetParent: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: TaskSetParentRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TaskResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskGidStories: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.any().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidStories: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: StoryBaseSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: StoryResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskGidSubtasks: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TaskCompactSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidSubtasks: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: TaskRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TaskResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskGidTags: t.procedure
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TagCompactSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
