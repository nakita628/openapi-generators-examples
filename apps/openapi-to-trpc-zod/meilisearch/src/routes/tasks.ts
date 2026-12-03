import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z.int().min(0).default(20).exactOptional(),
        from: z.int().min(0).exactOptional(),
        reverse: z.boolean().exactOptional(),
        batchUids: z.int().min(0).exactOptional(),
        uids: z.array(z.int().min(0)).exactOptional(),
        canceledBy: z.array(z.int().min(0)).exactOptional(),
        types: z.array(z.string()).exactOptional(),
        statuses: z.array(StatusSchema).exactOptional(),
        indexUids: z.array(z.string()).exactOptional(),
        afterEnqueuedAt: z.string().exactOptional(),
        beforeEnqueuedAt: z.string().exactOptional(),
        afterStartedAt: z.string().exactOptional(),
        beforeStartedAt: z.string().exactOptional(),
        afterFinishedAt: z.string().exactOptional(),
        beforeFinishedAt: z.string().exactOptional(),
      }),
    )
    .output(AllTasksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasks: t.procedure
    .input(
      z.object({
        uids: z.array(z.int().min(0)).exactOptional(),
        batchUids: z.array(z.int().min(0)).exactOptional(),
        canceledBy: z.array(z.int().min(0)).exactOptional(),
        types: z.array(KindSchema).exactOptional(),
        statuses: z.array(StatusSchema).exactOptional(),
        indexUids: z.array(z.string()).exactOptional(),
        afterEnqueuedAt: z.string().exactOptional(),
        beforeEnqueuedAt: z.string().exactOptional(),
        afterStartedAt: z.string().exactOptional(),
        beforeStartedAt: z.string().exactOptional(),
        afterFinishedAt: z.string().exactOptional(),
        beforeFinishedAt: z.string().exactOptional(),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksCancel: t.procedure
    .input(
      z.object({
        uids: z.array(z.int().min(0)).exactOptional(),
        batchUids: z.array(z.int().min(0)).exactOptional(),
        canceledBy: z.array(z.int().min(0)).exactOptional(),
        types: z.array(KindSchema).exactOptional(),
        statuses: z.array(StatusSchema).exactOptional(),
        indexUids: z.array(z.string()).exactOptional(),
        afterEnqueuedAt: z.string().exactOptional(),
        beforeEnqueuedAt: z.string().exactOptional(),
        afterStartedAt: z.string().exactOptional(),
        beforeStartedAt: z.string().exactOptional(),
        afterFinishedAt: z.string().exactOptional(),
        beforeFinishedAt: z.string().exactOptional(),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskUid: t.procedure
    .input(z.object({ taskUid: z.string() }))
    .output(TaskViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
