import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(v.string()),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.string(),
          assignee: v.string(),
          project: v.string(),
          section: v.string(),
          workspace: v.string(),
          completed_since: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2012-02-22T02:06:58.158Z'] }),
          ),
          modified_since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(TaskCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasks: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(v.string()),
          data: TaskRequestSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ data: TaskResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskGid: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: TaskResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskGid: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(TaskRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: TaskResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasksTaskGid: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidAddDependencies: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(ModifyDependenciesRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidAddDependents: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(ModifyDependentsRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidAddFollowers: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(TaskAddFollowersRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: TaskResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidAddProject: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(TaskAddProjectRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidAddTag: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(TaskAddTagRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskGidDependencies: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TaskCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskGidDependents: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TaskCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidDuplicate: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(TaskDuplicateRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: JobCompactSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskGidProjects: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ProjectCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidRemoveDependencies: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(ModifyDependenciesRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidRemoveDependents: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(ModifyDependentsRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidRemoveFollowers: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(TaskRemoveFollowersRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: TaskResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidRemoveProject: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(TaskRemoveProjectRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidRemoveTag: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(TaskRemoveTagRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidSetParent: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(TaskSetParentRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: TaskResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskGidStories: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.any() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidStories: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(StoryBaseSchema),
      }),
    )
    .output(v.partial(v.object({ data: StoryResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskGidSubtasks: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TaskCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskGidSubtasks: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(TaskRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: TaskResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskGidTags: t.procedure
    .input(
      v.object({
        task_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TagCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
