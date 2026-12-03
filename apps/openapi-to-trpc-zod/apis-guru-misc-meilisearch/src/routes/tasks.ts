import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasks: t.procedure
    .input(
      z.object({
        uids: z
          .string()
          .meta({ examples: ['3'] })
          .exactOptional(),
        indexUids: z
          .string()
          .meta({ examples: ['books'] })
          .exactOptional(),
        types: z
          .string()
          .meta({ examples: ['documentAdditionOrUpdate'] })
          .exactOptional(),
        statuses: z
          .string()
          .meta({ examples: ['failed'] })
          .exactOptional(),
        beforeEnqueuedAt: z.string().exactOptional(),
        afterEnqueuedAt: z.string().exactOptional(),
        beforeStartedAt: z.string().exactOptional(),
        afterStartedAt: z.string().exactOptional(),
        beforeFinishedAt: z.string().exactOptional(),
        afterFinishedAt: z.string().exactOptional(),
        canceledBy: z.string().exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['2'] })
          .exactOptional(),
        from: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasks: t.procedure
    .input(
      z.object({
        uids: z.string().exactOptional(),
        indexUids: z
          .string()
          .meta({ examples: ['books'] })
          .exactOptional(),
        types: z
          .string()
          .meta({ examples: ['documentAdditionOrUpdate'] })
          .exactOptional(),
        statuses: z
          .string()
          .meta({ examples: ['failed'] })
          .exactOptional(),
        beforeEnqueuedAt: z.string().exactOptional(),
        afterEnqueuedAt: z.string().exactOptional(),
        beforeStartedAt: z.string().exactOptional(),
        afterStartedAt: z.string().exactOptional(),
        beforeFinishedAt: z.string().exactOptional(),
        afterFinishedAt: z.string().exactOptional(),
        canceledBy: z.string().exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['2'] })
          .exactOptional(),
        from: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasks0: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTasksCancel: t.procedure
    .input(
      z.object({
        uids: z.string().exactOptional(),
        indexUids: z
          .string()
          .meta({ examples: ['books'] })
          .exactOptional(),
        types: z
          .string()
          .meta({ examples: ['documentAdditionOrUpdate'] })
          .exactOptional(),
        statuses: z
          .string()
          .meta({ examples: ['failed'] })
          .exactOptional(),
        beforeEnqueuedAt: z.string().exactOptional(),
        afterEnqueuedAt: z.string().exactOptional(),
        beforeStartedAt: z.string().exactOptional(),
        afterStartedAt: z.string().exactOptional(),
        beforeFinishedAt: z.string().exactOptional(),
        afterFinishedAt: z.string().exactOptional(),
        canceledBy: z.string().exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['2'] })
          .exactOptional(),
        from: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
