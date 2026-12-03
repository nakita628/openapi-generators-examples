import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AllTasksSchema,
  KindSchema,
  StatusSchema,
  SummarizedTaskViewSchema,
  TaskViewSchema,
} from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasks: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 20),
        from: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        reverse: v.optional(v.boolean()),
        batchUids: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        uids: v.optional(v.array(v.pipe(v.number(), v.integer(), v.minValue(0)))),
        canceledBy: v.optional(v.array(v.pipe(v.number(), v.integer(), v.minValue(0)))),
        types: v.optional(v.array(v.string())),
        statuses: v.optional(v.array(StatusSchema)),
        indexUids: v.optional(v.array(v.string())),
        afterEnqueuedAt: v.optional(v.string()),
        beforeEnqueuedAt: v.optional(v.string()),
        afterStartedAt: v.optional(v.string()),
        beforeStartedAt: v.optional(v.string()),
        afterFinishedAt: v.optional(v.string()),
        beforeFinishedAt: v.optional(v.string()),
      }),
    )
    .output(AllTasksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasks: t.procedure
    .input(
      v.partial(
        v.object({
          uids: v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
          batchUids: v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
          canceledBy: v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
          types: v.array(KindSchema),
          statuses: v.array(StatusSchema),
          indexUids: v.array(v.string()),
          afterEnqueuedAt: v.string(),
          beforeEnqueuedAt: v.string(),
          afterStartedAt: v.string(),
          beforeStartedAt: v.string(),
          afterFinishedAt: v.string(),
          beforeFinishedAt: v.string(),
        }),
      ),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksCancel: t.procedure
    .input(
      v.partial(
        v.object({
          uids: v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
          batchUids: v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
          canceledBy: v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
          types: v.array(KindSchema),
          statuses: v.array(StatusSchema),
          indexUids: v.array(v.string()),
          afterEnqueuedAt: v.string(),
          beforeEnqueuedAt: v.string(),
          afterStartedAt: v.string(),
          beforeStartedAt: v.string(),
          afterFinishedAt: v.string(),
          beforeFinishedAt: v.string(),
        }),
      ),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskUid: t.procedure
    .input(v.object({ taskUid: v.string() }))
    .output(TaskViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
